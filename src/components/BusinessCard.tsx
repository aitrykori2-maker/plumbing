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
      className={`rounded-2xl border bg-white p-5 transition hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)] sm:p-6 ${
        compared
          ? "border-blue-500 ring-1 ring-blue-200"
          : biz.rank === 1
            ? "border-amber-200"
            : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div className="flex gap-3.5 sm:gap-5">
        <RankBadge rank={biz.rank} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold leading-snug text-slate-900 sm:text-lg">
                {biz.name}
              </h3>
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
                {compared ? "Comparing" : "Compare"}
              </button>
            )}
          </div>

          <div className="mt-2">
            <Rating
              rating={biz.rating}
              reviewCount={biz.reviewCount}
              phone={biz.phone}
              website={biz.website}
              openingHours={biz.openingHours}
            />
          </div>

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
                  <dd>{biz.openingHours === "24/7" ? "Open 24/7" : biz.openingHours}</dd>
                </div>
              )}
            </dl>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {biz.phone && (
              <div className="inline-flex overflow-hidden rounded-lg">
                <a
                  href={telHref(biz.phone)}
                  className="inline-flex items-center gap-2 bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Phone className="h-4 w-4" aria-hidden /> {biz.phone}
                </a>
                <button
                  type="button"
                  onClick={copyPhone}
                  title="Copy phone number"
                  aria-label="Copy phone number"
                  className="grid w-9 place-items-center border-l border-blue-500 bg-blue-600 text-blue-100 transition hover:bg-blue-700 hover:text-white"
                >
                  {copiedPhone ? (
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden />
                  )}
                </button>
              </div>
            )}

            {biz.email && (
              <a
                href={`mailto:${biz.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <Mail className="h-4 w-4 text-slate-500" aria-hidden /> Email
              </a>
            )}

            {biz.website && (
              <a
                href={biz.website}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <Globe className="h-4 w-4 text-slate-500" aria-hidden />
                <span className="max-w-[160px] truncate">{displayHost(biz.website)}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
              </a>
            )}

            {mapsQuery && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <Navigation className="h-3.5 w-3.5 text-slate-400" aria-hidden /> Directions
              </a>
            )}

            {!hasContact && (
              <p className="text-sm text-slate-500">No public contact details listed.</p>
            )}
          </div>

          <div className="mt-3 flex justify-end">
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
      </div>
    </article>
  );
}
