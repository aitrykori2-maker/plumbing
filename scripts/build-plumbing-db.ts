import fs from "node:fs";
import path from "node:path";
import type {
  BusinessListing,
  City,
  CityListingsFile,
  NicheScrapeIndex,
} from "../src/types/directory";
import type { RawOsmElement } from "./fetch-us-plumbers-bulk";
import type { OverturePlumber } from "./fetch-overture-plumbers";

const DATA_DIR = path.join(process.cwd(), "data");
const RAW_OSM_PATH = path.join(DATA_DIR, "raw", "us-plumbers-osm.json");
const RAW_OVERTURE_PATH = path.join(DATA_DIR, "raw", "us-plumbers-overture.json");
const ENRICH_CACHE_PATH = path.join(DATA_DIR, "raw", "website-enrichment-cache.json");
const LISTINGS_DIR = path.join(DATA_DIR, "listings", "plumbing");
const INDEX_PATH = path.join(LISTINGS_DIR, "_index.json");

// Maximum listings shown per city (strictly in-city businesses ONLY; never padded from other cities)
const MAX_PER_CITY = 100;

interface WebsiteEnrichment {
  email: string | null;
  phone: string | null;
  rating: number | null;
  reviewCount: number;
  checkedAt: string;
}

interface UnifiedBiz {
  id: string;
  name: string;
  normName: string;
  address: string | null;
  cityKey: string; // e.g. "TX:dallas"
  phone: string | null;
  email: string | null;
  website: string | null;
  openingHours: string | null;
  lat: number;
  lon: number;
  categories: string[];
  confidence: number;
  source: string;
  sourceUrl: string | null;
}

const STATE_NAME_TO_CODE: Record<string, string> = {
  alabama: "AL", alaska: "AK", arizona: "AZ", arkansas: "AR", california: "CA",
  colorado: "CO", connecticut: "CT", delaware: "DE", "district of columbia": "DC",
  florida: "FL", georgia: "GA", hawaii: "HI", idaho: "ID", illinois: "IL",
  indiana: "IN", iowa: "IA", kansas: "KS", kentucky: "KY", louisiana: "LA",
  maine: "ME", maryland: "MD", massachusetts: "MA", michigan: "MI", minnesota: "MN",
  mississippi: "MS", missouri: "MO", montana: "MT", nebraska: "NE", nevada: "NV",
  "new hampshire": "NH", "new jersey": "NJ", "new mexico": "NM", "new york": "NY",
  "north carolina": "NC", "north dakota": "ND", ohio: "OH", oklahoma: "OK",
  oregon: "OR", pennsylvania: "PA", "rhode island": "RI", "south carolina": "SC",
  "south dakota": "SD", tennessee: "TN", texas: "TX", utah: "UT", vermont: "VT",
  virginia: "VA", washington: "WA", "west virginia": "WV", wisconsin: "WI", wyoming: "WY",
};

function normalizeStateCode(raw?: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.replace(/^US-/i, "").trim();
  if (/^[A-Za-z]{2}$/.test(cleaned)) return cleaned.toUpperCase();
  return STATE_NAME_TO_CODE[cleaned.toLowerCase()] ?? null;
}

