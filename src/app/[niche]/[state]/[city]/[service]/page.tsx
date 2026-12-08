import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  CalendarDays,
  CheckCircle2,
  DollarSign,
  Phone,
  Wrench,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallDispatchBanner from "@/components/CallDispatchBanner";
import FaqAccordion from "@/components/FaqAccordion";
import ListingBrowser from "@/components/ListingBrowser";
import {
  getCity,
  getCityListings,
  getNiche,
  getTopMoneyCities,
} from "@/lib/data";
import { formatDate } from "@/lib/format";
import {
  CITY_MONEY_SERVICES,
  getCityMoneyService,
  getSymptomGuide,
  rankBusinessesForService,
} from "@/lib/plumbing-services";
import { CURRENT_YEAR, NICHE_SCHEMA_TYPE, SITE } from "@/lib/site";

type Params = Promise<{ niche: string; state: string; city: string; service: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  const topCities = getTopMoneyCities(300, "plumbing");
  return topCities.flatMap((c) =>
    CITY_MONEY_SERVICES.map((s) => ({
      niche: "plumbing",
      state: c.stateSlug,
      city: c.slug,
      service: s.slug,
    }))
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { niche: nicheSlug, state: stateSlug, city: citySlug, service: serviceSlug } = await params;
  const niche = getNiche(nicheSlug);
  const city = getCity(stateSlug, citySlug);
  const service = getCityMoneyService(serviceSlug);
  if (!niche || !niche.active || !city || !service) return {};

  const place = `${city.city}, ${city.stateCode}`;
  const canonical = `/${niche.slug}/${city.stateSlug}/${city.slug}/${service.slug}/`;
  const title = `Best ${service.pluralName} in ${place} (${CURRENT_YEAR}) — ${service.serviceLabel}`;
  const description = `Compare verified local ${service.pluralName.toLowerCase()} based in ${city.city}, ${city.state}. ${service.heroSummary} Typical cost: ${service.costRange}.`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: `${SITE.url}${canonical}` },
  };
}

