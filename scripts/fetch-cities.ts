import fs from "node:fs";
import path from "node:path";
import type { City } from "../src/types/directory";

const TARGET_CITY_COUNT = 2900;

const GITHUB_SOURCES = [
  "https://raw.githubusercontent.com/fahadsultan/csc343/main/data/uscities.csv",
  "https://raw.githubusercontent.com/fenago/datasets/main/uscities.csv",
  "https://raw.githubusercontent.com/kelvins/US-Cities-Database/main/csv/us_cities.csv",
];

// 50 US states + DC
const VALID_STATE_CODES = new Set([
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL",
  "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME",
  "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH",
  "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI",
  "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
]);

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      fields.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current.trim());
  return fields;
}

async function fetchCsv(): Promise<{ text: string; source: string }> {
  for (const url of GITHUB_SOURCES) {
    try {
      console.log(`Fetching US cities dataset from: ${url}`);
      const res = await fetch(url, {
        headers: { "User-Agent": "us-service-directory-builder/1.0" },
      });
      if (res.ok) {
        const text = await res.text();
        if (text.length > 50_000) {
          return { text, source: url };
        }
      }
      console.warn(`Source returned ${res.status}, trying next...`);
    } catch (err) {
      console.warn(`Failed to fetch ${url}:`, (err as Error).message);
    }
  }
  throw new Error("All GitHub city dataset sources failed.");
}

async function main() {
  const { text, source } = await fetchCsv();
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    throw new Error("CSV appears empty");
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase().replace(/^"|"$/g, ""));
  const idx = (names: string[]) => {
    for (const n of names) {
      const i = headers.indexOf(n);
      if (i !== -1) return i;
    }
    return -1;
  };

  const cityIdx = idx(["city", "city_ascii", "name"]);
  const stateIdx = idx(["state_name", "state"]);
  const stateCodeIdx = idx(["state_id", "state_code"]);
  const countyIdx = idx(["county_name", "county"]);
  const popIdx = idx(["population"]);
  const latIdx = idx(["lat", "latitude"]);
  const lonIdx = idx(["lng", "lon", "longitude"]);
  const tzIdx = idx(["timezone"]);

  if (cityIdx === -1 || stateIdx === -1 || stateCodeIdx === -1 || latIdx === -1 || lonIdx === -1) {
    throw new Error(`Unexpected CSV headers: ${headers.join(", ")}`);
  }

  const seen = new Set<string>();
  const parsed: Omit<City, "id" | "rank">[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const city = cols[cityIdx]?.trim();
    const state = cols[stateIdx]?.trim();
    const stateCode = cols[stateCodeIdx]?.trim().toUpperCase();
    const county = countyIdx !== -1 ? (cols[countyIdx]?.trim() ?? "") : "";
    const population = popIdx !== -1 ? Number(cols[popIdx]) || 0 : 0;
    const lat = Number(cols[latIdx]);
    const lon = Number(cols[lonIdx]);
    const timezone = tzIdx !== -1 ? cols[tzIdx]?.trim() : undefined;

    if (!city || !state || !stateCode || !VALID_STATE_CODES.has(stateCode)) continue;
    if (Number.isNaN(lat) || Number.isNaN(lon)) continue;

    const slug = slugify(city);
    const stateSlug = slugify(state);
    if (!slug || !stateSlug) continue;

    const key = `${stateCode}:${slug}`;
    if (seen.has(key)) continue;
    seen.add(key);

    parsed.push({
      city,
      slug,
      state,
      stateSlug,
      stateCode,
      county,
      population: Math.round(population),
      lat: Number(lat.toFixed(5)),
      lon: Number(lon.toFixed(5)),
      ...(timezone ? { timezone } : {}),
    });
  }

  // Sort by population descending, then alphabetically
  parsed.sort((a, b) => b.population - a.population || a.city.localeCompare(b.city));

  const topCities: City[] = parsed.slice(0, TARGET_CITY_COUNT).map((c, index) => ({
    id: index + 1,
    rank: index + 1,
    ...c,
  }));

  const dataDir = path.join(process.cwd(), "data");
  fs.mkdirSync(dataDir, { recursive: true });

  const citiesPath = path.join(dataDir, "cities.json");
  fs.writeFileSync(citiesPath, JSON.stringify(topCities, null, 2), "utf-8");

  // Also write state summary
  const stateMap = new Map<
    string,
    { state: string; stateSlug: string; stateCode: string; cityCount: number; topCity: string }
  >();
  for (const c of topCities) {
    const existing = stateMap.get(c.stateCode);
    if (existing) {
      existing.cityCount += 1;
    } else {
      stateMap.set(c.stateCode, {
        state: c.state,
        stateSlug: c.stateSlug,
        stateCode: c.stateCode,
        cityCount: 1,
        topCity: c.city,
      });
    }
  }
  const states = Array.from(stateMap.values()).sort((a, b) => a.state.localeCompare(b.state));
  fs.writeFileSync(
    path.join(dataDir, "states.json"),
    JSON.stringify(states, null, 2),
    "utf-8"
  );

  console.log(`\nSuccessfully downloaded from: ${source}`);
  console.log(`Total parsed US cities: ${parsed.length}`);
  console.log(`Saved top ${topCities.length} US cities to ${citiesPath}`);
  console.log(`States covered: ${states.length}`);
  console.log(
    `Population range: #1 ${topCities[0].city}, ${topCities[0].stateCode} (${topCities[0].population.toLocaleString()}) -> #${topCities.length} ${topCities[topCities.length - 1].city}, ${topCities[topCities.length - 1].stateCode} (${topCities[topCities.length - 1].population.toLocaleString()})`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
