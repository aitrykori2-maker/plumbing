import { Clock, ExternalLink, Globe, Mail, MapPin, Phone } from "lucide-react";
import type { BusinessListing } from "@/types/directory";
import { displayHost, formatCategory, telHref } from "@/lib/format";
import RankBadge from "./RankBadge";
import Rating from "./Rating";

export default function BusinessCard({ biz }: { biz: BusinessListing }) {
  const category = formatCategory(biz.categories[0]);
  const hasContact = Boolean(biz.phone || biz.email || biz.website);

  return (
    <article
      className={`rounded-2xl border bg-white p-5 transition hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)] sm:p-6 ${
        biz.rank === 1 ? "border-amber-200" : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div className="flex gap-4 sm:gap-5">
        <RankBadge rank={biz.rank} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold leading-snug text-slate-900">{biz.name}</h3>
            {category && (
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                {category}
              </span>
            )}
            {biz.rank === 1 && (
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                Top Pick
              </span>
            )}
          </div>

          <div className="mt-2">
            <Rating rating={biz.rating} reviewCount={biz.reviewCount} />
          </div>

          {(biz.address || biz.openingHours) && (
            <dl className="mt-3 space-y-1.5 text-sm text-slate-600">
              {biz.address && (
                <div className="flex gap-2">
                  <dt className="sr-only">Address</dt>
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                  <dd>{biz.address}</dd>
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

          <div className="mt-4 flex flex-wrap gap-2">
            {biz.phone && (
              <a
                href={telHref(biz.phone)}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Phone className="h-4 w-4" aria-hidden /> {biz.phone}
              </a>
            )}
            {biz.email && (
              <a
                href={`mailto:${biz.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <Mail className="h-4 w-4 text-slate-500" aria-hidden /> Email
              </a>
            )}
            {biz.website && (
              <a
                href={biz.website}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <Globe className="h-4 w-4 text-slate-500" aria-hidden />
                <span className="max-w-[180px] truncate">{displayHost(biz.website)}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden />
              </a>
            )}
            {!hasContact && (
              <p className="text-sm text-slate-500">No public contact details listed.</p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
