"use client";

import { useMemo, useState } from "react";
import { List, Map as MapIcon, Phone, Scale, Search, SearchX, X } from "lucide-react";
import type { BusinessListing } from "@/types/directory";
import { displayHost, telHref } from "@/lib/format";
import BusinessCard from "./BusinessCard";
import CityMapView from "./CityMapView";

type FilterKey =
  | "all"
  | "247"
  | "drain"
  | "water-heater"
  | "sewer"
  | "leak"
  | "phone"
  | "email"
  | "website"
  | "reviews";
type SortKey = "rank" | "reviews" | "name";

const PAGE_SIZE = 20;

const TESTS: Record<FilterKey, (b: BusinessListing) => boolean> = {
  all: () => true,
  "247": (b) =>
    Boolean(
      (b.openingHours && /24\/7|24\s*hours/i.test(b.openingHours)) ||
        /\b(24|emergency|all[- ]?hours)\b/i.test(b.name)
    ),
  drain: (b) => /\b(drain|rooter|clog|jet)\b/i.test(`${b.name} ${b.categories.join(" ")}`),
  "water-heater": (b) =>
    /\b(water heater|tankless|boiler|hot water)\b/i.test(`${b.name} ${b.categories.join(" ")}`),
  sewer: (b) => /\b(sewer|septic|trenchless)\b/i.test(`${b.name} ${b.categories.join(" ")}`),
  leak: (b) => /\b(leak|slab|repipe|pipe)\b/i.test(`${b.name} ${b.categories.join(" ")}`),
  phone: (b) => Boolean(b.phone),
  email: (b) => Boolean(b.email),
  website: (b) => Boolean(b.website),
  reviews: (b) => b.reviewCount > 0,
};

const LABELS: Record<FilterKey, string> = {
  all: "All",
  "247": "24/7 & Emergency",
  drain: "Drain & Rooter",
  "water-heater": "Water Heater",
  sewer: "Sewer",
  leak: "Leak & Pipe",
  phone: "Has Phone",
  email: "Has Email",
  website: "Has Website",
  reviews: "Has Reviews",
};

