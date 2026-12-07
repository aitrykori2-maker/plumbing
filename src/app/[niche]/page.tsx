import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CitySearch from "@/components/CitySearch";
import SectionHeader from "@/components/SectionHeader";
import {
  getActiveNiches,
  getListingCount,
  getNiche,
  getNiches,
  getNicheStats,
  getStates,
  getTopCities,
} from "@/lib/data";
import { fmt } from "@/lib/format";
import { SITE } from "@/lib/site";

type Params = Promise<{ niche: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return getActiveNiches().map((n) => ({ niche: n.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { niche: slug } = await params;
  const niche = getNiche(slug);
  if (!niche || !niche.active) return {};
  const stats = getNicheStats(niche.slug);
  const title = `Best ${niche.pluralName} Across ${fmt(stats.citiesWithListings)} US Cities (2026)`;
  const description = `${niche.description} Browse ${fmt(stats.uniqueBusinesses)} strictly local ${niche.pluralName.toLowerCase()} across ${fmt(stats.citiesWithListings)} US cities and all 50 states.`;
  return {
    title,
    description,
    alternates: { canonical: `/${niche.slug}/` },
    openGraph: { title, description, url: `${SITE.url}/${niche.slug}/` },
  };
}

export default async function NichePage({ params }: { params: Params }) {
  const { niche: slug } = await params;
  const niche = getNiche(slug);
  if (!niche || !niche.active) notFound();

  const niches = getNiches();
  const topCities = getTopCities(20, niche.slug);
  const states = getStates();
  const stats = getNicheStats(niche.slug);

  const byLetter = Object.entries(
    states.reduce<Record<string, typeof states>>((acc, s) => {
      const k = s.state[0].toUpperCase();
      (acc[k] ??= []).push(s);
      return acc;
    }, {})
  );

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: niche.name }]} />

      <section className="border-b border-slate-200">
        <div className="shell py-14 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            {niche.name} Directory
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Best {niche.pluralName} Across {fmt(stats.citiesWithListings)} US Cities
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            {niche.description} Find your city to compare {fmt(stats.uniqueBusinesses)} strictly
            local, top-ranked {niche.pluralName.toLowerCase()}.
          </p>
          <div className="mt-8 max-w-xl">
            <CitySearch
              niches={niches}
              defaultNiche={niche.slug}
              variant="compact"
              placeholder={`Find ${niche.pluralName.toLowerCase()} in your city…`}
            />
          </div>
        </div>
      </section>

      <section className="shell py-16">
        <SectionHeader
          eyebrow="Major metros"
          title={`Top 20 cities for ${niche.pluralName.toLowerCase()}`}
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topCities.map((c) => {
            const count = getListingCount(niche.slug, c.stateCode, c.slug);
            return (
              <Link
                key={`${c.stateCode}-${c.slug}`}
                href={`/${niche.slug}/${c.stateSlug}/${c.slug}/`}
                className="group rounded-xl border border-slate-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">#{c.rank}</span>
                  <ArrowRight
                    className="h-4 w-4 text-slate-300 transition group-hover:text-blue-600"
                    aria-hidden
                  />
                </div>
                <p className="mt-2 font-semibold text-slate-900 group-hover:text-blue-600">
                  {c.city}, {c.stateCode}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {count} local {niche.pluralName.toLowerCase()}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50">
        <div className="shell py-16">
          <SectionHeader eyebrow="A–Z" title="Browse by state" />
          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {byLetter.map(([letter, list]) => (
              <div key={letter}>
                <h3 className="border-b border-slate-200 pb-2 text-sm font-semibold text-slate-900">
                  {letter}
                </h3>
                <ul className="mt-2">
                  {list.map((s) => (
                    <li key={s.stateSlug}>
                      <Link
                        href={`/${niche.slug}/${s.stateSlug}/`}
                        className="group -mx-2 flex justify-between rounded-md px-2 py-1.5 hover:bg-white"
                      >
                        <span className="text-sm font-medium text-slate-700 group-hover:text-blue-600">
                          {s.state} {niche.pluralName}
                        </span>
                        <span className="text-xs tabular-nums text-slate-400">{s.cityCount}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
