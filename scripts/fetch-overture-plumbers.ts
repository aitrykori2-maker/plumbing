import fs from "node:fs";
import path from "node:path";
import { DuckDBInstance } from "@duckdb/node-api";

export interface OverturePlumber {
  id: string;
  name: string;
  category: string | null;
  confidence: number;
  address: string | null;
  city: string | null;
  state: string | null;
  postcode: string | null;
  phone: string | null;
  website: string | null;
  email: string | null;
  social: string | null;
  lat: number;
  lon: number;
}

async function getLatestOvertureRelease(): Promise<string> {
  try {
    const res = await fetch("https://stac.overturemaps.org/catalog.json", {
      headers: { "User-Agent": "us-service-directory/1.0" },
    });
    if (res.ok) {
      const json = (await res.json()) as { latest?: string; links?: { rel: string; href: string }[] };
      if (json.latest) return json.latest;
      const child = json.links?.find((l) => l.rel === "child" && /\d{4}-\d{2}-\d{2}\.\d+/.test(l.href));
      if (child) {
        const m = child.href.match(/(\d{4}-\d{2}-\d{2}\.\d+)/);
        if (m) return m[1];
      }
    }
  } catch (err) {
    console.warn("Could not fetch STAC catalog, using fallback release:", (err as Error).message);
  }
  return "2026-11-18.0";
}

function firstString(val: unknown): string | null {
  if (!val) return null;
  if (typeof val === "string") return val.trim() || null;
  if (Array.isArray(val)) {
    for (const item of val) {
      if (typeof item === "string" && item.trim()) return item.trim();
    }
  }
  // DuckDB node-api DuckDBListValue
  if (typeof val === "object" && "items" in (val as Record<string, unknown>)) {
    const items = (val as { items: unknown[] }).items;
    if (Array.isArray(items)) {
      for (const item of items) {
        if (typeof item === "string" && item.trim()) return item.trim();
      }
    }
  }
  return null;
}

async function main() {
  const release = process.argv[2] || (await getLatestOvertureRelease());
  const parquetUrl = `s3://overturemaps-us-west-2/release/${release}/theme=places/type=place/*`;

  console.log(`Using Overture Maps release: ${release}`);
  console.log(`Source: ${parquetUrl}`);

  const instance = await DuckDBInstance.create(":memory:");
  const conn = await instance.connect();

  console.log("Loading DuckDB httpfs extension...");
  await conn.run("INSTALL httpfs; LOAD httpfs;");
  await conn.run("SET s3_region='us-west-2';");
  await conn.run("SET threads=8;");

  // Inspect schema to support both v2 (taxonomy / basic_category) and v1 (categories)
  console.log("Inspecting Overture Places schema...");
  const schemaReader = await conn.runAndReadAll(
    `DESCRIBE SELECT * FROM read_parquet('${parquetUrl}', hive_partitioning=1) LIMIT 1;`
  );
  const columns = new Set(schemaReader.getRowObjects().map((r) => String(r.column_name)));
  console.log(`Detected columns: ${Array.from(columns).join(", ")}`);

  const hasTaxonomy = columns.has("taxonomy");
  const hasBasicCategory = columns.has("basic_category");
  const hasCategories = columns.has("categories");
  const hasEmails = columns.has("emails");
  const hasSocials = columns.has("socials");

  const categoryExpr = hasTaxonomy
    ? "taxonomy.primary"
    : hasCategories
      ? "categories.primary"
      : "NULL";

  const categoryFilter = [
    hasTaxonomy
      ? `taxonomy.primary IN ('plumber', 'plumbing_service', 'drain_cleaning_service', 'septic_system_service', 'water_heater_installation_and_repair_service', 'plumbing')`
      : null,
    hasBasicCategory ? `basic_category = 'plumber'` : null,
    hasCategories
      ? `categories.primary IN ('plumber', 'plumbing_service', 'drain_cleaning_service', 'septic_system_service', 'water_heater_installation_and_repair_service', 'plumbing')`
      : null,
    `names.primary ILIKE '%plumb%'`,
    `names.primary ILIKE '%rooter%'`,
  ]
    .filter(Boolean)
    .join(" OR ");

  const emailExpr = hasEmails ? "emails" : "NULL";
  const socialExpr = hasSocials ? "socials" : "NULL";

  const sql = `
SELECT
  id,
  names.primary AS name,
  ${categoryExpr} AS category,
  COALESCE(confidence, 0.5) AS confidence,
  addresses[1].freeform AS address,
  addresses[1].locality AS city,
  addresses[1].region AS state,
  addresses[1].postcode AS postcode,
  phones,
  websites,
  ${emailExpr} AS emails,
  ${socialExpr} AS socials,
  (bbox.ymin + bbox.ymax) / 2.0 AS lat,
  (bbox.xmin + bbox.xmax) / 2.0 AS lon
FROM read_parquet('${parquetUrl}', hive_partitioning=1)
WHERE
  bbox.xmin BETWEEN -165.0 AND -66.0
  AND bbox.ymin BETWEEN 18.0 AND 72.0
  AND addresses[1].country = 'US'
  AND (${categoryFilter})
`;

  console.log("Querying ALL US plumbing companies from Overture Maps S3 (this usually takes 1-3 minutes)...");
  const start = Date.now();
  const reader = await conn.runAndReadAll(sql);
  const rows = reader.getRowObjects();
  console.log(`Fetched ${rows.length.toLocaleString()} raw US plumbing rows in ${((Date.now() - start) / 1000).toFixed(1)}s!`);

  const results: OverturePlumber[] = [];
  for (const r of rows) {
    const name = typeof r.name === "string" ? r.name.trim() : "";
    if (!name || name.length < 2) continue;
    const lat = Number(r.lat);
    const lon = Number(r.lon);
    if (Number.isNaN(lat) || Number.isNaN(lon)) continue;

    results.push({
      id: String(r.id),
      name,
      category: typeof r.category === "string" ? r.category : null,
      confidence: Number(Number(r.confidence ?? 0.5).toFixed(4)),
      address: typeof r.address === "string" ? r.address.trim() || null : null,
      city: typeof r.city === "string" ? r.city.trim() || null : null,
      state: typeof r.state === "string" ? r.state.trim() || null : null,
      postcode: typeof r.postcode === "string" ? r.postcode.trim() || null : null,
      phone: firstString(r.phones),
      website: firstString(r.websites),
      email: firstString(r.emails),
      social: firstString(r.socials),
      lat: Number(lat.toFixed(5)),
      lon: Number(lon.toFixed(5)),
    });
  }

  const rawDir = path.join(process.cwd(), "data", "raw");
  fs.mkdirSync(rawDir, { recursive: true });
  const outPath = path.join(rawDir, "us-plumbers-overture.json");
  fs.writeFileSync(outPath, JSON.stringify(results), "utf-8");

  const withPhone = results.filter((x) => x.phone).length;
  const withWeb = results.filter((x) => x.website).length;
  const withEmail = results.filter((x) => x.email).length;
  console.log(`\nSaved ${results.length.toLocaleString()} US plumbing companies to ${outPath}`);
  console.log(`  With phone:   ${withPhone.toLocaleString()}`);
  console.log(`  With website: ${withWeb.toLocaleString()}`);
  console.log(`  With email:   ${withEmail.toLocaleString()}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
