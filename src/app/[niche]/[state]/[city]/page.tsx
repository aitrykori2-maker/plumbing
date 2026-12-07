import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Award, CalendarDays, Mail, Phone, ShieldCheck, Wrench } from "lucide-react";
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
import { MIN_INDEXABLE_LISTINGS, NICHE_SCHEMA_TYPE, SITE } from "@/lib/site";

type Params = Promise<{ niche: string; state: string; city: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  const niches = getActiveNiches();
  return niches.flatMap((n) =>
    getIndexableCities(n.slug).map((c) => ({ niche: n.slug, state: c.stateSlug, city: c.slug }))
  );
}

function extractZipCodes(addresses: (string | null)[]): string[] {
  const zips = new Set<string>();
  for (const addr of addresses) {
    if (!addr) continue;
    const match = addr.match(/\b(\d{5})(?:-\d{4})?\b/);
    if (match) zips.add(match[1]);
  }
  return Array.from(zips).sort().slice(0, 12);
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
  const title = `${count > 0 ? `${count} ` : ""}Best ${niche.pluralName} in ${place} (2026)`;
  const description =
    count > 0
      ? `Compare ${count} strictly local ${niche.pluralName.toLowerCase()} based in ${city.city}, ${city.state} — ranked best to least with verified phone numbers, emails and websites.`
      : `Find local ${niche.pluralName.toLowerCase()} in ${city.city}, ${city.state} and nearby ${city.state} cities.`;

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

  const withPhone = listings.filter((b) => b.phone).length;
  const withEmail = listings.filter((b) => b.email).length;
  const withWebsite = listings.filter((b) => b.website).length;
  const topCompany = listings[0] ?? null;
  const zipCodes = extractZipCodes(listings.map((b) => b.address));

  const plural = niche.pluralName.toLowerCase();
  const singular = niche.singularName.toLowerCase();
  const place = `${city.city}, ${city.stateCode}`;

  const nearby = getNearbyCities(city, 8, niche.slug);
  const hasMoneyPages = isTopMoneyCity(city.stateSlug, city.slug, niche.slug);

  const phonePct = listings.length ? Math.round((withPhone / listings.length) * 100) : 0;
  const webPct = listings.length ? Math.round((withWebsite / listings.length) * 100) : 0;

  const faqs = [
    {
      q: `How were these ${city.city} ${plural} ranked?`,
      a: `Only ${plural} verified to be located in ${place} are included — we never pad lists with out-of-city companies. Companies are ordered #1 to #${Math.max(1, listings.length)} by published review volume and ratings first, then listing confidence, public contact completeness (phone, email, website, address), and proximity to central ${city.city}.`,
    },
    ...(topCompany
      ? [
          {
            q: `Which ${singular} is ranked #1 in ${place}?`,
            a: `${topCompany.name} is currently ranked #1 among ${listings.length} local ${plural} in ${place}${
              topCompany.reviewCount > 0 && topCompany.rating
                ? ` with a ${topCompany.rating.toFixed(1)} rating across ${topCompany.reviewCount.toLocaleString("en-US")} published reviews`
                : " based on listing verification and public contact completeness"
            }.`,
          },
        ]
      : []),
    {
      q: `How many ${plural} are based in ${city.city}?`,
      a: `We currently verify ${listings.length} ${plural} located directly in ${place}${
        zipCodes.length > 0 ? ` covering ZIP codes including ${zipCodes.slice(0, 5).join(", ")}` : ""
      }.`,
    },
    {
      q: `What should I check before hiring a ${singular} in ${city.state}?`,
      a: `Confirm the company holds any license required in ${city.state}, carries liability insurance, provides a written estimate, and explains warranties on parts and labor before work begins.`,
    },
    {
      q: `How do I contact a ${singular} in ${place}?`,
      a: `${phonePct}% of listed ${city.city} ${plural} publish a direct phone number and ${webPct}% list an official website. Tap Call to dial directly from your phone, or use Email and Website buttons where available.`,
    },
  ];

  const schemaType = NICHE_SCHEMA_TYPE[niche.slug] ?? "LocalBusiness";
  const pageUrl = `${SITE.url}/${niche.slug}/${city.stateSlug}/${city.slug}/`;
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Best ${niche.pluralName} in ${place}`,
    url: pageUrl,
    numberOfItems: listings.length,
    itemListElement: listings.map((b) => {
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
          { label: niche.name, href: `/${niche.slug}/` },
          { label: city.state, href: `/${niche.slug}/${city.stateSlug}/` },
          { label: city.city },
        ]}
      />

      <header className="border-b border-slate-200">
        <div className="shell py-10 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            {niche.name}
            {city.county ? ` · ${city.county} County` : ""}, {city.state}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {listings.length > 0 ? `${listings.length} ` : ""}Best {niche.pluralName} in {place}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
            {listings.length > 0 ? (
              <>
                Compare {listings.length} strictly local {plural} based in {place} — ranked best to
                least with zero out-of-area filler.{" "}
                {topCompany ? `Currently #1: ${topCompany.name}. ` : ""}
                {phonePct}% include direct phone numbers and {webPct}% list official websites.
              </>
            ) : (
              <>
                We haven&rsquo;t verified any {plural} located directly inside {place} yet. Explore
                verified {plural} in nearby {city.state} cities below.
              </>
            )}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm">
            <Pill icon={<Award className="h-4 w-4 text-amber-600" />}>
              {listings.length} local {plural}
            </Pill>
            <Pill icon={<Phone className="h-4 w-4 text-emerald-600" />}>{withPhone} with phone</Pill>
            <Pill icon={<Mail className="h-4 w-4 text-emerald-600" />}>{withEmail} with email</Pill>
            <Pill icon={<CalendarDays className="h-4 w-4 text-slate-400" />}>
              Updated {formatDate(scrapedAt)}
            </Pill>
          </ul>

          <CallDispatchBanner
            headline={`Need a Licensed Plumber in ${place} Today?`}
            subheadline={`Skip the voicemail tag — call our 24/7 dispatch line to speak with an available local plumber serving ${city.city} right now, or compare ${listings.length} ranked companies below.`}
            stickyMobileLabel={`Call ${city.city} 24/7 Plumber`}
          />
        </div>
      </header>

      <div className="shell grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          {listings.length > 0 ? (
            <ListingBrowser listings={listings} />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
              <p className="font-medium text-slate-900">
                No {plural} are currently verified with an address inside {place}.
              </p>
              <p className="mt-2 text-sm text-slate-500">
                We never pad city pages with out-of-city companies. Check nearby {city.state} cities
                with verified local {plural}.
              </p>
            </div>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <ShieldCheck className="h-5 w-5 text-emerald-600" aria-hidden />
            <h2 className="mt-3 font-semibold text-slate-900">
              How we ranked {city.city} {plural}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Only businesses verified inside {place} are included — never padded from other cities.
            </p>
            <ol className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <span className="font-medium text-slate-900">1.</span> Published reviews &amp;
                ratings
              </li>
              <li>
                <span className="font-medium text-slate-900">2.</span> Listing confidence across
                sources
              </li>
              <li>
                <span className="font-medium text-slate-900">3.</span> Contact completeness
              </li>
              <li>
                <span className="font-medium text-slate-900">4.</span> Proximity within {city.city}
              </li>
            </ol>
            <Link
              href="/methodology/"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Full methodology <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          {zipCodes.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">{city.city} ZIP codes covered</h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {zipCodes.map((z) => (
                  <span
                    key={z}
                    className="rounded-md bg-slate-50 px-2 py-1 text-xs font-medium tabular-nums text-slate-600 ring-1 ring-slate-200"
                  >
                    {z}
                  </span>
                ))}
              </div>
            </div>
          )}

          {nearby.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">
                {niche.pluralName} in nearby {city.state} cities
              </h2>
              <ul className="mt-3 divide-y divide-slate-100">
                {nearby.map(({ city: c, distanceKm }) => (
                  <li key={c.slug}>
                    <Link
                      href={`/${niche.slug}/${c.stateSlug}/${c.slug}/`}
                      className="group flex items-center justify-between py-2.5 text-sm"
                    >
                      <span className="font-medium text-slate-700 group-hover:text-blue-600">
                        Plumbers in {c.city}
                        <span className="ml-1.5 text-xs font-normal text-slate-400">
                          {kmToMiles(distanceKm)} mi
                        </span>
                      </span>
                      <span className="text-xs tabular-nums text-slate-400">
                        {getListingCount(niche.slug, c.stateCode, c.slug)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${niche.slug}/${city.stateSlug}/`}
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                All {city.state} {plural} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          )}
        </aside>
      </div>

      {/* Layer 1: Plumbing Services Covered + Nano-Niche Links */}
      <section className="border-t border-slate-200 bg-white">
        <div className="shell py-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Local Services
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900">
                Plumbing services available in {place}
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
                      {ms.name} in {city.city}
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
            <span className="font-semibold text-slate-700">Popular guides:</span>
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
            Hiring a {singular} in {place}: FAQ
          </h2>
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {listings.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
        />
      )}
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
