import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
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
import { SITE } from "@/lib/site";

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
  const title = `Best ${niche.pluralName} in ${state.state} (${stats.cityCount} Cities, 2026)`;
  const description = `Compare ${fmt(stats.totalListings)} strictly local ${niche.pluralName.toLowerCase()} across ${stats.cityCount} cities in ${state.state}. Verified phone numbers, emails and websites ranked best to least.`;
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

  // Only list cities that actually have strictly verified local plumbers (zero empty pages)
  const activeCities = getCitiesByState(stateSlug)
    .map((c) => ({
      ...c,
      listingCount: getListingCount(niche.slug, c.stateCode, c.slug),
    }))
    .filter((c) => c.listingCount > 0);

  const stats = getStateStats(niche.slug, stateSlug);
  const top = [...activeCities]
    .sort((a, b) => b.listingCount - a.listingCount || b.population - a.population)
    .slice(0, 8);

  const neighboringStates = getNeighboringStates(state.stateCode);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: niche.name, href: `/${niche.slug}/` },
          { label: state.state },
        ]}
      />

      <section className="border-b border-slate-200">
        <div className="shell py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            {state.state} · {niche.name}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Best {niche.pluralName} in {state.state}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Browse {fmt(stats.totalListings)} strictly local {niche.pluralName.toLowerCase()} based
            across {fmt(stats.cityCount)} cities in {state.state}. Every city page only lists
            companies verified to operate in that city.
          </p>
          <dl className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
            {[
              { label: "Cities with pros", value: fmt(stats.cityCount) },
              { label: "Local companies", value: fmt(stats.totalListings) },
              {
                label: "Avg. per city",
                value: stats.cityCount ? Math.round(stats.totalListings / stats.cityCount) : 0,
              },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <dt className="text-xs text-slate-500">{s.label}</dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-900">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {top.length > 0 && (
        <section className="shell pt-12">
          <h2 className="text-lg font-semibold text-slate-900">
            Top cities for {niche.pluralName.toLowerCase()} in {state.state}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {top.map((c) => (
              <Link
                key={c.slug}
                href={`/${niche.slug}/${state.stateSlug}/${c.slug}/`}
                className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200"
              >
                <p className="font-semibold text-slate-900 group-hover:text-blue-600">
                  Plumbers in {c.city}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {c.listingCount} local {niche.pluralName.toLowerCase()}
                  {c.county ? ` · ${c.county} Co.` : ""}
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
          nichePlural={niche.pluralName}
        />
      </section>

      {neighboringStates.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50">
          <div className="shell py-12">
            <h2 className="text-lg font-semibold text-slate-900">
              {niche.pluralName} in neighboring states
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
                        {ns.state} {niche.pluralName}
                      </span>
                      <span className="text-xs text-slate-500">
                        {fmt(nsStats.totalListings)} companies · {nsStats.cityCount} cities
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
