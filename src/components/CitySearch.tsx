"use client";

import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Search } from "lucide-react";
import type { Niche } from "@/types/directory";

// [city, slug, state, stateSlug, stateCode, plumbingCount]
type SearchCityTuple = [string, string, string, string, string, number];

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

interface Props {
  niches?: Niche[]; // kept optional for backwards compatibility
  defaultNiche?: string;
  variant?: "hero" | "compact";
  placeholder?: string;
}

export default function CitySearch({ variant = "compact", placeholder }: Props) {
  const router = useRouter();
  const id = useId();
  const [cities, setCities] = useState<SearchCityTuple[]>(() => cachedIndex ?? []);
  const [loading, setLoading] = useState(false);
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
    router.push(`/plumbing/${stateSlug}/${citySlug}/`);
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
    <form
      role="search"
      className={`relative w-full ${hero ? "mx-auto max-w-xl" : ""}`}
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
            Search US cities for plumbers
          </label>
          <input
            id={`${id}-q`}
            type="text"
            role="combobox"
            aria-expanded={showList}
            aria-controls={`${id}-list`}
            aria-activedescendant={showList && results[active] ? `${id}-opt-${active}` : undefined}
            autoComplete="off"
            value={query}
            placeholder={
              placeholder ??
              (hero ? "Enter your US city (e.g. Dallas, TX)…" : "Search city plumbers…")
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
                : "h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            }
          />
        </div>

        {hero && (
          <button
            type="submit"
            className="h-12 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Find Plumbers
          </button>
        )}
      </div>

      {showList && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-[0_12px_40px_-12px_rgba(15,23,42,0.22)]">
          {loading ? (
            <p className="px-4 py-3 text-sm text-slate-500">Loading 2,216 US cities…</p>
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
                      {count} plumbers
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </form>
  );
}
