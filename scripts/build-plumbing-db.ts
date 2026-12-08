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

// Uncapped — show the authentic count of strictly local plumbing companies per city
// (UI paginates 20 at a time for fast mobile Core Web Vitals).
const MAX_PER_CITY = 1000;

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
  normAddress: string | null;
  cityKey: string;
  phone: string | null;
  phoneDigits: string | null;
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

// STRICT WHITELIST: Primary plumbing categories accepted automatically (unless excluded by name/domain)
const PRIMARY_PLUMBING_CATEGORIES = new Set([
  "plumbing",
  "plumber",
  "plumbing_service",
  "water_heater_installation_repair",
  "water_heater_installation_and_repair_service",
  "drain_cleaning_service",
  "septic_service",
  "septic_system_service",
]);

// Secondary trade categories ONLY accepted when the business name explicitly contains a whole-word plumbing term
const SECONDARY_TRADE_CATEGORIES = new Set([
  "hvac_service",
  "home_service",
  "contractor",
  "heating_ventilating_and_air_conditioning_equipment_repair",
  "building_or_construction_service",
  "",
]);

// Whole-word plumbing terms (avoids matching surnames like "Plumbar" or "Plumbago")
const PLUMBING_NAME_REGEX =
  /\b(plumb(ing|er|ers)?|rooter|roto[- ]?rooter|sewer|drain(age|s)?|water heater|septic|pipe lining|hydro[- ]?jet)\b/i;

