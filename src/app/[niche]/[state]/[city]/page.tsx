import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  CalendarDays,
  ExternalLink,
  Mail,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallDispatchBanner from "@/components/CallDispatchBanner";
import FaqAccordion from "@/components/FaqAccordion";
import ListingBrowser from "@/components/ListingBrowser";
import {
  getActiveNiches,
  getCity,
  getCityListings,
  getIndexableCities,
  getListingCount,
  getNearbyCities,
  getNiche,
  isTopMoneyCity,
} from "@/lib/data";
import { formatDate, kmToMiles } from "@/lib/format";
import {
  CITY_MONEY_SERVICES,
  PLUMBING_PILLARS,
  SYMPTOM_GUIDES,
} from "@/lib/plumbing-services";
import { CURRENT_YEAR, MIN_INDEXABLE_LISTINGS, NICHE_SCHEMA_TYPE, SITE } from "@/lib/site";
import { getStatePlumbingGuide } from "@/lib/state-plumbing-guides";

type Params = Promise<{ niche: string; state: string; city: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  const niches = getActiveNiches();
  return niches.flatMap((n) =>
    getIndexableCities(n.slug).map((c) => ({ niche: n.slug, state: c.stateSlug, city: c.slug }))
  );
}

function analyzeZipCodes(addresses: (string | null)[]): { zips: string[]; topZip: string | null } {
  const counts = new Map<string, number>();
  for (const addr of addresses) {
    if (!addr) continue;
    const match = addr.match(/\b(\d{5})(?:-\d{4})?\b/);
    if (match) counts.set(match[1], (counts.get(match[1]) ?? 0) + 1);
  }
  const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  return {
    topZip: sorted[0]?.[0] ?? null,
    zips: sorted.map(([z]) => z).slice(0, 12),
  };
}

function parseStreetAndZip(address: string | null): { street?: string; postalCode?: string } {
  if (!address) return {};
  const parts = address.split(",").map((s) => s.trim());
  const zipMatch = address.match(/\b(\d{5}(?:-\d{4})?)\b/);
  return {
    street: parts[0] || undefined,
    postalCode: zipMatch ? zipMatch[1] : undefined,
  };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { niche: nicheSlug, state: stateSlug, city: citySlug } = await params;
  const niche = getNiche(nicheSlug);
  const city = getCity(stateSlug, citySlug);
  if (!niche || !niche.active || !city) return {};

  const count = getListingCount(niche.slug, city.stateCode, city.slug);
  const place = `${city.city}, ${city.stateCode}`;
  const isIndexable = count >= MIN_INDEXABLE_LISTINGS;
  const canonical = `/${niche.slug}/${city.stateSlug}/${city.slug}/`;
  const title = `${count} Best Plumbing Companies in ${place} (${CURRENT_YEAR})`;
  const description = `Compare ${count} strictly local plumbing companies based in ${city.city}, ${city.state}. Direct phone numbers, websites, map view, and ${city.state} license verification.`;

  return {
    title,
    description,
    alternates: { canonical },
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title, description, url: `${SITE.url}${canonical}` },
  };
}

