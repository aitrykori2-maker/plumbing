import fs from "node:fs";
import path from "node:path";
import type {
  City,
  CityListingsFile,
  Niche,
  NicheScrapeIndex,
} from "@/types/directory";
import { MIN_INDEXABLE_LISTINGS } from "@/lib/site";

// All data is read from /data at BUILD time only (static export, no runtime DB).
const DATA_DIR = path.join(process.cwd(), "data");

export interface StateInfo {
  state: string;
  stateSlug: string;
  stateCode: string;
  cityCount: number; // Strictly verified cities (>= MIN_INDEXABLE_LISTINGS) so numbers always agree!
}

const STATE_BORDERS: Record<string, string[]> = {
  AL: ["FL", "GA", "MS", "TN"], AK: ["WA", "OR", "CA", "HI"], AZ: ["CA", "CO", "NM", "NV", "UT"],
  AR: ["LA", "MO", "MS", "OK", "TN", "TX"], CA: ["AZ", "NV", "OR"], CO: ["AZ", "KS", "NE", "NM", "OK", "UT", "WY"],
  CT: ["MA", "NY", "RI"], DE: ["MD", "NJ", "PA"], DC: ["MD", "VA"], FL: ["AL", "GA"],
  GA: ["AL", "FL", "NC", "SC", "TN"], HI: ["CA", "WA", "OR", "AK"], ID: ["MT", "NV", "OR", "UT", "WA", "WY"],
  IL: ["IA", "IN", "KY", "MO", "WI"], IN: ["IL", "KY", "MI", "OH"], IA: ["IL", "MN", "MO", "NE", "SD", "WI"],
  KS: ["CO", "MO", "NE", "OK"], KY: ["IL", "IN", "MO", "OH", "TN", "VA", "WV"], LA: ["AR", "MS", "TX"],
  ME: ["NH", "MA", "VT"], MD: ["DC", "DE", "PA", "VA", "WV"], MA: ["CT", "NH", "NY", "RI", "VT"],
  MI: ["IN", "OH", "WI"], MN: ["IA", "ND", "SD", "WI"], MS: ["AL", "AR", "LA", "TN"],
  MO: ["AR", "IA", "IL", "KS", "KY", "NE", "OK", "TN"], MT: ["ID", "ND", "SD", "WY"], NE: ["CO", "IA", "KS", "MO", "SD", "WY"],
  NV: ["AZ", "CA", "ID", "OR", "UT"], NH: ["MA", "ME", "VT"], NJ: ["DE", "NY", "PA"],
  NM: ["AZ", "CO", "OK", "TX", "UT"], NY: ["CT", "MA", "NJ", "PA", "VT"], NC: ["GA", "SC", "TN", "VA"],
  ND: ["MN", "MT", "SD"], OH: ["IN", "KY", "MI", "PA", "WV"], OK: ["AR", "CO", "KS", "MO", "NM", "TX"],
  OR: ["CA", "ID", "NV", "WA"], PA: ["DE", "MD", "NJ", "NY", "OH", "WV"], RI: ["CT", "MA"],
  SC: ["GA", "NC"], SD: ["IA", "MN", "MT", "ND", "NE", "WY"], TN: ["AL", "AR", "GA", "KY", "MO", "MS", "NC", "VA"],
  TX: ["AR", "LA", "NM", "OK"], UT: ["AZ", "CO", "ID", "NM", "NV", "WY"], VT: ["MA", "NH", "NY"],
  VA: ["DC", "KY", "MD", "NC", "TN", "WV"], WA: ["ID", "OR"], WV: ["KY", "MD", "OH", "PA", "VA"],
  WI: ["IA", "IL", "MI", "MN"], WY: ["CO", "ID", "MT", "NE", "SD", "UT"],
};

let citiesCache: City[] | null = null;
let cityMapCache: Map<string, City> | null = null;
let nichesCache: Niche[] | null = null;
let statesCache: StateInfo[] | null = null;
const indexCache = new Map<string, NicheScrapeIndex | null>();
const topMoneyCitySetCache = new Map<string, Set<string>>();

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, "utf-8")) as T;
}

export function getNiches(): Niche[] {
  if (!nichesCache) nichesCache = readJson<Niche[]>(path.join(DATA_DIR, "niches.json"));
  return nichesCache;
}

export function getActiveNiches(): Niche[] {
  return getNiches().filter((n) => n.active);
}

export function getNiche(slug: string): Niche | undefined {
  return getNiches().find((n) => n.slug === slug);
}

export function getAllCities(): City[] {
  if (citiesCache) return citiesCache;
  const file = path.join(DATA_DIR, "cities.json");
  citiesCache = fs.existsSync(file) ? readJson<City[]>(file) : [];
  return citiesCache;
}

export function getIndexableCities(niche = "plumbing"): City[] {
  return getAllCities().filter(
    (c) => getListingCount(niche, c.stateCode, c.slug) >= MIN_INDEXABLE_LISTINGS
  );
}

export function getTopCities(limit: number, niche = "plumbing"): City[] {
  return getIndexableCities(niche).slice(0, limit);
}

