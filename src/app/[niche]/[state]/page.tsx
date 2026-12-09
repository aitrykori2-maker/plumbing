import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, FileCheck2, ShieldCheck, ThermometerSnowflake } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import StateCityBrowser from "@/components/StateCityBrowser";
import {
  getActiveNiches,
  getCitiesByState,
  getListingCount,
  getNeighboringStates,
  getNiche,
  getState,
  getStates,
  getStateStats,
} from "@/lib/data";
import { fmt } from "@/lib/format";
import { CURRENT_YEAR, MIN_INDEXABLE_LISTINGS, SITE } from "@/lib/site";
import { getStatePageFaqs } from "@/lib/state-faqs";
import { getStatePlumbingGuide } from "@/lib/state-plumbing-guides";

type Params = Promise<{ niche: string; state: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  const niches = getActiveNiches();
  const states = getStates();
  return niches.flatMap((n) => states.map((s) => ({ niche: n.slug, state: s.stateSlug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { niche: nicheSlug, state: stateSlug } = await params;
  const niche = getNiche(nicheSlug);
  const state = getState(stateSlug);
  if (!niche || !niche.active || !state) return {};

  const stats = getStateStats(niche.slug, stateSlug);
  const title = `${state.state} Plumbing Companies & License Lookup (${stats.cityCount} ${
    stats.cityCount === 1 ? "City" : "Cities"
  }, ${CURRENT_YEAR})`;
  const description = `Compare ${fmt(stats.totalListings)} verified local plumbing companies across ${stats.cityCount} ${state.state} ${
    stats.cityCount === 1 ? "city" : "cities"
  }. Includes official ${state.state} plumbing license lookup and typical hourly rates.`;
  const canonical = `/${niche.slug}/${state.stateSlug}/`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: `${SITE.url}${canonical}` },
  };
}

export default async function StatePage({ params }: { params: Params }) {
  const { niche: nicheSlug, state: stateSlug } = await params;
  const niche = getNiche(nicheSlug);
  const state = getState(stateSlug);
  if (!niche || !niche.active || !state) notFound();

  const activeCities = getCitiesByState(stateSlug)
    .map((c) => ({
      ...c,
      listingCount: getListingCount(niche.slug, c.stateCode, c.slug),
    }))
    .filter((c) => c.listingCount >= MIN_INDEXABLE_LISTINGS);

  const stats = getStateStats(niche.slug, stateSlug);
  const stateGuide = getStatePlumbingGuide(state.stateCode);
  const top = [...activeCities]
    .sort((a, b) => b.listingCount - a.listingCount || b.population - a.population)
    .slice(0, 8);

  const neighboringStates = getNeighboringStates(state.stateCode);
  const stateFaqs = getStatePageFaqs({
    stateName: state.state,
    stateCode: state.stateCode,
    cityCount: stats.cityCount,
    totalListings: stats.totalListings,
    topCityNames: top.slice(0, 4).map((c) => c.city),
  });

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Plumbing Directory", href: `/${niche.slug}/` },
          { label: state.state },
        ]}
      />

      <section className="border-b border-slate-200">
        <div className="shell py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            {state.state} Plumbing Directory
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Plumbing Companies in {state.state}
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            Compare {fmt(stats.totalListings)} strictly local plumbing companies across{" "}
            {fmt(stats.cityCount)} {stats.cityCount === 1 ? "city" : "cities"} in {state.state}.
            {stateGuide ? ` Typical ${state.state} plumber rates run ${stateGuide.hourlyRange}.` : ""}
          </p>
          <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: stats.cityCount === 1 ? "City covered" : "Cities covered", value: fmt(stats.cityCount) },
              { label: "Plumbing companies", value: fmt(stats.totalListings) },
              {
                label: "Typical hourly rate",
                value: stateGuide ? stateGuide.hourlyRange.replace("/hr", "") : "$85 – $155",
              },
            ].map((s, idx) => (
              <div
                key={s.label}
                className={`rounded-xl border border-slate-200 bg-slate-50 p-4 ${
                  idx === 2 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <dt className="text-xs text-slate-500">{s.label}</dt>
                <dd className="mt-1 text-xl font-semibold text-slate-900 sm:text-2xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Official State Plumbing License Lookup & Climate Guide */}
      {stateGuide && (
        <section className="border-b border-slate-200 bg-slate-50/70">
          <div className="shell py-10">
            <h2 className="text-xl font-semibold text-slate-900">
              {state.state} Plumbing License Lookup, Permits &amp; Local Risks
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 text-blue-600">
                  <ShieldCheck className="h-4.5 w-4.5" aria-hidden />
                  <h3 className="text-sm font-semibold text-slate-900">Licensing Board</h3>
                </div>
                <p className="mt-2 text-sm text-slate-600">{stateGuide.licenseRule}</p>
                <a
                  href={stateGuide.lookupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  Verify license at {stateGuide.boardName}{" "}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 text-emerald-600">
                  <FileCheck2 className="h-4.5 w-4.5" aria-hidden />
                  <h3 className="text-sm font-semibold text-slate-900">Permit Requirements</h3>
                </div>
                <p className="mt-2 text-sm text-slate-600">{stateGuide.permitNote}</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2 text-amber-600">
                  <ThermometerSnowflake className="h-4.5 w-4.5" aria-hidden />
                  <h3 className="text-sm font-semibold text-slate-900">
                    Common {state.state} Plumbing Risks
                  </h3>
                </div>
                <p className="mt-2 text-sm text-slate-600">{stateGuide.climateRisk}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {top.length > 0 && (
        <section className="shell pt-12">
          <h2 className="text-lg font-semibold text-slate-900">
            Top cities for plumbing companies in {state.state}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {top.map((c) => (
              <Link
                key={c.slug}
                href={`/${niche.slug}/${state.stateSlug}/${c.slug}/`}
                className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200"
              >
                <p className="font-semibold text-slate-900 group-hover:text-blue-600">
                  Plumbing Companies in {c.city}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {c.listingCount} local companies{c.county ? ` · ${c.county} Co.` : ""}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="shell py-12">
        <h2 className="mb-6 text-lg font-semibold text-slate-900">
          All {state.state} cities ({activeCities.length})
        </h2>
        <StateCityBrowser
          cities={activeCities.map((c) => ({
            city: c.city,
            slug: c.slug,
            county: c.county,
            count: c.listingCount,
          }))}
          stateName={state.state}
          stateSlug={state.stateSlug}
          nicheSlug={niche.slug}
          nichePlural="companies"
        />
      </section>

      {stateFaqs.length > 0 && (
        <section className="border-t border-slate-200 bg-white">
          <div className="shell max-w-3xl py-14">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              {state.state} Plumbing Licensing, Code &amp; Hiring FAQ
            </h2>
            <div className="mt-7">
              <FaqAccordion items={stateFaqs} />
            </div>
          </div>
        </section>
      )}

      {neighboringStates.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50">
          <div className="shell py-12">
            <h2 className="text-lg font-semibold text-slate-900">
              Plumbing companies in neighboring states
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {neighboringStates.map((ns) => {
                const nsStats = getStateStats(niche.slug, ns.stateSlug);
                return (
                  <Link
                    key={ns.stateSlug}
                    href={`/${niche.slug}/${ns.stateSlug}/`}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition hover:border-blue-200"
                  >
                    <span>
                      <span className="block font-medium text-slate-900 group-hover:text-blue-600">
                        {ns.state} Plumbing Companies
                      </span>
                      <span className="text-xs text-slate-500">
                        {fmt(nsStats.totalListings)} companies · {nsStats.cityCount}{" "}
                        {nsStats.cityCount === 1 ? "city" : "cities"}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-blue-600"
                      aria-hidden
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
