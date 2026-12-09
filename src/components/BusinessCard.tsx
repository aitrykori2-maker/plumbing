"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Flag,
  Globe,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Scale,
} from "lucide-react";
import type { BusinessListing } from "@/types/directory";
import { displayHost, formatCategory, telHref } from "@/lib/format";
import RankBadge from "./RankBadge";
import Rating from "./Rating";

export default function BusinessCard({
  biz,
  compared,
  compareDisabled,
  onToggleCompare,
}: {
  biz: BusinessListing;
  compared?: boolean;
  compareDisabled?: boolean;
  onToggleCompare?: (biz: BusinessListing) => void;
}) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const category = formatCategory(biz.categories[0]);
  const hasContact = Boolean(biz.phone || biz.email || biz.website);

  const mapsQuery = biz.address
    ? encodeURIComponent(`${biz.name}, ${biz.address}`)
    : biz.lat != null && biz.lon != null
      ? `${biz.lat},${biz.lon}`
      : null;

  const copyPhone = async () => {
    if (!biz.phone) return;
    try {
      await navigator.clipboard.writeText(biz.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <article
      className={`w-full overflow-hidden rounded-2xl border bg-white p-4 transition hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)] sm:p-6 ${
        compared
          ? "border-blue-500 ring-1 ring-blue-200"
          : biz.rank === 1
            ? "border-amber-200"
            : "border-slate-200 hover:border-slate-300"
      }`}
    >
      {/* Top row: Rank badge + Company Name + Compare button */}
      <div className="flex items-start gap-3 sm:gap-5">
        <RankBadge rank={biz.rank} />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="min-w-0 break-words text-base font-semibold leading-snug text-slate-900 sm:text-lg">
              {biz.name}
            </h3>

            {onToggleCompare && (
              <button
                type="button"
                disabled={!compared && compareDisabled}
                onClick={() => onToggleCompare(biz)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium ring-1 transition disabled:opacity-40 ${
                  compared
                    ? "bg-blue-600 text-white ring-blue-600"
                    : "bg-white text-slate-600 ring-slate-200 hover:bg-slate-50"
                }`}
              >
                <Scale className="h-3.5 w-3.5" aria-hidden />
                <span>{compared ? "Comparing" : "Compare"}</span>
              </button>
            )}
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {category && (
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                {category}
              </span>
            )}
            {biz.rank === 1 && (
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                Top Ranked
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Full-width details on mobile, neatly aligned with title column on sm+ */}
      <div className="mt-3 sm:pl-[76px]">
        <Rating
          rating={biz.rating}
          reviewCount={biz.reviewCount}
          phone={biz.phone}
          website={biz.website}
          openingHours={biz.openingHours}
        />

        {(biz.address || biz.openingHours) && (
          <dl className="mt-3 space-y-1.5 text-sm text-slate-600">
            {biz.address && (
              <div className="flex gap-2">
                <dt className="sr-only">Address</dt>
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                <dd className="min-w-0 break-words">{biz.address}</dd>
              </div>
            )}
            {biz.openingHours && (
              <div className="flex gap-2">
                <dt className="sr-only">Hours</dt>
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                <dd className="min-w-0 break-words">
                  {biz.openingHours === "24/7" ? "Open 24/7" : biz.openingHours}
                </dd>
              </div>
            )}
          </dl>
        )}

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          {biz.phone && (
            <div className="flex w-full overflow-hidden rounded-lg sm:inline-flex sm:w-auto">
              <a
                href={telHref(biz.phone)}
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:flex-initial"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden /> {biz.phone}
              </a>
              <button
                type="button"
                onClick={copyPhone}
                title="Copy phone number"
                aria-label="Copy phone number"
                className="grid w-11 shrink-0 place-items-center border-l border-blue-500 bg-blue-600 text-blue-100 transition hover:bg-blue-700 hover:text-white sm:w-9"
              >
                {copiedPhone ? (
                  <Check className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden />
                ) : (
                  <Copy className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden />
                )}
              </button>
            </div>
          )}

          {(biz.email || biz.website || mapsQuery) && (
            <div className="flex flex-wrap items-center gap-2">
              {biz.email && (
                <a
                  href={`mailto:${biz.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:flex-initial sm:px-3.5 sm:py-2.5"
                >
                  <Mail className="h-4 w-4 shrink-0 text-slate-500" aria-hidden /> Email
                </a>
              )}

              {biz.website && (
                <a
                  href={biz.website}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex min-w-0 max-w-full flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:flex-initial sm:px-3.5 sm:py-2.5"
                >
                  <Globe className="h-4 w-4 shrink-0 text-slate-500" aria-hidden />
                  <span className="truncate sm:max-w-[180px]">{displayHost(biz.website)}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
                </a>
              )}

              {mapsQuery && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 sm:flex-initial sm:px-3.5 sm:py-2.5"
                >
                  <Navigation className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden /> Directions
                </a>
              )}
            </div>
          )}

          {!hasContact && (
            <p className="text-sm text-slate-500">No public contact details listed.</p>
          )}
        </div>

        <div className="mt-3 flex justify-end border-t border-slate-100 pt-2.5 sm:border-0 sm:pt-0">
          <Link
            href={`/contact/?issue=${encodeURIComponent(biz.name)}&city=${encodeURIComponent(
              `${biz.citySlug}, ${biz.stateCode}`
            )}`}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-slate-600"
          >
            <Flag className="h-3 w-3" aria-hidden /> Report incorrect info
          </Link>
        </div>
      </div>
    </article>
  );
}
