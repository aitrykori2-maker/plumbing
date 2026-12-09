import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallDispatchBanner from "@/components/CallDispatchBanner";
import FaqAccordion from "@/components/FaqAccordion";
import CalculatorEmbedBox from "@/components/calculators/CalculatorEmbedBox";
import DrainSlopeCalc from "@/components/calculators/DrainSlopeCalc";
import FlatRateCalc from "@/components/calculators/FlatRateCalc";
import HourlyRateCalc from "@/components/calculators/HourlyRateCalc";
import PlumbingCostCalc from "@/components/calculators/PlumbingCostCalc";
import ProfitMarginCalc from "@/components/calculators/ProfitMarginCalc";
import RepipeCostCalc from "@/components/calculators/RepipeCostCalc";
import TanklessSizingCalc from "@/components/calculators/TanklessSizingCalc";
import WaterLeakCostCalc from "@/components/calculators/WaterLeakCostCalc";
import { CALCULATORS, getCalculator } from "@/lib/calculators";
import { getTopMoneyCities } from "@/lib/data";
import { SYMPTOM_GUIDES } from "@/lib/plumbing-services";
import { SITE } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return CALCULATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) return {};
  const canonical = `/calculators/${calc.slug}/`;
  return {
    title: calc.title,
    description: calc.description,
    alternates: { canonical },
    openGraph: {
      title: calc.title,
      description: calc.description,
      url: `${SITE.url}${canonical}`,
    },
  };
}

function renderCalculator(slug: string) {
  switch (slug) {
    case "plumber-hourly-rate":
      return <HourlyRateCalc />;
    case "flat-rate-pricing":
      return <FlatRateCalc />;
    case "profit-margin-markup":
      return <ProfitMarginCalc />;
    case "drain-pipe-slope":
      return <DrainSlopeCalc />;
    case "tankless-water-heater-sizing":
      return <TanklessSizingCalc />;
    case "water-leak-cost":
      return <WaterLeakCostCalc />;
    case "repipe-cost-estimator":
      return <RepipeCostCalc />;
    case "plumbing-cost-estimator":
      return <PlumbingCostCalc />;
    default:
      return null;
  }
}

export default async function CalculatorPage({ params }: { params: Params }) {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) notFound();

  const others = CALCULATORS.filter((c) => c.slug !== calc.slug);
  const serviceSlug = calc.moneyServiceSlug ?? "emergency-plumber";
  const relatedGuides = SYMPTOM_GUIDES.filter((g) => g.moneyServiceSlug === serviceSlug).slice(
    0,
    3
  );
  const topCities = getTopMoneyCities(8, "plumbing");

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: calc.h1,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: calc.description,
    url: `${SITE.url}/calculators/${calc.slug}/`,
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Calculators", href: "/calculators/" },
          { label: calc.shortTitle },
        ]}
      />

      <header className="border-b border-slate-200">
        <div className="shell py-10 sm:py-12">
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
              calc.audience === "business"
                ? "bg-blue-50 text-blue-700 ring-blue-100"
                : "bg-emerald-50 text-emerald-700 ring-emerald-100"
            }`}
          >
            {calc.badge}
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {calc.h1}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {calc.description}
          </p>
        </div>
      </header>

      <section className="shell py-8 sm:py-12">
        {renderCalculator(calc.slug)}

        {calc.audience === "homeowner" && (
          <div className="mt-8">
            <CallDispatchBanner
              headline="Ready for an Exact Local Quote?"
              subheadline="Speak with a licensed local plumber 24/7 to confirm sizing, inspect your system, and get an upfront written estimate."
              serviceSlug={calc.moneyServiceSlug}
            />
          </div>
        )}

        <CalculatorEmbedBox slug={calc.slug} title={calc.h1} />
      </section>

      {/* Internal Linking Bridge: Calculator -> Related Repair Guides -> Top City Money Pages */}
      <section className="border-t border-slate-200 bg-white">
        <div className="shell grid grid-cols-1 gap-8 py-12 lg:grid-cols-2">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-slate-900">Related plumbing repair guides</h2>
            <ul className="mt-4 space-y-2.5">
              {relatedGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/plumbing/services/${g.slug}/`}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-800 hover:border-blue-200 hover:bg-white hover:text-blue-600"
                  >
                    <span>{g.h1}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-blue-600" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Compare local plumbing companies in major cities
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {topCities.map((c) => (
                <Link
                  key={`${c.stateCode}-${c.slug}`}
                  href={`/plumbing/${c.stateSlug}/${c.slug}/${serviceSlug}/`}
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:border-blue-200 hover:text-blue-600"
                >
                  {c.city}, {c.stateCode} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="shell max-w-3xl py-14">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Frequently asked questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={calc.faqs} />
          </div>
        </div>
      </section>

      {/* Other Calculators */}
      <section className="border-t border-slate-200 bg-white pb-20 md:pb-0">
        <div className="shell py-14">
          <h2 className="text-lg font-semibold text-slate-900">More free plumbing calculators</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/calculators/${o.slug}/`}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition hover:border-blue-200"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-slate-900 group-hover:text-blue-600">
                    {o.shortTitle}
                  </span>
                  <span className="text-xs text-slate-500">{o.badge}</span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-blue-600"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
    </>
  );
}
