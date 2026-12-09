"use client";

import { useState } from "react";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import type { BusinessListing } from "@/types/directory";
import { telHref } from "@/lib/format";

export default function CityMapView({
  listings,
  cityName,
}: {
  listings: BusinessListing[];
  cityName: string;
}) {
  const geoListings = listings.filter((b) => b.lat != null && b.lon != null);
  const [selected, setSelected] = useState<BusinessListing | null>(geoListings[0] ?? null);

  if (geoListings.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-500">
        No coordinate data available for these listings.
      </div>
    );
  }

  let minLat = Infinity,
    maxLat = -Infinity,
    minLon = Infinity,
    maxLon = -Infinity;
  for (const b of geoListings) {
    minLat = Math.min(minLat, b.lat!);
    maxLat = Math.max(maxLat, b.lat!);
    minLon = Math.min(minLon, b.lon!);
    maxLon = Math.max(maxLon, b.lon!);
  }
  const latPad = Math.max(0.015, (maxLat - minLat) * 0.12);
  const lonPad = Math.max(0.015, (maxLon - minLon) * 0.12);
  minLat -= latPad;
  maxLat += latPad;
  minLon -= lonPad;
  maxLon += lonPad;

  const project = (lat: number, lon: number) => ({
    x: ((lon - minLon) / Math.max(0.001, maxLon - minLon)) * 100,
    y: (1 - (lat - minLat) / Math.max(0.001, maxLat - minLat)) * 100,
  });

  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${minLon.toFixed(
    4
  )}%2C${minLat.toFixed(4)}%2C${maxLon.toFixed(4)}%2C${maxLat.toFixed(4)}&layer=mapnik${
    selected?.lat != null && selected?.lon != null
      ? `&marker=${selected.lat}%2C${selected.lon}`
      : ""
  }`;

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Interactive pin canvas + OSM live map */}
        <div className="relative flex min-w-0 flex-col">
          <div className="relative h-80 w-full bg-slate-100 sm:h-96">
            <iframe
              title={`Map of plumbing companies in ${cityName}`}
              src={osmEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
          {/* Quick interactive pin radar bar */}
          <div className="border-t border-slate-200 bg-slate-50 p-3">
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-slate-500">
              <span>
                Showing {geoListings.length} mapped plumbing companies in {cityName}
              </span>
              {selected && (
                <span className="max-w-full truncate font-semibold text-blue-700">
                  Pin #{selected.rank}: {selected.name}
                </span>
              )}
            </div>
            <div className="relative mt-2 h-24 w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
              {geoListings.slice(0, 80).map((b) => {
                const { x, y } = project(b.lat!, b.lon!);
                const isSel = selected?.id === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelected(b)}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    title={`#${b.rank} ${b.name}`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition ${
                      isSel
                        ? "z-20 h-4 w-4 bg-blue-600 ring-4 ring-blue-200"
                        : "z-10 h-2.5 w-2.5 bg-slate-500/80 hover:scale-150 hover:bg-blue-600"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected plumber card + scrollable list */}
        <div className="flex max-h-[500px] flex-col border-t border-slate-200 lg:border-l lg:border-t-0">
          {selected && (
            <div className="border-b border-slate-200 bg-blue-50/40 p-4">
              <span className="text-xs font-semibold text-blue-700">Rank #{selected.rank}</span>
              <h3 className="mt-0.5 font-semibold text-slate-900">{selected.name}</h3>
              {selected.address && (
                <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-600">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
                  {selected.address}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                {selected.phone && (
                  <a
                    href={telHref(selected.phone)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden /> {selected.phone}
                  </a>
                )}
                {selected.website && (
                  <a
                    href={selected.website}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Website <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                )}
              </div>
            </div>
          )}

          <ul className="flex-1 divide-y divide-slate-100 overflow-y-auto">
            {geoListings.slice(0, 60).map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  onClick={() => setSelected(b)}
                  className={`flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-xs transition hover:bg-slate-50 ${
                    selected?.id === b.id ? "bg-blue-50/60 font-semibold text-blue-800" : "text-slate-700"
                  }`}
                >
                  <span className="truncate">
                    #{b.rank} {b.name}
                  </span>
                  {b.phone && <span className="shrink-0 text-[11px] text-slate-400">Phone</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
