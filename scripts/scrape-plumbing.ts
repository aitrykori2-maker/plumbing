import fs from "node:fs";
import path from "node:path";
import type {
  BusinessListing,
  City,
  CityListingsFile,
  NicheScrapeIndex,
} from "../src/types/directory";

const OVERPASS_ENDPOINTS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
];

const DATA_DIR = path.join(process.cwd(), "data");
const LISTINGS_DIR = path.join(DATA_DIR, "listings", "plumbing");
const INDEX_PATH = path.join(LISTINGS_DIR, "_index.json");

interface CliOptions {
  start: number; // 1-based city rank
  limit: number; // how many cities to process
  target: number; // max plumbers per city (e.g. 50)
  state?: string; // optional state code filter e.g. TX
  enrichWebsites: boolean;
  force: boolean;
  delayMs: number;
}

function parseArgs(): CliOptions {
  const args = process.argv.slice(2);
  const get = (flag: string): string | undefined => {
    const idx = args.indexOf(flag);
    return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith("--")
      ? args[idx + 1]
      : undefined;
  };
  const has = (flag: string) => args.includes(flag);

  const all = has("--all");
  return {
    start: Math.max(1, Number(get("--start") ?? 1)),
    limit: all ? 2900 : Math.max(1, Number(get("--limit") ?? 15)),
    target: Math.max(10, Number(get("--target") ?? 50)),
    state: get("--state")?.toUpperCase(),
    enrichWebsites: !has("--no-enrich"),
    force: has("--force"),
    delayMs: Math.max(500, Number(get("--delay") ?? 1500)),
  };
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\b(llc|inc|corp|co|ltd|company|services|service)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeUrl(raw?: string | null): string | null {
  if (!raw) return null;
  let url = raw.trim();
  if (!url) return null;
  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }
  try {
    const parsed = new URL(url);
    return parsed.toString();
  } catch {
    return null;
  }
}

