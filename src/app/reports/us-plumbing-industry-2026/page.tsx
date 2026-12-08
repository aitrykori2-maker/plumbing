import type { Metadata } from "next";
import Link from "next/link";
import { BarChart3, Building2, Globe, Mail, Phone } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import {
  getIndexableCities,
  getListingCount,
  getNicheScrapeIndex,
  getNicheStats,
  getStates,
  getStateStats,
} from "@/lib/data";
import { fmt, formatDate } from "@/lib/format";
import { getReportFaqs } from "@/lib/hub-faqs";
import { CURRENT_YEAR, SITE } from "@/lib/site";
import { getStatePlumbingGuide } from "@/lib/state-plumbing-guides";

export const metadata: Metadata = {
  title: `${CURRENT_YEAR} US Plumbing Companies Industry Report & City Density Data`,
  description: `Original ${CURRENT_YEAR} dataset analysis of US plumbing companies across 2,168 cities: cities with the most plumbers per 100,000 residents, state hourly rate benchmarks, and digital contact transparency.`,
  alternates: { canonical: "/reports/us-plumbing-industry-2026/" },
  openGraph: {
    title: `${CURRENT_YEAR} US Plumbing Industry Data Report | ${SITE.fullName}`,
    description:
      "Which US cities have the highest density of plumbing companies per capita? Explore state hourly rates and contact transparency data.",
    url: `${SITE.url}/reports/us-plumbing-industry-2026/`,
  },
};