export default async function CityPage({ params }: { params: Params }) {
  const { niche: nicheSlug, state: stateSlug, city: citySlug } = await params;
  const niche = getNiche(nicheSlug);
  const city = getCity(stateSlug, citySlug);
  if (!niche || !niche.active || !city) notFound();

  const file = getCityListings(niche.slug, city.stateCode, city.slug);
  const listings = file?.businesses ?? [];
  const scrapedAt = file?.scrapedAt ?? new Date().toISOString();
  const stateGuide = getStatePlumbingGuide(city.stateCode);

  const withPhone = listings.filter((b) => b.phone).length;
  const withEmail = listings.filter((b) => b.email).length;
  const withWebsite = listings.filter((b) => b.website).length;
  const emergencyCount = listings.filter(
    (b) =>
      (b.openingHours && /24\/7|24\s*hours/i.test(b.openingHours)) ||
      /\b(24|emergency|all[- ]?hours)\b/i.test(b.name)
  ).length;
  const { zips: zipCodes, topZip } = analyzeZipCodes(listings.map((b) => b.address));

  const place = `${city.city}, ${city.stateCode}`;
  const nearby = getNearbyCities(city, 8, niche.slug);
  const hasMoneyPages = isTopMoneyCity(city.stateSlug, city.slug, niche.slug);

  const phonePct = listings.length ? Math.round((withPhone / listings.length) * 100) : 0;
  const webPct = listings.length ? Math.round((withWebsite / listings.length) * 100) : 0;

  const faqs = [
    {
      q: `How many plumbing companies are located in ${place}?`,
      a: `${SITE.fullName} currently lists ${listings.length} strictly local plumbing companies with verified addresses inside ${place}${
        topZip ? ` (highest concentration in ZIP ${topZip})` : ""
      }. ${phonePct}% include direct phone numbers and ${webPct}% publish an official company website.`,
    },
    ...(stateGuide
      ? [
          {
            q: `Do plumbers need a license and permit in ${place}?`,
            a: `${stateGuide.licenseRule} ${stateGuide.permitNote} You can verify any contractor's status directly via the ${stateGuide.boardName}.`,
          },
          {
            q: `How much do plumbing companies charge per hour in ${city.city}, ${city.stateCode}?`,
            a: `Typical licensed plumber rates in ${city.state} range from ${stateGuide.hourlyRange}, with standard emergency call-outs running $150–$550+ depending on the repair and time of day.`,
          },
        ]
      : []),
    {
      q: `How are ${city.city} plumbing companies ordered on this page?`,
      a: `Only verified plumbing businesses located inside ${place} are included (we exclude non-plumbing trades and merge duplicate phones/addresses). Listings are ordered by public data confidence, direct contact completeness (phone, email, website, street address, hours), published reviews when available, and proximity.`,
    },
    {
      q: `Are 24/7 emergency plumbers available in ${city.city}?`,
      a: `${
        emergencyCount > 0
          ? `${emergencyCount} listed ${city.city} companies specifically highlight 24/7 or emergency service, and you`
          : "You"
      } can also use the 24/7 dispatch line at the top of this page to connect directly with an available licensed local plumber.`,
    },
  ];

  const schemaType = NICHE_SCHEMA_TYPE[niche.slug] ?? "Plumber";
  const pageUrl = `${SITE.url}/${niche.slug}/${city.stateSlug}/${city.slug}/`;
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Best Plumbing Companies in ${place}`,
    url: pageUrl,
    numberOfItems: listings.length,
    itemListElement: listings.slice(0, 50).map((b) => {
      const { street, postalCode } = parseStreetAndZip(b.address);
      return {
        "@type": "ListItem",
        position: b.rank,
        item: {
          "@type": schemaType,
          name: b.name,
          ...(b.phone ? { telephone: b.phone } : {}),
          ...(b.email ? { email: b.email } : {}),
          ...(b.website ? { url: b.website } : {}),
          address: {
            "@type": "PostalAddress",
            ...(street ? { streetAddress: street } : {}),
            addressLocality: city.city,
            addressRegion: city.stateCode,
            ...(postalCode ? { postalCode } : {}),
            addressCountry: "US",
          },
          ...(b.lat != null && b.lon != null
            ? { geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lon } }
            : {}),
          ...(b.reviewCount > 0 && b.rating
            ? {
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: b.rating,
                  reviewCount: b.reviewCount,
                },
              }
            : {}),
        },
      };
    }),
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Plumbing Directory", href: `/${niche.slug}/` },
          { label: city.state, href: `/${niche.slug}/${city.stateSlug}/` },
          { label: city.city },
        ]}
      />

      <header className="border-b border-slate-200">
        <div className="shell py-10 sm:py-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Plumbing Companies
            {city.county ? ` · ${city.county} County` : ""}, {city.state}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {listings.length} Best Plumbing Companies in {place}
          </h1>

          {/* Quotable AI-Search & Homeowner Direct Summary */}
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {city.city} has <strong className="font-semibold text-slate-900">{listings.length}</strong>{" "}
            strictly local plumbing companies listed on {SITE.fullName} ({phonePct}% with direct
            phone numbers, {webPct}% with websites
            {topZip ? `, highest density in ZIP ${topZip}` : ""}).
            {stateGuide
              ? ` Typical ${city.state} plumber rates run ${stateGuide.hourlyRange}, with emergency call-outs averaging $150–$550+.`
              : ""}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2 text-sm">
            <Pill icon={<Award className="h-4 w-4 text-amber-600" />}>
              {listings.length} local companies
            </Pill>
            <Pill icon={<Phone className="h-4 w-4 text-emerald-600" />}>{withPhone} with phone</Pill>
            <Pill icon={<Mail className="h-4 w-4 text-emerald-600" />}>{withEmail} with email</Pill>
            <Pill icon={<CalendarDays className="h-4 w-4 text-slate-400" />}>
              Updated {formatDate(scrapedAt)}
            </Pill>
          </ul>

          <CallDispatchBanner
            headline={`Need an Emergency Plumber in ${place} Today?`}
            subheadline={`Call our 24/7 dispatch line to speak with an available licensed plumber serving ${city.city} right now, or compare ${listings.length} local companies below.`}
            stickyMobileLabel={`Call ${city.city} 24/7 Plumber`}
          />
        </div>
      </header>

      <div className="shell grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <ListingBrowser listings={listings} cityName={place} />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {/* Local State Licensing & Climate Card */}
          {stateGuide && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <ShieldCheck className="h-5 w-5 text-blue-600" aria-hidden />
              <h2 className="mt-3 font-semibold text-slate-900">
                Verify a {city.state} Plumber License
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {stateGuide.licenseRule}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                <strong className="text-slate-700">Local risk:</strong> {stateGuide.climateRisk}
              </p>
              <a
                href={stateGuide.lookupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                {stateGuide.boardName} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>
          )}

          {/* Clean Comma-Separated ZIP Codes Covered */}
          {zipCodes.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">{city.city} ZIP codes covered</h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {zipCodes.map((z, idx) => (
                  <li
                    key={z}
                    className="rounded-md bg-slate-50 px-2.5 py-1 text-xs font-medium tabular-nums text-slate-600 ring-1 ring-slate-200"
                  >
                    {z}
                    {idx < zipCodes.length - 1 && <span className="sr-only">, </span>}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Nearby Indexable Cities with Explicit Separators */}
          {nearby.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">
                Plumbers in nearby {city.state} cities
              </h2>
              <ul className="mt-3 divide-y divide-slate-100">
                {nearby.map(({ city: c, distanceKm }) => (
                  <li key={c.slug}>
                    <Link
                      href={`/${niche.slug}/${c.stateSlug}/${c.slug}/`}
                      className="group flex items-center justify-between gap-2 py-2.5 text-sm"
                    >
                      <span className="min-w-0 truncate font-medium text-slate-700 group-hover:text-blue-600">
                        Plumbers in {c.city}, {c.stateCode}
                      </span>
                      <span className="shrink-0 text-xs tabular-nums text-slate-400">
                        {kmToMiles(distanceKm)} mi ·{" "}
                        {getListingCount(niche.slug, c.stateCode, c.slug)} pros
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${niche.slug}/${city.stateSlug}/`}
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                All {city.state} plumbing companies <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          )}
        </aside>
      </div>

      {/* Specialized Service Pages & Core Services in City */}
      <section className="border-t border-slate-200 bg-white">
        <div className="shell py-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Specialized Services
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
                Emergency &amp; specialized plumbing services in {place}
              </h2>
            </div>
            <Link
              href="/plumbing/services/"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              All 25 repair guides <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          {hasMoneyPages && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CITY_MONEY_SERVICES.map((ms) => (
                <Link
                  key={ms.slug}
                  href={`/${niche.slug}/${city.stateSlug}/${city.slug}/${ms.slug}/`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 transition hover:border-blue-200 hover:bg-white"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-slate-900 group-hover:text-blue-600">
                      {ms.name} in {city.city}, {city.stateCode}
                    </span>
                    <span className="text-xs text-slate-500">
                      {ms.serviceLabel} · {ms.costRange}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-blue-600"
                    aria-hidden
                  />
                </Link>
              ))}
            </div>
          )}

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PLUMBING_PILLARS.slice(0, 8).map((p) => (
              <div key={p.slug} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-blue-600" aria-hidden />
                  <h3 className="text-sm font-semibold text-slate-900">{p.name}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {p.items.slice(0, 4).join(" · ")}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">Popular troubleshooting guides:</span>
            {SYMPTOM_GUIDES.slice(0, 6).map((g) => (
              <Link
                key={g.slug}
                href={`/plumbing/services/${g.slug}/`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-medium text-slate-700 hover:border-blue-200 hover:text-blue-600"
              >
                {g.h1}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 pb-20 md:pb-0">
        <div className="shell max-w-3xl py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Hiring a plumbing company in {place}: FAQ
          </h2>
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />
    </>
  );
}

function Pill({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700">
      {icon}
      {children}
    </li>
  );
}
