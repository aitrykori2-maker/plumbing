import fs from "node:fs";
import path from "node:path";
import type { City, NicheScrapeIndex } from "../src/types/directory";

const DATA_DIR = path.join(process.cwd(), "data");
const PUBLIC_DIR = path.join(process.cwd(), "public");

// Compact tuple format: [city, slug, state, stateSlug, stateCode, plumbingCount, lat, lon]
// Includes rounded lat/lon so client-side "Near Me" geolocation works with zero backend!
export type SearchCityTuple = [string, string, string, string, string, number, number, number];

function main() {
  const cities = JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, "cities.json"), "utf-8")
  ) as City[];

  const indexPath = path.join(DATA_DIR, "listings", "plumbing", "_index.json");
  const plumbingIndex: NicheScrapeIndex | null = fs.existsSync(indexPath)
    ? (JSON.parse(fs.readFileSync(indexPath, "utf-8")) as NicheScrapeIndex)
    : null;

  const tuples: SearchCityTuple[] = [];
  for (const c of cities) {
    const key = `${c.stateCode.toLowerCase()}/${c.slug}`;
    const count = plumbingIndex?.cities[key]?.count ?? 0;
    if (count >= 3) {
      tuples.push([
        c.city,
        c.slug,
        c.state,
        c.stateSlug,
        c.stateCode,
        count,
        Number(c.lat.toFixed(2)),
        Number(c.lon.toFixed(2)),
      ]);
    }
  }

  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  const outPath = path.join(PUBLIC_DIR, "search-index.json");
  fs.writeFileSync(outPath, JSON.stringify(tuples), "utf-8");

  const sizeKb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`Generated ${outPath} (${tuples.length} verified cities with geo, ${sizeKb} KB)`);
}

main();