export default function ListingBrowser({
  listings,
  cityName = "this city",
}: {
  listings: BusinessListing[];
  cityName?: string;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [sort, setSort] = useState<SortKey>("rank");
  const [view, setView] = useState<"list" | "map">("list");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const counts = useMemo(
    () =>
      Object.fromEntries(
        (Object.keys(TESTS) as FilterKey[]).map((k) => [k, listings.filter(TESTS[k]).length])
      ) as Record<FilterKey, number>,
    [listings]
  );

  const hasAnyReviews = counts.reviews > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = listings.filter(
      (b) => TESTS[filter](b) && (!q || b.name.toLowerCase().includes(q) || (b.address ?? "").toLowerCase().includes(q))
    );
    if (sort === "reviews" && hasAnyReviews) {
      out.sort((a, b) => b.reviewCount - a.reviewCount || a.rank - b.rank);
    } else if (sort === "name") {
      out.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      out.sort((a, b) => a.rank - b.rank);
    }
    return out;
  }, [listings, query, filter, sort, hasAnyReviews]);

  const paginated = filtered.slice(0, visibleCount);
  const remaining = Math.max(0, filtered.length - paginated.length);

  const compareList = useMemo(
    () => listings.filter((b) => compareIds.includes(b.id)),
    [listings, compareIds]
  );

  const toggleCompare = (biz: BusinessListing) => {
    setCompareIds((prev) =>
      prev.includes(biz.id)
        ? prev.filter((id) => id !== biz.id)
        : prev.length < 3
          ? [...prev, biz.id]
          : prev
    );
  };

  // Only show filter chips that actually have >= 1 matching listing (hides dead 0-count controls)
  const visibleChips = (Object.keys(TESTS) as FilterKey[]).filter(
    (k) => k === "all" || counts[k] > 0
  );

  return (
    <div className="w-full min-w-0">
      {/* Filter, Sort & List/Map Bar (sticky on desktop so mobile keeps full scroll viewport) */}
      <div className="rounded-2xl border border-slate-200 bg-white/95 p-3.5 backdrop-blur sm:p-4 md:sticky md:top-16 md:z-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <label htmlFor="biz-q" className="sr-only">
              Search company name or ZIP
            </label>
            <input
              id="biz-q"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search company name or ZIP…"
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 md:text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:justify-end">
            <label className="flex min-w-0 flex-1 items-center gap-2 text-sm text-slate-500 sm:flex-initial">
              <span className="hidden sm:inline">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-10 w-full min-w-0 rounded-lg border border-slate-200 bg-white px-2.5 text-base font-medium text-slate-700 focus:border-blue-600 focus:outline-none sm:w-auto md:text-sm"
              >
                <option value="rank">Best Ranked (#1–#{listings.length})</option>
                {hasAnyReviews && <option value="reviews">Most Reviews</option>}
                <option value="name">Name (A–Z)</option>
              </select>
            </label>

            <div className="inline-flex shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              <button
                type="button"
                onClick={() => setView("list")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                  view === "list" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden /> List
              </button>
              <button
                type="button"
                onClick={() => setView("map")}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                  view === "map" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500"
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" aria-hidden /> Map
              </button>
            </div>
          </div>
        </div>

        <div role="group" aria-label="Filter listings" className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
          {visibleChips.map((k) => {
            const on = filter === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setFilter(k);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition ${
                  on
                    ? "bg-blue-600 text-white ring-blue-600"
                    : "bg-white text-slate-600 ring-slate-200 hover:ring-slate-300"
                }`}
              >
                {LABELS[k]}{" "}
                <span className={on ? "text-blue-100" : "text-slate-400"}>{counts[k]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
        <p aria-live="polite">
          Showing{" "}
          <span className="font-medium text-slate-900">
            {view === "list" ? paginated.length : filtered.length}
          </span>{" "}
          of {filtered.length} matching companies
          {filtered.length !== listings.length ? ` (${listings.length} total)` : ""}
        </p>
        {compareIds.length > 0 && (
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Scale className="h-3.5 w-3.5" aria-hidden /> Compare {compareIds.length}/3 Selected
          </button>
        )}
      </div>

      {/* Map vs Paginated List */}
      {filtered.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
          <SearchX className="mx-auto h-8 w-8 text-slate-400" aria-hidden />
          <p className="mt-3 font-medium text-slate-900">No companies match these filters</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Clear filters
          </button>
        </div>
      ) : view === "map" ? (
        <CityMapView listings={filtered} cityName={cityName} />
      ) : (
        <>
          <ol className="mt-4 space-y-4">
            {paginated.map((b) => (
              <li key={b.id}>
                <BusinessCard
                  biz={b}
                  compared={compareIds.includes(b.id)}
                  compareDisabled={compareIds.length >= 3}
                  onToggleCompare={toggleCompare}
                />
              </li>
            ))}
          </ol>

          {remaining > 0 && (
            <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="w-full rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-blue-400 hover:text-blue-700 sm:w-auto"
              >
                Show {Math.min(PAGE_SIZE, remaining)} More ({remaining} remaining)
              </button>
              {remaining > PAGE_SIZE && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(filtered.length)}
                  className="text-xs font-medium text-slate-500 hover:text-blue-600"
                >
                  Show all {filtered.length}
                </button>
              )}
            </div>
          )}
        </>
      )}

      {/* Side-by-Side Compare Modal */}
      {compareOpen && compareList.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Compare plumbing companies"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Compare Plumbing Companies ({compareList.length}/3)
                </h2>
                <p className="text-xs text-slate-500">Side-by-side contact &amp; listing comparison</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCompareIds([]);
                    setCompareOpen(false);
                  }}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  aria-label="Close comparison"
                  onClick={() => setCompareOpen(false)}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {compareList.map((b) => (
                <div key={b.id} className="flex min-w-0 flex-col rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
                      Rank #{b.rank}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleCompare(b)}
                      className="text-xs text-slate-400 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                  <h3 className="mt-2 font-semibold text-slate-900">{b.name}</h3>
                  <dl className="mt-3 flex-1 space-y-2 text-xs text-slate-600">
                    <div>
                      <dt className="font-semibold text-slate-400">Phone</dt>
                      <dd className="mt-0.5 font-medium text-slate-900">{b.phone ?? "Not listed"}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-400">Email</dt>
                      <dd className="mt-0.5 truncate">{b.email ?? "Not listed"}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-400">Website</dt>
                      <dd className="mt-0.5 truncate">
                        {b.website ? displayHost(b.website) : "Not listed"}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-400">Hours</dt>
                      <dd className="mt-0.5">{b.openingHours ?? "Call to confirm"}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-400">Address</dt>
                      <dd className="mt-0.5">{b.address ?? "Not listed"}</dd>
                    </div>
                  </dl>
                  {b.phone && (
                    <a
                      href={telHref(b.phone)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden /> Call {b.phone}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