// Hard exclusions for non-plumbing businesses, schools, unions, supply stores, pool cleaners, law offices
const EXCLUDED_NAME_REGEX =
  /\b(home depot|lowe'?s|ace hardware|menards|ferguson|supply house|plumbing supply|wholesale|tractor supply|harbor freight|walmart|target|costco|sam'?s club|bj'?s|plumbing fixtures|bath showroom|law office|attorney|lawyer|school|academy|college|university|training|institute|labor union|local union|ua local|pool plumbing|pool cleaning|swimming pool|hydraulic|museum|church|apartment|realty|real estate|restaurant|bar & grill|auto repair|salon|dental|clinic|pharmacy)\b/i;

const EXCLUDED_HOST_REGEX =
  /(\.(gov|edu|mil)$|(facebook|instagram|yelp|yellowpages|mapquest|bbb|angi|homeadvisor|thumbtack|costco|samsclub|homedepot|lowes|walmart|ferguson|amazon|wikipedia|linkedin|youtube)\.)/i;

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
    .replace(/\b(llc|inc|corp|co|ltd|company|services|service|the)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeAddressKey(address?: string | null): string | null {
  if (!address) return null;
  const street = address.split(",")[0]?.toLowerCase() ?? "";
  const cleaned = street
    .replace(/\b(suite|ste|apt|unit|#)\s*[a-z0-9-]+\b/g, "")
    .replace(/\b(street|st|avenue|ave|boulevard|blvd|road|rd|drive|dr|lane|ln|court|ct|way|parkway|pkwy)\b/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  return cleaned.length >= 6 ? cleaned : null;
}

function normalizeUrl(raw?: string | null): string | null {
  if (!raw) return null;
  let url = raw.trim();
  if (!url) return null;
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    // Drop .gov, .edu, aggregator/retail domains as business websites
    if (EXCLUDED_HOST_REGEX.test(host)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function cleanPhone(raw?: string | null): { formatted: string | null; digits: string | null } {
  if (!raw) return { formatted: null, digits: null };
  const trimmed = raw.trim().replace(/^tel:/i, "").trim();
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return { formatted: null, digits: null };
  const ten = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (ten.length === 10) {
    return {
      formatted: `(${ten.slice(0, 3)}) ${ten.slice(3, 6)}-${ten.slice(6)}`,
      digits: ten,
    };
  }
  return { formatted: trimmed, digits };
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
  if (/\.(gov|edu|mil)$/.test(domain)) return false;
  if (!domain.includes(".") || domain.startsWith(".") || domain.endsWith(".")) return false;
  for (const blocked of IGNORED_EMAIL_DOMAINS) {
    if (domain === blocked || domain.endsWith(`.${blocked}`)) return false;
  }
  return true;
}

function isGenuinePlumber(name: string, category?: string | null, rawWebsite?: string | null): boolean {
  if (!name || name.length < 2) return false;
  if (EXCLUDED_NAME_REGEX.test(name)) return false;
  if (rawWebsite && /\.(gov|edu|mil)(\/|$)/i.test(rawWebsite)) return false;

  const cat = (category ?? "").toLowerCase().trim();
  if (PRIMARY_PLUMBING_CATEGORIES.has(cat)) {
    return true;
  }
  if (SECONDARY_TRADE_CATEGORIES.has(cat)) {
    return PLUMBING_NAME_REGEX.test(name);
  }
  // Reject all other ~330 non-plumbing categories (law offices, schools, pools, warehouse clubs, etc.)
  return false;
}

async function main() {
  const cities = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "cities.json"), "utf-8")) as City[];

  const cityLookup = new Map<string, City>();
  for (const c of cities) {
    cityLookup.set(`${c.stateCode}:${normalizeCityName(c.city)}`, c);
  }

  const byCityKey = new Map<string, UnifiedBiz[]>();
  let rejectedNonPlumbers = 0;

  const addStrictBiz = (biz: UnifiedBiz) => {
    const targetCity = cityLookup.get(biz.cityKey);
    if (!targetCity) return;
    // Tight 35km coordinate check prevents mis-geocoded out-of-city spillover
    if (haversineKm(targetCity.lat, targetCity.lon, biz.lat, biz.lon) > 35) return;
    const bucket = byCityKey.get(biz.cityKey);
    if (bucket) bucket.push(biz);
    else byCityKey.set(biz.cityKey, [biz]);
  };

  let rawTotal = 0;

  // 1. Overture Maps US plumbing records (STRICT category whitelist + strict city/state match)
  if (fs.existsSync(RAW_OVERTURE_PATH)) {
    const overture = JSON.parse(fs.readFileSync(RAW_OVERTURE_PATH, "utf-8")) as OverturePlumber[];
    rawTotal += overture.length;
    console.log(`Loaded ${overture.length.toLocaleString()} Overture Maps records.`);

    for (const item of overture) {
      const name = item.name?.trim() ?? "";
      if (!isGenuinePlumber(name, item.category, item.website)) {
        rejectedNonPlumbers++;
        continue;
      }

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

      const { formatted: phone, digits: phoneDigits } = cleanPhone(item.phone);
      const rawEmail = item.email?.trim().toLowerCase() ?? "";

      addStrictBiz({
        id: `ov-${item.id}`,
        name,
        normName,
        address: fullAddress,
        normAddress: normalizeAddressKey(fullAddress),
        cityKey: `${stateCode}:${normCity}`,
        phone,
        phoneDigits,
        email: isValidBusinessEmail(rawEmail) ? rawEmail : null,
        website: normalizeUrl(item.website),
        openingHours: null,
        lat: item.lat,
        lon: item.lon,
        categories: [item.category || "plumbing"],
        confidence: item.confidence ?? 0.6,
        source: "overture-maps",
        sourceUrl: item.social ? normalizeUrl(item.social) : null,
      });
    }
  }

  // 2. OpenStreetMap US plumbing records (STRICT whitelist + strict addr:city/addr:state match)
  if (fs.existsSync(RAW_OSM_PATH)) {
    const rawElements = JSON.parse(fs.readFileSync(RAW_OSM_PATH, "utf-8")) as RawOsmElement[];
    rawTotal += rawElements.length;
    console.log(`Loaded ${rawElements.length.toLocaleString()} OpenStreetMap records.`);

    for (const el of rawElements) {
      const tags = el.tags ?? {};
      const name = tags.name?.trim() ?? "";
      if (tags.highway || tags.leisure || tags.natural || tags.waterway) continue;

      const rawWeb = tags.website ?? tags["contact:website"] ?? tags.url ?? null;
      const cat = tags.craft === "plumber" ? "plumber" : tags.office === "plumber" ? "plumber" : "";
      if (!isGenuinePlumber(name, cat, rawWeb)) {
        rejectedNonPlumbers++;
        continue;
      }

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

      const { formatted: phone, digits: phoneDigits } = cleanPhone(
        tags.phone ?? tags["contact:phone"] ?? tags["phone:mobile"]
      );
      const rawEmail = (tags.email ?? tags["contact:email"] ?? "").trim().toLowerCase();

      addStrictBiz({
        id: `osm-${el.type}-${el.id}`,
        name,
        normName,
        address,
        normAddress: normalizeAddressKey(address),
        cityKey: `${stateCode}:${normCity}`,
        phone,
        phoneDigits,
        email: isValidBusinessEmail(rawEmail) ? rawEmail : null,
        website: normalizeUrl(rawWeb),
        openingHours: tags.opening_hours?.trim() ?? null,
        lat: Number(lat.toFixed(5)),
        lon: Number(lon.toFixed(5)),
        categories: ["plumbing"],
        confidence: 0.78,
        source: "openstreetmap",
        sourceUrl: `https://www.openstreetmap.org/${el.type}/${el.id}`,
      });
    }
  }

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

  let citiesBuilt = 0;
  let duplicatesMerged = 0;
  let totalListingsWritten = 0;
  const listedIds = new Set<string>();

  for (const city of cities) {
    const key = `${city.stateCode}:${normalizeCityName(city.city)}`;
    const strictMatches = byCityKey.get(key) ?? [];

    // Multi-key deduplication within each city: by normalized name, phone number, OR street address
    const kept: UnifiedBiz[] = [];
    const byName = new Map<string, UnifiedBiz>();
    const byPhone = new Map<string, UnifiedBiz>();
    const byAddr = new Map<string, UnifiedBiz>();

    for (const biz of strictMatches) {
      const existing =
        byName.get(biz.normName) ??
        (biz.phoneDigits ? byPhone.get(biz.phoneDigits) : undefined) ??
        (biz.normAddress ? byAddr.get(biz.normAddress) : undefined);

      if (!existing) {
        const copy = { ...biz };
        kept.push(copy);
        byName.set(copy.normName, copy);
        if (copy.phoneDigits) byPhone.set(copy.phoneDigits, copy);
        if (copy.normAddress) byAddr.set(copy.normAddress, copy);
      } else {
        duplicatesMerged++;
        existing.phone = existing.phone ?? biz.phone;
        existing.phoneDigits = existing.phoneDigits ?? biz.phoneDigits;
        existing.email = existing.email ?? biz.email;
        existing.website = existing.website ?? biz.website;
        existing.address = existing.address ?? biz.address;
        existing.openingHours = existing.openingHours ?? biz.openingHours;
        existing.confidence = Math.max(existing.confidence, biz.confidence);
        if (existing.phoneDigits) byPhone.set(existing.phoneDigits, existing);
        if (existing.normAddress) byAddr.set(existing.normAddress, existing);
      }
    }

    const listings: BusinessListing[] = kept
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
        }
        score += (biz.confidence ?? 0.5) * 30;
        if (phone) score += 12;
        if (email) score += 10;
        if (biz.website) score += 8;
        if (biz.address) score += 5;
        if (biz.openingHours) score += 4;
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

    // Delete thin/empty cities (< 3 strictly verified local plumbing companies)
    if (listings.length < 3) {
      if (fs.existsSync(cityJsonPath)) fs.unlinkSync(cityJsonPath);
      continue;
    }

    fs.mkdirSync(stateDir, { recursive: true });

    const cityFile: CityListingsFile = {
      niche: "plumbing",
      city,
      totalBusinesses: listings.length,
      scrapedAt: nowIso,
      rankingMethod:
        "Strictly includes verified plumbing companies located inside this city, deduplicated by name, phone, and address, and ordered by listing confidence, public contact completeness, published reviews when available, and proximity.",
      businesses: listings,
    };

    fs.writeFileSync(cityJsonPath, JSON.stringify(cityFile, null, 2), "utf-8");

    const withPhone = listings.filter((b) => b.phone).length;
    const withEmail = listings.filter((b) => b.email).length;
    const withWebsite = listings.filter((b) => b.website).length;

    citiesBuilt++;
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

  index.totalCitiesScraped = citiesBuilt;
  index.totalBusinesses = totalListingsWritten;
  index.uniqueBusinesses = listedIds.size;
  fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2), "utf-8");

  console.log(`\nBuilt CLEAN plumbing-only database!`);
  console.log(`  Raw records inspected:           ${rawTotal.toLocaleString()}`);
  console.log(`  Non-plumber junk rejected:       ${rejectedNonPlumbers.toLocaleString()}`);
  console.log(`  Duplicate name/phone/addr merged:${duplicatesMerged.toLocaleString()}`);
  console.log(`  Verified cities (>= 3 plumbers): ${citiesBuilt.toLocaleString()} / ${cities.length}`);
  console.log(`  Total unique plumbing companies: ${listedIds.size.toLocaleString()}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