function cleanPhone(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/^tel:/i, "").trim();
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return null;
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 11 && digits.startsWith("1")) {
    return `(${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  }
  return trimmed;
}

const IGNORED_EMAIL_DOMAINS = [
  "example.com",
  "domain.com",
  "email.com",
  "sentry.io",
  "wixpress.com",
  "wix.com",
  "squarespace.com",
  "wordpress.org",
  "wordpress.com",
  "googleapis.com",
  "google.com",
  "facebook.com",
  "instagram.com",
  "twitter.com",
  "youtube.com",
  "cloudflare.com",
  "godaddy.com",
  "schema.org",
  "w3.org",
  "jquery.com",
  "gravatar.com",
  "doubleclick.net",
  "gstatic.com",
];

function isValidBusinessEmail(email: string): boolean {
  const lower = email.toLowerCase().trim();
  if (lower.length < 6 || lower.length > 100) return false;
  if (/\.(png|jpg|jpeg|gif|svg|webp|ico|css|js|woff|woff2|pdf)$/i.test(lower)) return false;
  if (/^(noreply|no-reply|donotreply|mailer-daemon|postmaster)@/i.test(lower)) return false;
  const parts = lower.split("@");
  if (parts.length !== 2) return false;
  const domain = parts[1];
  if (!domain.includes(".") || domain.startsWith(".") || domain.endsWith(".")) return false;
  for (const blocked of IGNORED_EMAIL_DOMAINS) {
    if (domain === blocked || domain.endsWith(`.${blocked}`)) return false;
  }
  return true;
}

interface OsmElement {
  type: "node" | "way" | "relation";
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

function bboxAround(lat: number, lon: number, radiusKm: number): string {
  const dLat = radiusKm / 111.32;
  const dLon = radiusKm / (111.32 * Math.max(0.2, Math.cos((lat * Math.PI) / 180)));
  const south = (lat - dLat).toFixed(4);
  const west = (lon - dLon).toFixed(4);
  const north = (lat + dLat).toFixed(4);
  const east = (lon + dLon).toFixed(4);
  return `${south},${west},${north},${east}`;
}

async function queryOverpass(lat: number, lon: number, radiusKm: number): Promise<OsmElement[]> {
  const bbox = bboxAround(lat, lon, radiusKm);
  // Uses exact tag-indexed Overpass lookups with bounding box (fast, <2s per city, avoids 504 timeouts)
  const query = `
[out:json][timeout:25];
(
  nwr["craft"="plumber"](${bbox});
  nwr["shop"="plumbing"](${bbox});
  nwr["office"="plumber"](${bbox});
  nwr["trade"="plumbing"](${bbox});
  nwr["service"="plumbing"](${bbox});
);
out center tags;
`.trim();

  let lastError: Error | null = null;
  for (let attempt = 0; attempt < OVERPASS_ENDPOINTS.length; attempt++) {
    const endpoint = OVERPASS_ENDPOINTS[attempt];
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 30_000);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": "us-service-directory-scraper/1.0 (public directory research)",
        },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (res.status === 429 || res.status >= 500) {
        lastError = new Error(`Overpass ${endpoint} returned ${res.status}`);
        await sleep(2000);
        continue;
      }
      if (!res.ok) {
        lastError = new Error(`Overpass ${endpoint} returned ${res.status}`);
        continue;
      }
      const data = (await res.json()) as { elements?: OsmElement[] };
      return data.elements ?? [];
    } catch (err) {
      lastError = err as Error;
      await sleep(1500);
    }
  }
  throw lastError ?? new Error("All Overpass endpoints failed");
}

function buildAddress(tags: Record<string, string>, fallbackCity: City): string | null {
  if (tags["addr:full"]) return tags["addr:full"].trim();
  const street = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ").trim();
  const city = tags["addr:city"] || fallbackCity.city;
  const state = tags["addr:state"] || fallbackCity.stateCode;
  const zip = tags["addr:postcode"] || "";
  if (!street) return null;
  return `${street}, ${city}, ${state}${zip ? ` ${zip}` : ""}`;
}

function isLikelyPlumbingCompany(name: string, tags: Record<string, string>): boolean {
  const lower = name.toLowerCase();
  // Exclude obvious non-service entities (parks, roads, supply-only hardware megastores if not craft=plumber)
  if (/\b(home depot|lowe'?s|ace hardware|menards|ferguson bath|supply house)\b/i.test(lower)) {
    return false;
  }
  if (tags.highway || tags.leisure || tags.natural || tags.waterway) {
    return false;
  }
  return true;
}

interface WebsiteEnrichment {
  email: string | null;
  phone: string | null;
  rating: number | null;
  reviewCount: number;
}

function extractJsonLdRating(html: string): { rating: number | null; reviewCount: number } {
  let bestRating: number | null = null;
  let bestReviews = 0;

  const scriptRegex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;

  const walk = (node: unknown) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }
    const obj = node as Record<string, unknown>;
    if (obj.aggregateRating && typeof obj.aggregateRating === "object") {
      const ar = obj.aggregateRating as Record<string, unknown>;
      const rv = Number(ar.ratingValue);
      const rc = Number(ar.reviewCount ?? ar.ratingCount ?? 0);
      if (!Number.isNaN(rv) && rv > 0 && rv <= 5 && rc > bestReviews) {
        bestRating = Number(rv.toFixed(1));
        bestReviews = Math.round(rc);
      }
    }
    if (obj["@type"] === "AggregateRating") {
      const rv = Number(obj.ratingValue);
      const rc = Number(obj.reviewCount ?? obj.ratingCount ?? 0);
      if (!Number.isNaN(rv) && rv > 0 && rv <= 5 && rc > bestReviews) {
        bestRating = Number(rv.toFixed(1));
        bestReviews = Math.round(rc);
      }
    }
    for (const val of Object.values(obj)) {
      if (val && typeof val === "object") walk(val);
    }
  };

  while ((match = scriptRegex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(match[1].trim());
      walk(parsed);
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }

  return { rating: bestRating, reviewCount: bestReviews };
}

async function enrichFromWebsite(url: string): Promise<WebsiteEnrichment> {
  const empty: WebsiteEnrichment = { email: null, phone: null, rating: null, reviewCount: 0 };
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(url, {
      redirect: "follow",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; USServiceDirectoryBot/1.0)",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return empty;

    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.includes("text/html")) return empty;

    // Read at most ~250KB
    const html = (await res.text()).slice(0, 250_000);

    // 1. Email from mailto: links first
    let email: string | null = null;
    const mailtoMatches = html.match(/mailto:([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/gi);
    if (mailtoMatches) {
      for (const m of mailtoMatches) {
        const candidate = m.replace(/^mailto:/i, "").trim().toLowerCase();
        if (isValidBusinessEmail(candidate)) {
          email = candidate;
          break;
        }
      }
    }
    // Fallback: visible email regex
    if (!email) {
      const emailMatches = html.match(/\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g);
      if (emailMatches) {
        for (const candidate of emailMatches) {
          if (isValidBusinessEmail(candidate)) {
            email = candidate.toLowerCase();
            break;
          }
        }
      }
    }

    // 2. Phone from tel: link
    let phone: string | null = null;
    const telMatch = html.match(/href=["']tel:([^"']+)["']/i);
    if (telMatch) {
      phone = cleanPhone(telMatch[1]);
    }

    // 3. Schema.org AggregateRating (real reviews & rating)
    const { rating, reviewCount } = extractJsonLdRating(html);

    return { email, phone, rating, reviewCount };
  } catch {
    return empty;
  }
}

async function runWithConcurrency<T>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<void>
) {
  let cursor = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const idx = cursor++;
      await worker(items[idx]);
    }
  });
  await Promise.all(runners);
}

function computeScore(b: Omit<BusinessListing, "rank" | "score">, city: City): number {
  let score = 0;

  // Primary ranking factor: Review count + Rating (best-to-least)
  if (b.reviewCount > 0) {
    const ratingVal = b.rating ?? 4.5;
    score += 100 + Math.log10(b.reviewCount + 1) * 45 + ratingVal * 12 + Math.min(b.reviewCount, 5000) * 0.04;
  } else if (b.rating && b.rating > 0) {
    score += 40 + b.rating * 8;
  }

  // Secondary ranking factor: Public contact completeness & verification
  if (b.phone) score += 12;
  if (b.email) score += 10;
  if (b.website) score += 8;
  if (b.address) score += 5;
  if (b.openingHours) score += 3;

  // Proximity bonus (closer to city center gets up to +2 pts)
  if (b.lat != null && b.lon != null) {
    const distKm = haversineKm(city.lat, city.lon, b.lat, b.lon);
    score += Math.max(0, 2 - distKm / 20);
  }

  return Number(score.toFixed(2));
}

function loadIndex(): NicheScrapeIndex {
  if (fs.existsSync(INDEX_PATH)) {
    return JSON.parse(fs.readFileSync(INDEX_PATH, "utf-8")) as NicheScrapeIndex;
  }
  return {
    niche: "plumbing",
    updatedAt: new Date().toISOString(),
    totalCitiesScraped: 0,
    totalBusinesses: 0,
    cities: {},
  };
}

function saveIndex(index: NicheScrapeIndex) {
  fs.mkdirSync(LISTINGS_DIR, { recursive: true });
  index.updatedAt = new Date().toISOString();
  const entries = Object.values(index.cities);
  index.totalCitiesScraped = entries.length;
  index.totalBusinesses = entries.reduce((sum, e) => sum + e.count, 0);
  fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2), "utf-8");
}

async function scrapeCity(city: City, options: CliOptions): Promise<CityListingsFile> {
  // First try 30km bounding box; if fewer than 35 results, expand to 55km
  let elements = await queryOverpass(city.lat, city.lon, 30);
  if (elements.length < 35) {
    await sleep(1000);
    elements = await queryOverpass(city.lat, city.lon, 55);
  }

  const dedupMap = new Map<string, Omit<BusinessListing, "rank" | "score">>();
  const nowIso = new Date().toISOString();

  for (const el of elements) {
    const tags = el.tags ?? {};
    const name = tags.name?.trim();
    if (!name || name.length < 2) continue;
    if (!isLikelyPlumbingCompany(name, tags)) continue;

    const normKey = normalizeName(name);
    if (!normKey) continue;

    const lat = el.lat ?? el.center?.lat ?? null;
    const lon = el.lon ?? el.center?.lon ?? null;
    const phone = cleanPhone(tags.phone ?? tags["contact:phone"] ?? tags["phone:mobile"]);
    const website = normalizeUrl(tags.website ?? tags["contact:website"] ?? tags.url);
    const rawEmail = (tags.email ?? tags["contact:email"] ?? "").trim().toLowerCase();
    const email = isValidBusinessEmail(rawEmail) ? rawEmail : null;
    const address = buildAddress(tags, city);
    const openingHours = tags.opening_hours?.trim() ?? null;

    const categories: string[] = [];
    if (tags.craft) categories.push(tags.craft);
    if (tags.shop) categories.push(tags.shop);
    if (tags.office) categories.push(tags.office);
    if (categories.length === 0) categories.push("plumber");

    const candidate: Omit<BusinessListing, "rank" | "score"> = {
      id: `osm-${el.type}-${el.id}`,
      name,
      niche: "plumbing",
      citySlug: city.slug,
      stateCode: city.stateCode,
      address,
      phone,
      email,
      website,
      rating: null,
      reviewCount: 0,
      openingHours,
      lat: lat != null ? Number(lat.toFixed(5)) : null,
      lon: lon != null ? Number(lon.toFixed(5)) : null,
      categories,
      source: "openstreetmap",
      sourceUrl: `https://www.openstreetmap.org/${el.type}/${el.id}`,
      scrapedAt: nowIso,
    };

    const existing = dedupMap.get(normKey);
    if (!existing) {
      dedupMap.set(normKey, candidate);
    } else {
      // Merge missing fields if duplicate
      existing.phone = existing.phone ?? candidate.phone;
      existing.email = existing.email ?? candidate.email;
      existing.website = existing.website ?? candidate.website;
      existing.address = existing.address ?? candidate.address;
      existing.openingHours = existing.openingHours ?? candidate.openingHours;
    }
  }

  let candidates = Array.from(dedupMap.values());

  // Pre-sort so we enrich the best candidates first (up to target + 15)
  candidates.sort((a, b) => computeScore(b, city) - computeScore(a, city));
  const toEnrich = candidates.slice(0, options.target + 15);

  if (options.enrichWebsites) {
    await runWithConcurrency(toEnrich, 8, async (biz) => {
      if (!biz.website) return;
      const enriched = await enrichFromWebsite(biz.website);
      if (!biz.email && enriched.email) biz.email = enriched.email;
      if (!biz.phone && enriched.phone) biz.phone = enriched.phone;
      if (enriched.reviewCount > 0) {
        biz.reviewCount = enriched.reviewCount;
        biz.rating = enriched.rating;
        biz.source = "openstreetmap+website-schema";
      } else if (enriched.email || enriched.phone) {
        biz.source = "openstreetmap+website";
      }
    });
  }

  // Final ranking: Best to Least
  const scored: BusinessListing[] = toEnrich
    .map((biz) => ({
      ...biz,
      rank: 0,
      score: computeScore(biz, city),
    }))
    .sort((a, b) => {
      // Primary: reviewCount descending if both have reviews, or score descending
      if (b.score !== a.score) return b.score - a.score;
      if (b.reviewCount !== a.reviewCount) return b.reviewCount - a.reviewCount;
      return a.name.localeCompare(b.name);
    })
    .slice(0, options.target)
    .map((biz, idx) => ({
      ...biz,
      rank: idx + 1,
    }));

  return {
    niche: "plumbing",
    city,
    totalBusinesses: scored.length,
    scrapedAt: nowIso,
    rankingMethod:
      "Ranked best-to-least by verified review count & rating (when published via Schema.org), followed by public contact completeness (phone, email, website, address, hours) and proximity.",
    businesses: scored,
  };
}

