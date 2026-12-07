"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import type { BusinessListing } from "@/types/directory";
import BusinessCard from "./BusinessCard";

type FilterKey = "all" | "phone" | "email" | "website" | "reviews";
type SortKey = "rank" | "reviews" | "name";

const TESTS: Record<FilterKey, (b: BusinessListing) => boolean> = {
  all: () => true,
  phone: (b) => Boolean(b.phone),
  email: (b) => Boolean(b.email),
  website: (b) => Boolean(b.website),
  reviews: (b) => b.reviewCount > 0,
};

const LABELS: Record<FilterKey, string> = {
  all: "All",
  phone: "Has Phone",
  email: "Has Email",
  website: "Has Website",
  reviews: "Has Reviews",
};

export default function ListingBrowser({ listings }: { listings: BusinessListing[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [sort, setSort] = useState<SortKey>("rank");

  const counts = useMemo(
    () =>
      Object.fromEntries(
        (Object.keys(TESTS) as FilterKey[]).map((k) => [k, listings.filter(TESTS[k]).length])
      ) as Record<FilterKey, number>,
    [listings]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = listings.filter(
      (b) => TESTS[filter](b) && (!q || b.name.toLowerCase().includes(q))
    );
    if (sort === "reviews") out.sort((a, b) => b.reviewCount - a.reviewCount || a.rank - b.rank);
    else if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
    else out.sort((a, b) => a.rank - b.rank);
    return out;
  }, [listings, query, filter, sort]);

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden
            />
            <label htmlFor="biz-q" className="sr-only">
              Search company name
            </label>
            <input
              id="biz-q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search company name…"
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-500">
            Sort
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            >
              <option value="rank">Best Ranked (#1–#{listings.length})</option>
              <option value="reviews">Most Reviews</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </label>
        </div>

        <div role="group" aria-label="Filter listings" className="mt-3 flex gap-2 overflow-x-auto pb-0.5">
          {(Object.keys(TESTS) as FilterKey[]).map((k) => {
            const on = filter === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                disabled={counts[k] === 0}
                onClick={() => setFilter(k)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition disabled:cursor-not-allowed disabled:opacity-40 ${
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

      <p className="mt-5 text-sm text-slate-500" aria-live="polite">
        Showing <span className="font-medium text-slate-900">{visible.length}</span> of{" "}
        {listings.length} companies
      </p>

      {visible.length > 0 ? (
        <ol className="mt-4 space-y-4">
          {visible.map((b) => (
            <li key={b.id}>
              <BusinessCard biz={b} />
            </li>
          ))}
        </ol>
      ) : (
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
      )}
    </div>
  );
}
