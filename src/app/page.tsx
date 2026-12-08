import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Calculator,
  Droplets,
  Flame,
  MapPin,
  PhoneCall,
  SearchCheck,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import CallDispatchBanner from "@/components/CallDispatchBanner";
import CitySearch from "@/components/CitySearch";
import FaqAccordion from "@/components/FaqAccordion";
import SectionHeader from "@/components/SectionHeader";
import { CALCULATORS } from "@/lib/calculators";
import { getListingCount, getNicheStats, getStates, getTopCities } from "@/lib/data";
import { fmt, formatMonthYear } from "@/lib/format";
import { getHomepageFaqs } from "@/lib/hub-faqs";
import { CURRENT_YEAR, SITE } from "@/lib/site";

export function generateMetadata(): Metadata {
  const stats = getNicheStats("plumbing");
  const title = `Plumbing Companies in the USA (${CURRENT_YEAR}) — Compare ${fmt(stats.uniqueBusinesses)} Local Plumbers`;
  const description = `Find and compare ${fmt(stats.uniqueBusinesses)} strictly local plumbing companies across ${fmt(stats.cities)} US cities. Direct phone numbers, websites, state license lookups, and free plumbing calculators.`;
  return {
    title: { absolute: `${title} | ${SITE.fullName}` },
    description,
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      url: `${SITE.url}/`,
    },
  };
}

const CORE_PLUMBING_SERVICES = [
  {
    icon: AlertTriangle,
    name: "24/7 Emergency Plumbing",
    desc: "Burst pipes, overflowing toilets, frozen pipes, emergency water shutoffs and sudden water loss.",
    href: "/plumbing/services/water-heater-leak-assessment/",
    cost: "$150 – $550+",
  },
  {
    icon: Droplets,
    name: "Drain Cleaning & Hydro Jetting",
    desc: "Clogged kitchen sinks, showers, main sewer backups, grease blockages and drain snaking.",
    href: "/plumbing/services/kitchen-drain-grease-blockages/",
    cost: "$125 – $450",
  },
  {
    icon: Flame,
    name: "Water Heaters & Tankless",
    desc: "Gas, electric and tankless repair, leaking tanks, annual descaling and full replacements.",
    href: "/plumbing/services/tankless-water-heater-installation-and-replacement/",
    cost: "$200 – $2,800",
  },
  {
    icon: Wrench,
    name: "Sewer Line & Trenchless Repair",
    desc: "Sewer camera inspections, root removal, CIPP pipe lining, pipe bursting and cast-iron replacement.",
    href: "/plumbing/services/trenchless-sewer-repair-choices/",
    cost: "$350 – $6,500+",
  },
  {
    icon: SearchCheck,
    name: "Slab & Hidden Leak Detection",
    desc: "Non-invasive acoustic & thermal detection for slab leaks, copper pinholes and high water bills.",
    href: "/plumbing/services/slab-leak-detection-and-repair/",
    cost: "$200 – $1,800",
  },
  {
    icon: Flame,
    name: "Gas Line Repair & Installation",
    desc: "Gas leak detection, pressure testing and new hookups for stoves, dryers, grills and generators.",
    href: "/plumbing/services/gas-lines-for-household-equipment/",
    cost: "$250 – $1,500",
  },
];