async function main() {
  const options = parseArgs();
  const citiesPath = path.join(DATA_DIR, "cities.json");
  if (!fs.existsSync(citiesPath)) {
    throw new Error("data/cities.json not found. Run `npm run scrape:cities` first.");
  }

  const allCities = JSON.parse(fs.readFileSync(citiesPath, "utf-8")) as City[];
  let targetCities = allCities;
  if (options.state) {
    targetCities = targetCities.filter((c) => c.stateCode === options.state);
  }
  targetCities = targetCities.slice(options.start - 1, options.start - 1 + options.limit);

  console.log(
    `Starting plumbing scraper: ${targetCities.length} cities (start=${options.start}, target=${options.target}/city, enrichWebsites=${options.enrichWebsites})`
  );

  const index = loadIndex();
  let processed = 0;

  for (const city of targetCities) {
    const stateDir = path.join(LISTINGS_DIR, city.stateCode.toLowerCase());
    const outPath = path.join(stateDir, `${city.slug}.json`);
    const indexKey = `${city.stateCode.toLowerCase()}/${city.slug}`;

    if (!options.force && fs.existsSync(outPath)) {
      console.log(`[SKIP] #${city.rank} ${city.city}, ${city.stateCode} (already scraped)`);
      continue;
    }

    try {
      const result = await scrapeCity(city, options);
      fs.mkdirSync(stateDir, { recursive: true });
      fs.writeFileSync(outPath, JSON.stringify(result, null, 2), "utf-8");

      const withPhone = result.businesses.filter((b) => b.phone).length;
      const withEmail = result.businesses.filter((b) => b.email).length;
      const withWebsite = result.businesses.filter((b) => b.website).length;
      const withReviews = result.businesses.filter((b) => b.reviewCount > 0).length;

      index.cities[indexKey] = {
        stateCode: city.stateCode,
        citySlug: city.slug,
        cityName: city.city,
        stateName: city.state,
        count: result.totalBusinesses,
        withPhone,
        withEmail,
        withWebsite,
        scrapedAt: result.scrapedAt,
      };
      saveIndex(index);

      processed++;
      console.log(
        `[OK] #${city.rank} ${city.city}, ${city.stateCode} -> ${result.totalBusinesses} plumbers (phone: ${withPhone}, email: ${withEmail}, web: ${withWebsite}, reviews: ${withReviews})`
      );
    } catch (err) {
      console.error(`[ERR] #${city.rank} ${city.city}, ${city.stateCode}:`, (err as Error).message);
    }

    await sleep(options.delayMs);
  }

  console.log(
    `\nDone! Processed ${processed} cities this run. Total scraped: ${index.totalCitiesScraped} cities, ${index.totalBusinesses} plumbing businesses.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
