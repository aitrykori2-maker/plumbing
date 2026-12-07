import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Calculator,
  Droplets,
  Flame,
  MapPin,
  PhoneCall,
  SearchCheck,
  Star,
  Wrench,
} from "lucide-react";
import CallDispatchBanner from "@/components/CallDispatchBanner";
import CitySearch from "@/components/CitySearch";
import SectionHeader from "@/components/SectionHeader";
import { CALCULATORS } from "@/lib/calculators";
import { getListingCount, getNicheStats, getStates, getTopCities } from "@/lib/data";
import { fmt, fmtPlus, formatMonthYear } from "@/lib/format";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE.name} — Best Local Plumbers in 2,200+ US Cities (2026)`,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE.name} — Best Local Plumbers in 2,200+ US Cities`,
    description: SITE.description,
    url: `${SITE.url}/`,
  },
};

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
  const topCities = getTopCities(16);
  const states = getStates();
  const stats = getNicheStats("plumbing");

  const statItems = [
    { value: fmt(stats.citiesWithListings), label: "Verified US cities" },
    { value: fmtPlus(stats.uniqueBusinesses), label: "Strictly local plumbers" },
    { value: `${stats.states - 1} + DC`, label: "States covered" },
    { value: "100% Local", label: "Zero cross-city padding" },
  ];

  const featuredCalculators = [
    CALCULATORS[0], // Plumber Hourly Rate
    CALCULATORS[1], // Flat-Rate Pricing
    CALCULATORS[4], // Tankless Sizing
    CALCULATORS[7], // Repair Cost Estimator
  ];

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE.name} ${SITE.suffix}`,
    url: `${SITE.url}/`,
    description: SITE.description,
  };

  return (
    <>
      {/* Plumbing-Exclusive Hero */}
      <section className="relative border-b border-slate-200">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="shell relative py-16 sm:py-24">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Updated{" "}
              {formatMonthYear(stats.updatedAt)} · {fmt(stats.citiesWithListings)} Verified US
              Cities
            </span>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl">
              Find the best local plumbers in your US city
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Compare {fmt(stats.uniqueBusinesses)} strictly local plumbing companies with verified
              phone numbers, emails and websites — sorted best to least with zero out-of-area
              filler.
            </p>
            <div className="mt-8">
              <CitySearch variant="hero" />
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Popular:{" "}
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
              headline="Have a Plumbing Emergency Right Now?"
              subheadline="Call our 24/7 nationwide plumbing dispatch line to connect directly with an available licensed local plumber in your area."
              stickyMobileLabel="Call 24/7 Plumbing Dispatch"
            />
          </div>
        </div>
      </section>

      {/* Stats strip */}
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

      {/* Core Plumbing Services */}
      <section className="shell py-16 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Plumbing Services"
            title="Common plumbing emergencies & repairs"
            subtitle="Explore typical costs, warning signs, and local specialists for every major plumbing issue."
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
      </section>

      {/* Free Plumbing Calculators */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="shell py-16 sm:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Free Interactive Tools"
              title="Plumbing calculators for pros & homeowners"
              subtitle="Calculate profitable plumbing rates, flat-rate quotes, tankless sizing, drain slope, and repair costs."
            />
            <Link
              href="/calculators/"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <Calculator className="h-4 w-4" aria-hidden /> View all 8 calculators{" "}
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
        </div>
      </section>

      {/* Popular cities */}
      <section className="shell py-16 sm:py-20">
        <SectionHeader eyebrow="Major Metros" title="Top plumbers in major US cities" />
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
                    Plumbers in {c.city}, {c.stateCode}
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

      {/* States */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="shell py-16 sm:py-20">
          <SectionHeader eyebrow="Nationwide Directory" title="Browse plumbers in all 50 states + DC" />
          <ul className="mt-10 columns-2 gap-x-8 sm:columns-3 lg:columns-4">
            {states.map((s) => (
              <li key={s.stateSlug} className="break-inside-avoid">
                <Link
                  href={`/plumbing/${s.stateSlug}/`}
                  className="group -mx-2 flex items-baseline justify-between rounded-md px-2 py-1.5 hover:bg-white"
                >
                  <span className="text-sm font-medium text-slate-700 group-hover:text-blue-600">
                    {s.state} Plumbers
                  </span>
                  <span className="text-xs tabular-nums text-slate-400">
                    {s.cityCount} {s.cityCount === 1 ? "city" : "cities"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How ranking works */}
      <section className="border-t border-slate-200 bg-white pb-20 md:pb-0">
        <div className="shell py-16 sm:py-20">
          <SectionHeader
            eyebrow="Transparency"
            title="How we rank local plumbers"
            subtitle="Every city list only includes verified plumbing companies based in that city, ordered from best to least."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Star,
                title: "Reviews & ratings",
                body: "Companies with more published reviews and higher ratings rank first. Review volume is our strongest signal.",
              },
              {
                icon: PhoneCall,
                title: "Contact completeness",
                body: "Verified phone numbers, emails, websites, addresses and hours make a listing more useful — and rank higher.",
              },
              {
                icon: MapPin,
                title: "Strict city verification",
                body: "We only list plumbing companies verified to operate in your exact city — never padded with out-of-area businesses.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6">
                <Icon className="h-5 w-5 text-blue-600" aria-hidden />
                <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </div>
          <Link
            href="/methodology/"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            <BadgeCheck className="h-4 w-4" aria-hidden /> Read the full methodology
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
    </>
  );
}