export function getTopMoneyCities(limit = 300, niche = "plumbing"): City[] {
  return getAllCities()
    .filter((c) => getListingCount(niche, c.stateCode, c.slug) >= 10)
    .slice(0, limit);
}

export function isTopMoneyCity(stateSlug: string, citySlug: string, niche = "plumbing"): boolean {
  let set = topMoneyCitySetCache.get(niche);
  if (!set) {
    set = new Set(getTopMoneyCities(300, niche).map((c) => `${c.stateSlug}/${c.slug}`));
    topMoneyCitySetCache.set(niche, set);
  }
  return set.has(`${stateSlug}/${citySlug}`);
}

export function getCity(stateSlug: string, citySlug: string): City | undefined {
  if (!cityMapCache) {
    cityMapCache = new Map(getAllCities().map((c) => [`${c.stateSlug}/${c.slug}`, c]));
  }
  return cityMapCache.get(`${stateSlug}/${citySlug}`);
}

export function getCitiesByState(stateSlug: string): City[] {
  return getAllCities().filter((c) => c.stateSlug === stateSlug);
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getNearbyCities(
  city: City,
  limit = 8,
  niche = "plumbing"
): { city: City; distanceKm: number }[] {
  return getCitiesByState(city.stateSlug)
    .filter(
      (c) =>
        c.slug !== city.slug &&
        getListingCount(niche, c.stateCode, c.slug) >= MIN_INDEXABLE_LISTINGS
    )
    .map((c) => ({ city: c, distanceKm: haversineKm(city.lat, city.lon, c.lat, c.lon) }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}

/** States with EXACT active city counts (>= 3 verified plumbing companies) so totals always match 100%. */
export function getStates(niche = "plumbing"): StateInfo[] {
  if (statesCache && niche === "plumbing") return statesCache;
  const map = new Map<string, StateInfo>();
  for (const c of getIndexableCities(niche)) {
    const s = map.get(c.stateCode);
    if (s) s.cityCount += 1;
    else
      map.set(c.stateCode, {
        state: c.state,
        stateSlug: c.stateSlug,
        stateCode: c.stateCode,
        cityCount: 1,
      });
  }
  const result = Array.from(map.values()).sort((a, b) => a.state.localeCompare(b.state));
  if (niche === "plumbing") statesCache = result;
  return result;
}

export function getState(stateSlug: string): StateInfo | undefined {
  return getStates().find((s) => s.stateSlug === stateSlug);
}

export function getNeighboringStates(stateCode: string): StateInfo[] {
  const codes = STATE_BORDERS[stateCode] ?? [];
  const all = getStates();
  return codes
    .map((code) => all.find((s) => s.stateCode === code))
    .filter((s): s is StateInfo => Boolean(s));
}

export function getNicheScrapeIndex(niche = "plumbing"): NicheScrapeIndex | null {
  if (indexCache.has(niche)) return indexCache.get(niche) ?? null;
  const file = path.join(DATA_DIR, "listings", niche, "_index.json");
  const value = fs.existsSync(file) ? readJson<NicheScrapeIndex>(file) : null;
  indexCache.set(niche, value);
  return value;
}

export function getListingCount(niche: string, stateCode: string, citySlug: string): number {
  return getNicheScrapeIndex(niche)?.cities[`${stateCode.toLowerCase()}/${citySlug}`]?.count ?? 0;
}

export function getCityScrapedAt(niche: string, stateCode: string, citySlug: string): string | null {
  return getNicheScrapeIndex(niche)?.cities[`${stateCode.toLowerCase()}/${citySlug}`]?.scrapedAt ?? null;
}

export function getCityListings(
  niche: string,
  stateCode: string,
  citySlug: string
): CityListingsFile | null {
  const file = path.join(DATA_DIR, "listings", niche, stateCode.toLowerCase(), `${citySlug}.json`);
  return fs.existsSync(file) ? readJson<CityListingsFile>(file) : null;
}

export function getNicheStats(niche = "plumbing") {
  const idx = getNicheScrapeIndex(niche);
  const entries = idx ? Object.values(idx.cities) : [];
  const activeCount = entries.filter((e) => e.count >= MIN_INDEXABLE_LISTINGS).length;
  return {
    cities: activeCount,
    citiesWithListings: activeCount,
    indexableCities: activeCount,
    totalListings: idx?.totalBusinesses ?? 0,
    uniqueBusinesses: idx?.uniqueBusinesses ?? idx?.totalBusinesses ?? 0,
    states: getStates(niche).length,
    updatedAt: idx?.updatedAt ?? new Date().toISOString(),
  };
}

export function getStateStats(niche: string, stateSlug: string) {
  const cities = getCitiesByState(stateSlug);
  let totalListings = 0;
  let activeCities = 0;
  for (const c of cities) {
    const n = getListingCount(niche, c.stateCode, c.slug);
    if (n >= MIN_INDEXABLE_LISTINGS) {
      totalListings += n;
      activeCities += 1;
    }
  }
  return { cityCount: activeCities, totalListings };
}
