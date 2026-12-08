"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export interface StateCityItem {
  city: string;
  slug: string;
  county: string;
  count: number;
}

interface Props {
  cities: StateCityItem[];
  stateName: string;
  stateSlug: string;
  nicheSlug: string;
  nichePlural: string;
}

export default function StateCityBrowser({
  cities,
  stateName,
  stateSlug,
  nicheSlug,
  nichePlural,
}: Props) {
  const [q, setQ] = useState("");

  const groups = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = [...cities]
      .sort((a, b) => a.city.localeCompare(b.city))
      .filter(
        (c) =>
          !term ||
          c.city.toLowerCase().includes(term) ||
          c.county.toLowerCase().includes(term)
      );
    const map = new Map<string, StateCityItem[]>();
    for (const c of list) {
      const letter = c.city[0].toUpperCase();
      map.set(letter, [...(map.get(letter) ?? []), c]);
    }
    return Array.from(map.entries());
  }, [cities, q]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden
          />
          <label htmlFor="city-filter" className="sr-only">
            Filter {stateName} cities
          </label>
          <input
            id="city-filter"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Filter ${stateName} cities…`}
            className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 md:text-sm"
          />
        </div>
        {!q && (
          <nav aria-label="Jump to letter" className="flex flex-wrap gap-1">
            {groups.map(([letter]) => (
              <a
                key={letter}
                href={`#letter-${letter}`}
                className="grid h-7 w-7 place-items-center rounded-md text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-blue-600"
              >
                {letter}
              </a>
            ))}
          </nav>
        )}
      </div>

      {groups.length === 0 ? (
        <p className="mt-8 text-sm text-slate-500">
          No {stateName} cities match &ldquo;{q}&rdquo;.
        </p>
      ) : (
        <div className="mt-8 columns-1 gap-8 sm:columns-2 lg:columns-3">
          {groups.map(([letter, items]) => (
            <section key={letter} id={`letter-${letter}`} className="mb-8 break-inside-avoid">
              <h3 className="mb-2 border-b border-slate-200 pb-2 text-sm font-semibold text-slate-900">
                {letter}
              </h3>
              <ul>
                {items.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/${nicheSlug}/${stateSlug}/${c.slug}/`}
                      className="group -mx-2 flex items-baseline justify-between gap-3 rounded-md px-2 py-1.5 hover:bg-slate-50"
                    >
                      <span className="min-w-0 truncate">
                        <span className="text-sm font-medium text-slate-800 group-hover:text-blue-600">
                          {c.city}
                        </span>
                        {c.county && (
                          <span className="ml-1.5 text-xs text-slate-400">{c.county} Co.</span>
                        )}
                      </span>
                      <span className="shrink-0 text-xs tabular-nums text-slate-500">
                        {c.count} {nichePlural.toLowerCase()}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
