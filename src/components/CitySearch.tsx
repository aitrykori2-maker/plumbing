"use client";

import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LocateFixed, MapPin, Search } from "lucide-react";
import type { Niche } from "@/types/directory";

// [city, slug, state, stateSlug, stateCode, plumbingCount, lat, lon]
type SearchCityTuple = [string, string, string, string, string, number, number?, number?];

let cachedIndex: SearchCityTuple[] | null = null;
let fetchPromise: Promise<SearchCityTuple[]> | null = null;

function loadSearchIndex(): Promise<SearchCityTuple[]> {
  if (cachedIndex) return Promise.resolve(cachedIndex);
  if (!fetchPromise) {
    fetchPromise = fetch("/search-index.json")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: SearchCityTuple[]) => {
        cachedIndex = data;
        return data;
      })
      .catch(() => []);
  }
  return fetchPromise;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9, ]/g, "")
    .trim();

function distSq(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const dLat = lat1 - lat2;
  const dLon = (lon1 - lon2) * Math.cos((lat1 * Math.PI) / 180);
  return dLat * dLat + dLon * dLon;
}

interface Props {
  niches?: Niche[];
  defaultNiche?: string;
  variant?: "hero" | "compact";
  placeholder?: string;
  onNavigate?: () => void;
}

export default function CitySearch({ variant = "compact", placeholder, onNavigate }: Props) {
  const router = useRouter();
  const id = useId();
  const [cities, setCities] = useState<SearchCityTuple[]>(() => cachedIndex ?? []);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const ensureLoaded = () => {
    if (cachedIndex) {
      if (cities.length === 0) setCities(cachedIndex);
      return;
    }
    setLoading(true);
    loadSearchIndex().then((data) => {
      setCities(data);
      setLoading(false);
    });
  };

  const results = useMemo(() => {
    const q = norm(query);
    if (!q || cities.length === 0) return [];
    const [cityPart = "", statePart = ""] = q.split(",").map((s) => s.trim());
    const starts: SearchCityTuple[] = [];
    const contains: SearchCityTuple[] = [];

    for (const c of cities) {
      const [cityName, , stateName, , stateCode] = c;
      if (
        statePart &&
        !(stateCode.toLowerCase().startsWith(statePart) || norm(stateName).startsWith(statePart))
      ) {
        continue;
      }
      const name = norm(cityName);
      if (name.startsWith(cityPart)) starts.push(c);
      else if (name.includes(cityPart)) contains.push(c);
      if (starts.length >= 8) break;
    }
    return [...starts, ...contains].slice(0, 8);
  }, [cities, query]);

  const go = (c: SearchCityTuple) => {
    const [cityName, citySlug, , stateSlug, stateCode] = c;
    setOpen(false);
    setQuery(`${cityName}, ${stateCode}`);
    onNavigate?.();
    router.push(`/plumbing/${stateSlug}/${citySlug}/`);
  };

  const handleNearMe = () => {
    setGeoError(null);
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoError("Location not supported by this browser.");
      return;
    }
    setLocating(true);
    Promise.all([
      loadSearchIndex(),
      new Promise<GeolocationPosition>((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 8000 })
      ),
    ])
      .then(([index, pos]) => {
        const { latitude, longitude } = pos.coords;
        let best: SearchCityTuple | null = null;
        let bestDist = Infinity;
        for (const c of index) {
          if (c[6] == null || c[7] == null) continue;
          const d = distSq(latitude, longitude, c[6], c[7]);
          if (d < bestDist) {
            bestDist = d;
            best = c;
          }
        }
        setLocating(false);
        if (best) go(best);
        else setGeoError("Could not find a nearby US city.");
      })
      .catch(() => {
        setLocating(false);
        setGeoError("Location permission denied — type your city above.");
      });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const hero = variant === "hero";
  const showList = open && query.trim().length > 0;

  return (
    <div className={`relative w-full ${hero ? "mx-auto max-w-2xl" : ""}`}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (results[active]) go(results[active]);
        }}
      >
        <div
          className={
            hero
              ? "flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.22)] sm:flex-row sm:items-center"
              : "relative"
          }
        >
          <div className="relative flex-1">
            <Search
              aria-hidden
              className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-slate-400 ${
                hero ? "left-4 h-5 w-5" : "left-3 h-4 w-4"
              }`}
            />
            <label htmlFor={`${id}-q`} className="sr-only">
              Search US cities for plumbing companies
            </label>
            <input
              id={`${id}-q`}
              type="text"
              role="combobox"
              aria-expanded={showList}
              aria-controls={`${id}-list`}
              aria-activedescendant={
                showList && results[active] ? `${id}-opt-${active}` : undefined
              }
              autoComplete="off"
              value={query}
              placeholder={
                placeholder ??
                (hero ? "Enter your US city (e.g. Houston, TX)…" : "Search city plumbers…")
              }
              onChange={(e) => {
                ensureLoaded();
                setQuery(e.target.value);
                setOpen(true);
                setActive(0);
              }}
              onFocus={() => {
                ensureLoaded();
                setOpen(true);
              }}
              onBlur={() => setOpen(false)}
              onKeyDown={onKeyDown}
              className={
                hero
                  ? "h-12 w-full rounded-xl border-0 bg-transparent pl-12 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  : "h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 md:h-9 md:text-sm"
              }
            />
          </div>

          {hero && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleNearMe}
                disabled={locating}
                className="inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
                title="Jump to nearest US city"
              >
                <LocateFixed className="h-4 w-4 text-blue-600" aria-hidden />
                <span>{locating ? "Locating…" : "Near Me"}</span>
              </button>
              <button
                type="submit"
                className="h-12 flex-1 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:flex-initial"
              >
                Find Plumbers
              </button>
            </div>
          )}
        </div>

        {showList && (
          <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-[0_12px_40px_-12px_rgba(15,23,42,0.22)]">
            {loading ? (
              <p className="px-4 py-3 text-sm text-slate-500">Loading verified US cities…</p>
            ) : results.length === 0 ? (
              <p className="px-4 py-3 text-sm text-slate-500">
                No matching city found. Try &ldquo;Houston&rdquo; or &ldquo;Dallas, TX&rdquo;.
              </p>
            ) : (
              <ul id={`${id}-list`} role="listbox" className="max-h-80 overflow-auto py-1">
                {results.map((c, i) => {
                  const [cityName, citySlug, stateName, , stateCode, count] = c;
                  return (
                    <li
                      key={`${stateCode}-${citySlug}`}
                      id={`${id}-opt-${i}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(c)}
                      className={`flex cursor-pointer items-center gap-3 px-4 py-2.5 text-sm ${
                        i === active ? "bg-slate-50" : ""
                      }`}
                    >
                      <MapPin aria-hidden className="h-4 w-4 shrink-0 text-slate-400" />
                      <span className="flex-1 truncate">
                        <span className="font-medium text-slate-900">{cityName}</span>
                        <span className="text-slate-500">, {stateName}</span>
                      </span>
                      <span className="shrink-0 text-xs tabular-nums text-slate-500">
                        {count} companies
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </form>
      {geoError && <p className="mt-2 text-xs text-amber-700">{geoError}</p>}
    </div>
  );
}