export default function HomePage() {
  const topCities = getTopCities(32);
  const states = getStates();
  const stats = getNicheStats("plumbing");

  const statItems = [
    { value: fmt(stats.uniqueBusinesses), label: "Verified plumbing companies" },
    { value: fmt(stats.cities), label: "US cities covered" },
    { value: `${stats.states - 1} + DC`, label: "States with license lookups" },
    { value: "100% Local", label: "Zero out-of-city padding" },
  ];

  const featuredCalculators = [
    CALCULATORS[0],
    CALCULATORS[1],
    CALCULATORS[4],
    CALCULATORS[7],
  ];
  const homeFaqs = getHomepageFaqs(stats.cities, stats.uniqueBusinesses);

  const orgAndSiteJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.fullName,
      url: `${SITE.url}/`,
      description: SITE.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE.fullName,
      url: `${SITE.url}/`,
      email: SITE.contactEmail,
    },
  ];

  return (
    <>
      {/* Hero optimized for "Plumbing Companies" */}
      <section className="relative border-b border-slate-200">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="shell relative py-14 sm:py-22">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 sm:rounded-full sm:py-1">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
              <span>
                Updated {formatMonthYear(stats.updatedAt)} · {fmt(stats.uniqueBusinesses)} Plumbing
                Companies
                <span className="hidden sm:inline"> Across {fmt(stats.cities)} US Cities</span>
              </span>
            </span>
            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Compare Top-Rated Plumbing Companies Near You
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {SITE.fullName} helps US homeowners find strictly local plumbing companies with direct
              phone numbers, websites, state licensing lookups, and transparent cost guides — zero
              out-of-area filler.
            </p>
            <div className="mt-8">
              <CitySearch variant="hero" />
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Popular cities:{" "}
              {topCities.slice(0, 5).map((c, i) => (
                <span key={`${c.stateCode}-${c.slug}`}>
                  {i > 0 && <span className="mx-1.5 text-slate-300">·</span>}
                  <Link
                    href={`/plumbing/${c.stateSlug}/${c.slug}/`}
                    className="font-medium text-slate-700 hover:text-blue-600"
                  >
                    {c.city}
                  </Link>
                </span>
              ))}
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <CallDispatchBanner
              headline="Need a Licensed Plumbing Company Right Now?"
              subheadline="Call our 24/7 dispatch line to speak directly with an available licensed local plumber in your area."
              stickyMobileLabel="Call 24/7 Plumbing Dispatch"
            />
          </div>
        </div>
      </section>

      {/* Unified Live Stats Strip */}
      <section className="border-b border-slate-200 bg-slate-50">
        <dl className="shell grid grid-cols-2 divide-slate-200 py-8 lg:grid-cols-4 lg:divide-x">
          {statItems.map((s) => (
            <div key={s.label} className="px-4 py-3 text-center">
              <dt className="text-sm text-slate-500">{s.label}</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Top 32 Major US Metros for Plumbing Companies */}
      <section className="shell py-16 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Major US Markets"
            title="Plumbing companies in top US cities"
            subtitle="Direct links to the largest US metro directories — every company is verified to be physically located in that city."
          />
          <Link
            href="/plumbing/"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            All {fmt(stats.cities)} cities <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topCities.map((c) => {
            const count = getListingCount("plumbing", c.stateCode, c.slug);
            return (
              <Link
                key={`${c.stateCode}-${c.slug}`}
                href={`/plumbing/${c.stateSlug}/${c.slug}/`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition hover:border-blue-200"
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium text-slate-900 group-hover:text-blue-600">
                    {c.city}, {c.stateCode} Plumbers
                  </span>
                  <span className="text-xs text-slate-500">{count} local companies</span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-blue-600"
                  aria-hidden
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Core Plumbing Services */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="shell py-16 sm:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Plumbing Services"
              title="Services local plumbing companies handle"
              subtitle="Review typical 2026 prices, warning signs, and local specialists for urgent repairs."
            />
            <Link
              href="/plumbing/services/"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              All 25 repair guides <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_PLUMBING_SERVICES.map(({ icon: Icon, name, desc, href, cost }) => (
              <Link
                key={name}
                href={href}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)]"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="text-xs font-medium text-slate-500">{cost}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-blue-600">
                  {name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                  View guide &amp; pros{" "}
                  <ArrowRight
                    className="h-4 w-4 transition group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Free Plumbing Calculators + Data Report */}
      <section className="shell py-16 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Free Plumbing Tools"
            title="Calculators for plumbing companies & homeowners"
            subtitle="Set profitable hourly and flat-rate prices, verify drain slope, size tankless heaters, and estimate repair costs."
          />
          <Link
            href="/calculators/"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            <Calculator className="h-4 w-4" aria-hidden /> All 8 calculators{" "}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCalculators.map((c) => (
            <Link
              key={c.slug}
              href={`/calculators/${c.slug}/`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)]"
            >
              <span
                className={`w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  c.audience === "business"
                    ? "bg-blue-50 text-blue-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {c.badge}
              </span>
              <h3 className="mt-3 font-semibold text-slate-900 group-hover:text-blue-600">
                {c.shortTitle}
              </h3>
              <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
                {c.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                Open tool <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>

        {/* Data PR Report Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-600 text-white">
              <BarChart3 className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h3 className="font-semibold text-slate-900">
                {CURRENT_YEAR} US Plumbing Industry Data Report
              </h3>
              <p className="mt-0.5 text-sm text-slate-600">
                Explore which US cities have the most plumbing companies per capita, state hourly
                rate benchmarks, and contact transparency across {fmt(stats.uniqueBusinesses)}{" "}
                businesses.
              </p>
            </div>
          </div>
          <Link
            href="/reports/us-plumbing-industry-2026/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 ring-1 ring-slate-200 hover:bg-blue-50"
          >
            Read Report <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Browse Plumbing Companies by State */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="shell py-16 sm:py-20">
          <SectionHeader
            eyebrow="Nationwide Directory"
            title="Browse plumbing companies by state (all 50 states + DC)"
            subtitle="Every state page includes official state plumbing license lookup links and local permit guidance."
          />
          <ul className="mt-10 columns-1 gap-x-8 sm:columns-2 md:columns-3 lg:columns-4">
            {states.map((s) => (
              <li key={s.stateSlug} className="break-inside-avoid">
                <Link
                  href={`/plumbing/${s.stateSlug}/`}
                  className="group -mx-2 flex items-baseline justify-between gap-2 rounded-md px-2 py-1.5 hover:bg-white"
                >
                  <span className="min-w-0 truncate text-sm font-medium text-slate-700 group-hover:text-blue-600">
                    {s.state} Plumbing Companies
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-slate-400">
                    {s.cityCount} {s.cityCount === 1 ? "city" : "cities"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we organize & verify */}
      <section className="border-t border-slate-200 bg-white">
        <div className="shell py-16 sm:py-20">
          <SectionHeader
            eyebrow="Data Transparency"
            title={`How ${SITE.fullName} ranks local plumbing companies`}
            subtitle="Strict city-level matching, category filtering, and duplicate removal — no filler listings."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: MapPin,
                title: "Strict city-only matching",
                body: "Every plumbing company must have a verified address inside that exact city and state — never padded with out-of-area contractors.",
              },
              {
                icon: ShieldCheck,
                title: "Category & duplicate filtering",
                body: "We filter out non-plumbing businesses (supply stores, schools, unrelated trades) and merge duplicate phone numbers and addresses.",
              },
              {
                icon: PhoneCall,
                title: "Contact & quality signals",
                body: "Companies are ordered by listing confidence, direct phone/email/website availability, operating hours, and published reviews where available.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6">
                <Icon className="h-5 w-5 text-blue-600" aria-hidden />
                <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold">
            <Link
              href="/methodology/"
              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700"
            >
              <BadgeCheck className="h-4 w-4" aria-hidden /> Read our ranking methodology
            </Link>
            <Link href="/about/" className="text-slate-600 hover:text-slate-900">
              About {SITE.fullName} →
            </Link>
          </div>
        </div>
      </section>

      {/* Homepage Unique National FAQ */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="shell max-w-3xl py-16">
          <SectionHeader
            eyebrow="Homeowner FAQ"
            title="Questions about hiring US plumbing companies"
            subtitle="Straight answers on pricing, state license checks, emergency dispatch, and how we verify local companies."
          />
          <div className="mt-8">
            <FaqAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgAndSiteJsonLd) }}
      />
    </>
  );
}
