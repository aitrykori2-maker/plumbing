import fs from "node:fs";
import path from "node:path";

const OVERPASS_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
];

// Split the US into 6 clean geographic bounding boxes so each Overpass query is fast and stays well under limits
const US_REGIONS = [
  { name: "Northeast", bbox: "38.5,-80.6,47.6,-66.8" },
  { name: "Southeast", bbox: "24.3,-90.5,38.5,-75.0" },
  { name: "Midwest", bbox: "36.5,-104.1,49.4,-80.5" },
  { name: "South-Central", bbox: "25.8,-106.7,37.0,-90.4" },
  { name: "West-North", bbox: "41.5,-125.0,49.4,-104.0" },
  { name: "West-South", bbox: "31.2,-125.0,41.6,-104.0" },
  { name: "Alaska-Hawaii", bbox: "18.8,-161.0,22.5,-154.5" },
];

export interface RawOsmElement {
  type: "node" | "way" | "relation";
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function queryRegion(name: string, bbox: string): Promise<RawOsmElement[]> {
  const query = `
[out:json][timeout:60];
(
  nwr["craft"="plumber"](${bbox});
  nwr["shop"="plumbing"](${bbox});
  nwr["office"="plumber"](${bbox});
  nwr["trade"="plumbing"](${bbox});
  nwr["service"="plumbing"](${bbox});
);
out center tags;
`.trim();

  for (let round = 0; round < 2; round++) {
    for (const endpoint of OVERPASS_ENDPOINTS) {
      try {
        console.log(`  [${name}] Querying ${endpoint}...`);
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 70_000);
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "User-Agent": "us-service-directory-bulk/1.0",
          },
          body: `data=${encodeURIComponent(query)}`,
          signal: controller.signal,
        });
        clearTimeout(timer);

        if (res.ok) {
          const data = (await res.json()) as { elements?: RawOsmElement[] };
          const elements = data.elements ?? [];
          console.log(`  [${name}] Got ${elements.length} raw elements!`);
          return elements;
        }
        console.warn(`  [${name}] ${endpoint} returned ${res.status}, trying next...`);
      } catch (err) {
        console.warn(`  [${name}] ${endpoint} failed: ${(err as Error).message}`);
      }
      await sleep(2500);
    }
    await sleep(5000);
  }
  console.error(`  [${name}] All endpoints failed, continuing with other regions.`);
  return [];
}

async function main() {
  const rawDir = path.join(process.cwd(), "data", "raw");
  fs.mkdirSync(rawDir, { recursive: true });
  const outPath = path.join(rawDir, "us-plumbers-osm.json");

  const byId = new Map<string, RawOsmElement>();

  // Load existing cache if present so re-runs merge cleanly
  if (fs.existsSync(outPath)) {
    const existing = JSON.parse(fs.readFileSync(outPath, "utf-8")) as RawOsmElement[];
    for (const el of existing) {
      byId.set(`${el.type}/${el.id}`, el);
    }
    console.log(`Loaded ${byId.size} cached elements from ${outPath}`);
  }

  for (const region of US_REGIONS) {
    const elements = await queryRegion(region.name, region.bbox);
    for (const el of elements) {
      if (el.tags?.name) {
        byId.set(`${el.type}/${el.id}`, el);
      }
    }
    // Save incrementally after each region
    fs.writeFileSync(outPath, JSON.stringify(Array.from(byId.values())), "utf-8");
    await sleep(4000);
  }

  console.log(`\nDone! Saved ${byId.size} unique named US plumbing businesses to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