export default async function CityServiceMoneyPage({ params }: { params: Params }) {
  const { niche: nicheSlug, state: stateSlug, city: citySlug, service: serviceSlug } = await params;
  const niche = getNiche(nicheSlug);
  const city = getCity(stateSlug, citySlug);
  const service = getCityMoneyService(serviceSlug);
  if (!niche || !niche.active || !city || !service) notFound();

  const file = getCityListings(niche.slug, city.stateCode, city.slug);
  if (!file || file.businesses.length === 0) notFound();

  const { businesses: ranked, specialistCount } = rankBusinessesForService(
    file.businesses,
    service
  );
  // Keep top 40 most relevant local pros on sub-service pages for crisp speed & focus
  const listings = ranked.slice(0, 40);
  const withPhone = listings.filter((b) => b.phone).length;
  const place = `${city.city}, ${city.stateCode}`;

  const otherServices = CITY_MONEY_SERVICES.filter((s) => s.slug !== service.slug);
  const relatedGuides = service.relatedSymptomSlugs
    .map((slug) => getSymptomGuide(slug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const faqs = [
    {
      q: `How much does ${service.name.toLowerCase()} cost in ${place}?`,
      a: `Most homeowners in ${city.city} pay roughly ${service.costRange} for ${service.serviceLabel.toLowerCase()}, depending on severity, parts needed, and whether after-hours emergency dispatch is required.`,
    },
    {
      q: `Are these ${service.pluralName.toLowerCase()} actually located in ${city.city}?`,
      a: `Yes. Every company on this page is verified to be based directly inside ${place} — we never pad city pages with out-of-area contractors.${
        specialistCount > 0
          ? ` ${specialistCount} local companies in ${city.city} specifically highlight ${service.name.toLowerCase()} in their business profile and are boosted to the top.`
          : ""
      }`,
    },
    {
      q: `Can I get same-day ${service.name.toLowerCase()} in ${city.city}, ${city.stateCode}?`,
      a: `Yes — call our 24/7 dispatch line at the top of this page to connect with an available licensed local pro in ${city.city}, or call any of the top-ranked local companies directly below.`,
    },
  ];

  const schemaType = NICHE_SCHEMA_TYPE[niche.slug] ?? "Plumber";
  const pageUrl = `${SITE.url}/${niche.slug}/${city.stateSlug}/${city.slug}/${service.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Best ${service.pluralName} in ${place}`,
    url: pageUrl,
    numberOfItems: listings.length,
    itemListElement: listings.slice(0, 20).map((b) => ({
      "@type": "ListItem",
      position: b.rank,
      item: {
        "@type": schemaType,
        name: b.name,
        ...(b.phone ? { telephone: b.phone } : {}),
        ...(b.website ? { url: b.website } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: city.city,
          addressRegion: city.stateCode,
          addressCountry: "US",
        },
      },
    })),
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: niche.name, href: `/${niche.slug}/` },
          { label: city.state, href: `/${niche.slug}/${city.stateSlug}/` },
          { label: city.city, href: `/${niche.slug}/${city.stateSlug}/${city.slug}/` },
          { label: service.name },
        ]}
      />

      <header className="border-b border-slate-200">
        <div className="shell py-10 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            {service.serviceLabel} · {place}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Best {service.pluralName} in {place}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
            {service.heroSummary} Compare {listings.length} strictly local pros based in {place}.
          </p>

          <ul className="mt-5 flex flex-wrap gap-2 text-sm">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700">
              <Award className="h-4 w-4 text-amber-600" aria-hidden />
              {listings.length} local pros
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700">
              <DollarSign className="h-4 w-4 text-emerald-600" aria-hidden />
              Typical: {service.costRange}
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700">
              <Phone className="h-4 w-4 text-emerald-600" aria-hidden />
              {withPhone} with phone
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700">
              <CalendarDays className="h-4 w-4 text-slate-400" aria-hidden />
              Updated {formatDate(file.scrapedAt)}
            </li>
          </ul>

          <CallDispatchBanner
            headline={`Need ${service.name} in ${place} Today?`}
            subheadline={`Call our 24/7 local dispatch line to speak with an available licensed ${service.name.toLowerCase()} specialist serving ${city.city} right now.`}
            serviceSlug={service.slug}
            urgencyBadge={service.urgency}
            stickyMobileLabel={`Call ${city.city} ${service.name}`}
          />
        </div>
      </header>

      <div className="shell grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <ListingBrowser listings={listings} cityName={place} />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {/* Specific sub-services covered */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-center gap-2">
              <Wrench className="h-4.5 w-4.5 text-blue-600" aria-hidden />
              <h2 className="font-semibold text-slate-900">
                {service.name} services in {city.city}
              </h2>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {service.keywords.map((kw) => (
                <li key={kw} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden
                  />
                  <span>{kw}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Other services in this city */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">Other plumbing services in {city.city}</h2>
            <ul className="mt-3 divide-y divide-slate-100 text-sm">
              {otherServices.map((os) => (
                <li key={os.slug}>
                  <Link
                    href={`/${niche.slug}/${city.stateSlug}/${city.slug}/${os.slug}/`}
                    className="group flex items-center justify-between py-2.5"
                  >
                    <span className="font-medium text-slate-700 group-hover:text-blue-600">
                      {os.name} in {city.city}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-slate-300 group-hover:text-blue-600"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`/${niche.slug}/${city.stateSlug}/${city.slug}/`}
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              All {file.totalBusinesses} {city.city} plumbers{" "}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          {/* Related national symptom guides */}
          {relatedGuides.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">Troubleshooting &amp; cost guides</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {relatedGuides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/plumbing/services/${g.slug}/`}
                      className="font-medium text-slate-700 hover:text-blue-600"
                    >
                      {g.h1} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <section className="border-t border-slate-200 bg-slate-50 pb-20 md:pb-0">
        <div className="shell max-w-3xl py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            {service.name} in {place}: FAQ
          </h2>
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