export default function UsPlumbingReportPage() {
  const stats = getNicheStats("plumbing");
  const idx = getNicheScrapeIndex("plumbing");
  const cities = getIndexableCities("plumbing");
  const states = getStates("plumbing");

  const entries = idx ? Object.values(idx.cities) : [];
  const totalWithPhone = entries.reduce((s, e) => s + e.withPhone, 0);
  const totalWithWeb = entries.reduce((s, e) => s + e.withWebsite, 0);
  const totalWithEmail = entries.reduce((s, e) => s + e.withEmail, 0);

  const phonePct = stats.totalListings ? ((totalWithPhone / stats.totalListings) * 100).toFixed(1) : "0";
  const webPct = stats.totalListings ? ((totalWithWeb / stats.totalListings) * 100).toFixed(1) : "0";
  const emailPct = stats.totalListings ? ((totalWithEmail / stats.totalListings) * 100).toFixed(1) : "0";

  // Top 20 US cities (pop >= 100k) by plumbing companies per 100,000 residents
  const perCapita = cities
    .filter((c) => c.population >= 100_000)
    .map((c) => {
      const count = getListingCount("plumbing", c.stateCode, c.slug);
      return {
        city: c,
        count,
        per100k: (count / c.population) * 100_000,
      };
    })
    .sort((a, b) => b.per100k - a.per100k)
    .slice(0, 20);

  // Top 15 largest US cities by absolute number of local plumbing companies
  const largestMarkets = cities
    .map((c) => ({
      city: c,
      count: getListingCount("plumbing", c.stateCode, c.slug),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);

  const stateRows = states
    .map((s) => {
      const st = getStateStats("plumbing", s.stateSlug);
      const guide = getStatePlumbingGuide(s.stateCode);
      return {
        ...s,
        companies: st.totalListings,
        hourlyRange: guide?.hourlyRange ?? "$85 – $155/hr",
        boardName: guide?.boardName ?? "Local Municipal Boards",
      };
    })
    .sort((a, b) => b.companies - a.companies);

  const reportJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${CURRENT_YEAR} US Plumbing Companies Industry Report & City Density Analysis`,
    dateModified: stats.updatedAt,
    publisher: { "@type": "Organization", name: SITE.fullName, url: SITE.url },
    url: `${SITE.url}/reports/us-plumbing-industry-2026/`,
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: `${CURRENT_YEAR} US Plumbing Data Report` },
        ]}
      />

      <article className="shell max-w-5xl py-12 sm:py-16">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-100">
          <BarChart3 className="h-3.5 w-3.5" aria-hidden /> Original Dataset Study · Updated{" "}
          {formatDate(stats.updatedAt)}
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          {CURRENT_YEAR} US Plumbing Companies Report: City Density, Rates &amp; Contact Transparency
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
          {SITE.fullName} analyzed{" "}
          <strong className="font-semibold text-slate-900">{fmt(stats.uniqueBusinesses)}</strong>{" "}
          strictly verified local plumbing companies across{" "}
          <strong className="font-semibold text-slate-900">{fmt(stats.cities)}</strong> US cities
          (excluding non-plumbing supply stores, schools, and duplicates) to measure local plumber
          availability per capita, state hourly rate ranges, and digital contact readiness.
        </p>

        {/* National Headline Stats */}
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Building2 className="h-4 w-4 text-blue-600" aria-hidden /> Verified Local Companies
            </dt>
            <dd className="mt-2 text-2xl font-bold text-slate-900">
              {fmt(stats.uniqueBusinesses)}
            </dd>
            <p className="mt-1 text-xs text-slate-500">Across {fmt(stats.cities)} US cities</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Phone className="h-4 w-4 text-emerald-600" aria-hidden /> Direct Phone Listed
            </dt>
            <dd className="mt-2 text-2xl font-bold text-slate-900">{phonePct}%</dd>
            <p className="mt-1 text-xs text-slate-500">{fmt(totalWithPhone)} companies</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Globe className="h-4 w-4 text-blue-600" aria-hidden /> Official Website Listed
            </dt>
            <dd className="mt-2 text-2xl font-bold text-slate-900">{webPct}%</dd>
            <p className="mt-1 text-xs text-slate-500">{fmt(totalWithWeb)} companies</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Mail className="h-4 w-4 text-amber-600" aria-hidden /> Public Email Published
            </dt>
            <dd className="mt-2 text-2xl font-bold text-slate-900">{emailPct}%</dd>
            <p className="mt-1 text-xs text-slate-500">{fmt(totalWithEmail)} companies</p>
          </div>
        </dl>

        {/* Table 1: Top 20 Cities Per Capita */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Top 20 US Cities With the Most Plumbing Companies Per Capita
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Among US cities with at least 100,000 residents, ranked by verified local plumbing
            companies per 100,000 residents.
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Rank</th>
                  <th className="px-4 py-3">City</th>
                  <th className="px-4 py-3 text-right">Companies</th>
                  <th className="px-4 py-3 text-right">Population</th>
                  <th className="px-4 py-3 text-right">Per 100k Residents</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {perCapita.map((row, idx) => (
                  <tr key={`${row.city.stateCode}-${row.city.slug}`} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-500">#{idx + 1}</td>
                    <td className="px-4 py-3 font-medium">
                      <Link
                        href={`/plumbing/${row.city.stateSlug}/${row.city.slug}/`}
                        className="text-blue-600 hover:underline"
                      >
                        {row.city.city}, {row.city.stateCode}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-900">
                      {fmt(row.count)}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-500">
                      {fmt(row.city.population)}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums text-emerald-700">
                      {row.per100k.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Table 2: Top 15 Largest Total Plumbing Markets */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Top 15 Largest US Cities by Total Local Plumbing Companies
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {largestMarkets.map((m, idx) => (
              <Link
                key={`${m.city.stateCode}-${m.city.slug}`}
                href={`/plumbing/${m.city.stateSlug}/${m.city.slug}/`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition hover:border-blue-200"
              >
                <span className="text-sm font-medium text-slate-900">
                  <span className="mr-2 text-xs font-semibold text-slate-400">#{idx + 1}</span>
                  {m.city.city}, {m.city.stateCode}
                </span>
                <span className="text-xs font-semibold tabular-nums text-blue-600">
                  {fmt(m.count)} pros
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Table 3: State-by-State Density & Hourly Rates */}
        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            All 50 States + DC: Plumbing Companies &amp; Typical Hourly Rates ({CURRENT_YEAR})
          </h2>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">State</th>
                  <th className="px-4 py-3 text-right">Cities</th>
                  <th className="px-4 py-3 text-right">Plumbing Companies</th>
                  <th className="px-4 py-3 text-right">Typical Hourly Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stateRows.map((s) => (
                  <tr key={s.stateSlug} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 font-medium">
                      <Link
                        href={`/plumbing/${s.stateSlug}/`}
                        className="text-blue-600 hover:underline"
                      >
                        {s.state}
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-500">
                      {fmt(s.cityCount)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-slate-900">
                      {fmt(s.companies)}
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-600">
                      {s.hourlyRange}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
          <strong className="text-slate-900">Citation &amp; Press Usage:</strong> Journalists,
          researchers, and plumbing trade publications are welcome to cite or republish figures from
          this report with attribution and a link to{" "}
          <span className="font-semibold text-slate-900">{SITE.url}/reports/us-plumbing-industry-2026/</span>.
        </section>

        <section className="mt-14 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Report methodology &amp; data FAQ
          </h2>
          <div className="mt-6">
            <FaqAccordion items={getReportFaqs(stats.cities, stats.uniqueBusinesses)} />
          </div>
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportJsonLd) }}
      />
    </>
  );
}