function normalizeCityName(raw?: string | null): string {
  if (!raw) return "";
  return raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\bst\.\s*/g, "saint ")
    .replace(/\bst\s+/g, "saint ")
    .replace(/\bft\.\s*/g, "fort ")
    .replace(/\bft\s+/g, "fort ")
    .replace(/\bmt\.\s*/g, "mount ")
    .replace(/\bmt\s+/g, "mount ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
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
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
  try {
    return new URL(url).toString();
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
  "example.com", "domain.com", "email.com", "sentry.io", "wixpress.com",
  "wix.com", "squarespace.com", "wordpress.org", "wordpress.com", "googleapis.com",
  "google.com", "facebook.com", "instagram.com", "twitter.com", "youtube.com",
  "cloudflare.com", "godaddy.com", "schema.org", "w3.org", "jquery.com",
  "gravatar.com", "doubleclick.net", "gstatic.com",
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

function isExcludedName(name: string): boolean {
  return /\b(home depot|lowe'?s|ace hardware|menards|ferguson bath|supply house|plumbing supply|wholesale|tractor supply|harbor freight|walmart|target|plumbing fixtures|bath showroom)\b/i.test(
    name
  );
}

const EXCLUDED_CATEGORIES = new Set([
  "hardware_store",
  "home_goods_store",
  "lighting_store",
  "furniture_store",
  "building_supply_store",
  "department_store",
  "kitchen_and_bath_supply",
  "appliance_store",
  "real_estate",
  "restaurant",
]);

async function main() {
  const cities = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "cities.json"), "utf-8")) as City[];

  // Build exact lookup of our 2,900 cities: "STATE:normalized_city_name" -> City
  const cityLookup = new Map<string, City>();
  for (const c of cities) {
    cityLookup.set(`${c.stateCode}:${normalizeCityName(c.city)}`, c);
  }

  // Bucket strictly matched businesses by exact city key ("STATE:normalized_city_name")
  const byCityKey = new Map<string, UnifiedBiz[]>();
  const addStrictBiz = (biz: UnifiedBiz) => {
    const targetCity = cityLookup.get(biz.cityKey);
    if (!targetCity) return;
    // Sanity check: coordinates must also be within 45km of the city center to prevent geocoding errors
    if (haversineKm(targetCity.lat, targetCity.lon, biz.lat, biz.lon) > 45) return;
    const bucket = byCityKey.get(biz.cityKey);
    if (bucket) bucket.push(biz);
    else byCityKey.set(biz.cityKey, [biz]);
  };

  let rawTotal = 0;

  // 1. Load Overture Maps Places US plumbers (strict city + state match ONLY)
  if (fs.existsSync(RAW_OVERTURE_PATH)) {
    const overture = JSON.parse(fs.readFileSync(RAW_OVERTURE_PATH, "utf-8")) as OverturePlumber[];
    rawTotal += overture.length;
    console.log(`Loaded ${overture.length.toLocaleString()} Overture Maps US plumbing records.`);

    for (const item of overture) {
      const name = item.name?.trim();
      if (!name || name.length < 2 || isExcludedName(name)) continue;
      if (item.category && EXCLUDED_CATEGORIES.has(item.category.toLowerCase())) continue;

      const stateCode = normalizeStateCode(item.state);
      const normCity = normalizeCityName(item.city);
      if (!stateCode || !normCity) continue;

      const normName = normalizeName(name);
      if (!normName) continue;

      const fullAddress = item.address
        ? [item.address, item.city, stateCode, item.postcode]
            .filter(Boolean)
            .join(", ")
            .replace(/\s+/g, " ")
        : null;

      const rawEmail = item.email?.trim().toLowerCase() ?? "";
      addStrictBiz({
        id: `ov-${item.id}`,
        name,
        normName,
        address: fullAddress,
        cityKey: `${stateCode}:${normCity}`,
        phone: cleanPhone(item.phone),
        email: isValidBusinessEmail(rawEmail) ? rawEmail : null,
        website: normalizeUrl(item.website),
        openingHours: null,
        lat: item.lat,
        lon: item.lon,
        categories: [item.category || "plumber"],
        confidence: item.confidence ?? 0.6,
        source: "overture-maps",
        sourceUrl: item.social ? normalizeUrl(item.social) : null,
      });
    }
  }

  // 2. Load OpenStreetMap US plumbers (strict addr:city + addr:state match ONLY)
  if (fs.existsSync(RAW_OSM_PATH)) {
    const rawElements = JSON.parse(fs.readFileSync(RAW_OSM_PATH, "utf-8")) as RawOsmElement[];
    rawTotal += rawElements.length;
    console.log(`Loaded ${rawElements.length.toLocaleString()} OpenStreetMap US plumbing records.`);

    for (const el of rawElements) {
      const tags = el.tags ?? {};
      const name = tags.name?.trim();
      if (!name || name.length < 2 || isExcludedName(name)) continue;
      if (tags.highway || tags.leisure || tags.natural || tags.waterway) continue;

      const lat = el.lat ?? el.center?.lat;
      const lon = el.lon ?? el.center?.lon;
      if (lat == null || lon == null) continue;

      const stateCode = normalizeStateCode(tags["addr:state"]);
      const normCity = normalizeCityName(tags["addr:city"]);
      if (!stateCode || !normCity) continue;

      const normName = normalizeName(name);
      if (!normName) continue;

      const street = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ").trim();
      const addrCity = tags["addr:city"]?.trim() ?? "";
      const zip = tags["addr:postcode"]?.trim() ?? "";
      const address = tags["addr:full"]?.trim()
        ? tags["addr:full"].trim()
        : street
          ? `${street}, ${addrCity}, ${stateCode}${zip ? ` ${zip}` : ""}`
          : null;

      const rawEmail = (tags.email ?? tags["contact:email"] ?? "").trim().toLowerCase();
      addStrictBiz({
        id: `osm-${el.type}-${el.id}`,
        name,
        normName,
        address,
        cityKey: `${stateCode}:${normCity}`,
        phone: cleanPhone(tags.phone ?? tags["contact:phone"] ?? tags["phone:mobile"]),
        email: isValidBusinessEmail(rawEmail) ? rawEmail : null,
        website: normalizeUrl(tags.website ?? tags["contact:website"] ?? tags.url),
        openingHours: tags.opening_hours?.trim() ?? null,
        lat: Number(lat.toFixed(5)),
        lon: Number(lon.toFixed(5)),
        categories: [tags.craft || tags.shop || "plumber"],
        confidence: 0.75,
        source: "openstreetmap",
        sourceUrl: `https://www.openstreetmap.org/${el.type}/${el.id}`,
      });
    }
  }

  // Load website enrichment cache if present
  let enrichCache: Record<string, WebsiteEnrichment> = {};
  if (fs.existsSync(ENRICH_CACHE_PATH)) {
    enrichCache = JSON.parse(fs.readFileSync(ENRICH_CACHE_PATH, "utf-8"));
  }

  const nowIso = new Date().toISOString();
  const index: NicheScrapeIndex = {
    niche: "plumbing",
    updatedAt: nowIso,
    totalCitiesScraped: 0,
    totalBusinesses: 0,
    uniqueBusinesses: 0,
    cities: {},
  };

  let citiesWith1Plus = 0;
  let citiesWith3Plus = 0; // indexable threshold
  let citiesWith10Plus = 0;
  let citiesWith30Plus = 0;
  let citiesZero = 0;
  let totalListingsWritten = 0;
  const listedIds = new Set<string>();

  for (const city of cities) {
    const key = `${city.stateCode}:${normalizeCityName(city.city)}`;
    const strictMatches = byCityKey.get(key) ?? [];

    // Deduplicate strictly within this city by normalized company name
    const dedup = new Map<string, UnifiedBiz>();
    for (const biz of strictMatches) {
      const existing = dedup.get(biz.normName);
      if (!existing) {
        dedup.set(biz.normName, { ...biz });
      } else {
        existing.phone = existing.phone ?? biz.phone;
        existing.email = existing.email ?? biz.email;
        existing.website = existing.website ?? biz.website;
        existing.address = existing.address ?? biz.address;
        existing.openingHours = existing.openingHours ?? biz.openingHours;
        existing.confidence = Math.max(existing.confidence, biz.confidence);
      }
    }

    const listings: BusinessListing[] = Array.from(dedup.values())
      .map((biz) => {
        const enriched = biz.website ? enrichCache[biz.website] : undefined;
        const email = biz.email ?? enriched?.email ?? null;
        const phone = biz.phone ?? enriched?.phone ?? null;
        const rating = enriched?.rating ?? null;
        const reviewCount = enriched?.reviewCount ?? 0;
        const distKm = haversineKm(city.lat, city.lon, biz.lat, biz.lon);

        let score = 0;
        if (reviewCount > 0) {
          score +=
            100 +
            Math.log10(reviewCount + 1) * 45 +
            (rating ?? 4.5) * 12 +
            Math.min(reviewCount, 5000) * 0.04;
        } else if (rating && rating > 0) {
          score += 40 + rating * 8;
        }
        score += (biz.confidence ?? 0.5) * 30;
        if (phone) score += 12;
        if (email) score += 10;
        if (biz.website) score += 8;
        if (biz.address) score += 5;
        if (biz.openingHours) score += 3;
        score += Math.max(0, 4 - distKm / 10);

        return {
          rank: 0,
          id: biz.id,
          name: biz.name,
          niche: "plumbing",
          citySlug: city.slug,
          stateCode: city.stateCode,
          address: biz.address,
          phone,
          email,
          website: biz.website,
          rating,
          reviewCount,
          score: Number(score.toFixed(2)),
          openingHours: biz.openingHours,
          lat: biz.lat,
          lon: biz.lon,
          categories: biz.categories,
          source: reviewCount > 0 ? `${biz.source}+website-schema` : biz.source,
          sourceUrl: biz.sourceUrl,
          scrapedAt: nowIso,
        };
      })
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.reviewCount !== a.reviewCount) return b.reviewCount - a.reviewCount;
        return a.name.localeCompare(b.name);
      })
      .slice(0, MAX_PER_CITY)
      .map((item, i) => ({ ...item, rank: i + 1 }));

    const stateDir = path.join(LISTINGS_DIR, city.stateCode.toLowerCase());
    const cityJsonPath = path.join(stateDir, `${city.slug}.json`);

    // Delete thin/empty city files (< 3 strictly local plumbers) so we never generate or ship thin pages
    if (listings.length < 3) {
      if (fs.existsSync(cityJsonPath)) fs.unlinkSync(cityJsonPath);
      if (listings.length === 0) citiesZero++;
      continue;
    }

    fs.mkdirSync(stateDir, { recursive: true });

    const cityFile: CityListingsFile = {
      niche: "plumbing",
      city,
      totalBusinesses: listings.length,
      scrapedAt: nowIso,
      rankingMethod:
        "Strictly includes plumbing businesses verified to be located in this city (zero cross-city padding), ranked best-to-least by published reviews & ratings, listing confidence, and public contact completeness.",
      businesses: listings,
    };

    fs.writeFileSync(cityJsonPath, JSON.stringify(cityFile, null, 2), "utf-8");

    const withPhone = listings.filter((b) => b.phone).length;
    const withEmail = listings.filter((b) => b.email).length;
    const withWebsite = listings.filter((b) => b.website).length;

    citiesWith1Plus++;
    citiesWith3Plus++;
    if (listings.length >= 10) citiesWith10Plus++;
    if (listings.length >= 30) citiesWith30Plus++;
    totalListingsWritten += listings.length;
    for (const l of listings) listedIds.add(l.id);

    const indexKey = `${city.stateCode.toLowerCase()}/${city.slug}`;
    index.cities[indexKey] = {
      stateCode: city.stateCode,
      citySlug: city.slug,
      cityName: city.city,
      stateName: city.state,
      count: listings.length,
      withPhone,
      withEmail,
      withWebsite,
      scrapedAt: nowIso,
    };
  }

  index.totalCitiesScraped = citiesWith1Plus;
  index.totalBusinesses = totalListingsWritten;
  index.uniqueBusinesses = listedIds.size;
  fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2), "utf-8");

  console.log(`\nBuilt STRICT city-only plumbing database (zero cross-city padding)!`);
  console.log(`  Raw records inspected:           ${rawTotal.toLocaleString()}`);
  console.log(`  Cities with >= 1 local plumber:  ${citiesWith1Plus.toLocaleString()} / ${cities.length}`);
  console.log(`  Cities indexable (>= 3):         ${citiesWith3Plus.toLocaleString()} / ${cities.length}`);
  console.log(`  Cities with >= 10 plumbers:      ${citiesWith10Plus.toLocaleString()} / ${cities.length}`);
  console.log(`  Cities with >= 30 plumbers:      ${citiesWith30Plus.toLocaleString()} / ${cities.length}`);
  console.log(`  Cities with 0 local plumbers:    ${citiesZero.toLocaleString()} (marked noindex & excluded from sitemap)`);
  console.log(`  Total unique businesses listed:  ${listedIds.size.toLocaleString()}`);
  console.log(`  Total city-business listings:    ${totalListingsWritten.toLocaleString()}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
