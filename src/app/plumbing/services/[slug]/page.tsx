import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  HelpCircle,
  ShieldAlert,
} from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallDispatchBanner from "@/components/CallDispatchBanner";
import CitySearch from "@/components/CitySearch";
import FaqAccordion from "@/components/FaqAccordion";
import { getNiches, getTopMoneyCities } from "@/lib/data";
import {
  getCityMoneyService,
  getSymptomGuide,
  SYMPTOM_GUIDES,
} from "@/lib/plumbing-services";
import { SITE } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return SYMPTOM_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getSymptomGuide(slug);
  if (!guide) return {};
  const canonical = `/plumbing/services/${guide.slug}/`;
  return {
    title: guide.title,
    description: `${guide.summary} Typical cost: ${guide.costRange}. Connect with verified local plumbers 24/7.`,
    alternates: { canonical },
    openGraph: {
      title: guide.title,
      description: guide.summary,
      url: `${SITE.url}${canonical}`,
    },
  };
}

export default async function SymptomGuidePage({ params }: { params: Params }) {
  const { slug } = await params;
  const guide = getSymptomGuide(slug);
  if (!guide) notFound();

  const niches = getNiches();
  const topCities = getTopMoneyCities(12, "plumbing");
  const moneyService = getCityMoneyService(guide.moneyServiceSlug);
  const related = SYMPTOM_GUIDES.filter(
    (g) => g.slug !== guide.slug && g.moneyServiceSlug === guide.moneyServiceSlug
  ).slice(0, 4);

  const faqs = [
    {
      q: `How much does ${guide.h1.toLowerCase()} typically cost?`,
      a: `Most homeowners pay between ${guide.costRange}, depending on accessibility, parts needed, local labor rates, and whether emergency after-hours dispatch is required. Always request an upfront written estimate before work begins.`,
    },
    {
      q: `Is ${guide.group.toLowerCase()} considered a plumbing emergency?`,
      a:
        guide.urgency === "Emergency"
          ? `Yes — this is a high-urgency issue that can quickly cause water damage, safety hazards, or sewage exposure. Shut off the nearest water valve (or evacuate if you smell gas) and call a 24/7 licensed plumber immediately.`
          : guide.urgency === "Urgent"
            ? `It should be inspected promptly (same-day or next-day) to prevent worsening pipe damage, mold growth, or higher utility bills.`
            : `While usually not a midnight emergency, scheduling a licensed plumber soon prevents minor wear from turning into an expensive failure.`,
    },
    {
      q: `How do I find a qualified specialist for ${guide.queries[0]}?`,
      a: `Look for a state-licensed plumber with specific experience in ${guide.group.toLowerCase()}, upfront flat-rate pricing, and verifiable local reviews. You can call our 24/7 dispatch line above or browse verified local plumbers in your city below.`,
    },
  ];

  const serviceJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: guide.h1,
      serviceType: guide.group,
      areaServed: { "@type": "Country", name: "United States" },
      description: guide.summary,
      url: `${SITE.url}/plumbing/services/${guide.slug}/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `What to do for ${guide.h1}`,
      description: guide.summary,
      step: guide.whatToDoNow.map((text, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        text,
      })),
    },
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Plumbing", href: "/plumbing/" },
          { label: "Services", href: "/plumbing/services/" },
          { label: guide.h1 },
        ]}
      />

      <header className="border-b border-slate-200">
        <div className="shell py-10 sm:py-14">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
                guide.urgency === "Emergency"
                  ? "bg-red-50 text-red-700 ring-red-200"
                  : guide.urgency === "Urgent"
                    ? "bg-amber-50 text-amber-700 ring-amber-200"
                    : "bg-slate-100 text-slate-600 ring-slate-200"
              }`}
            >
              {guide.urgency === "Emergency" && (
                <AlertTriangle className="h-3 w-3" aria-hidden />
              )}
              {guide.urgency} Priority
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
              <DollarSign className="h-3 w-3 text-slate-400" aria-hidden />
              Typical Cost: {guide.costRange}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {guide.h1}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">{guide.summary}</p>

          <CallDispatchBanner
            headline={`Need Help With ${guide.h1}?`}
            subheadline={`Connect immediately with an available licensed plumber for ${guide.queries[0]} — 24/7 live dispatch nationwide.`}
            serviceSlug={guide.moneyServiceSlug}
            urgencyBadge={
              guide.urgency === "Emergency" ? "Emergency 24/7 Dispatch" : "Same-Day Local Dispatch"
            }
          />
        </div>
      </header>

      <div className="shell grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-10">
          {/* Warning signs */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 text-amber-600" aria-hidden />
              <h2 className="text-xl font-semibold text-slate-900">
                Common warning signs &amp; symptoms
              </h2>
            </div>
            <ul className="mt-4 space-y-3 text-[15px] text-slate-600">
              {guide.warningSigns.map((sign) => (
                <li key={sign} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* What to do right now */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden />
              <h2 className="text-xl font-semibold text-slate-900">
                What to do before the plumber arrives
              </h2>
            </div>
            <ol className="mt-4 space-y-3 text-[15px] text-slate-600">
              {guide.whatToDoNow.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Questions to ask */}
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <HelpCircle className="h-5 w-5 text-blue-600" aria-hidden />
              <h2 className="text-xl font-semibold text-slate-900">
                Questions to ask when you call for a quote
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-[15px] text-slate-700">
              {guide.questionsToAsk.map((q) => (
                <li key={q} className="flex gap-2.5">
                  <span className="font-semibold text-blue-600">Q:</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Exact-match situations covered (Bing semantic alignment) */}
          <section>
            <h2 className="text-lg font-semibold text-slate-900">
              Specific issues covered by this service
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {guide.queries.map((q) => (
                <li
                  key={q}
                  className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm text-slate-700"
                >
                  {q}
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Frequently asked questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={faqs} />
            </div>
          </section>
        </div>

        {/* Sidebar: City Finder + Top Metro Money Pages + Related Guides */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="font-semibold text-slate-900">Find local pros in your city</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Search 2,200+ US cities with verified local plumbing companies.
            </p>
            <div className="mt-4">
              <CitySearch niches={niches} variant="compact" placeholder="Enter your city…" />
            </div>
          </div>

          {moneyService && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">
                Top cities for {moneyService.name.toLowerCase()}
              </h2>
              <ul className="mt-3 divide-y divide-slate-100">
                {topCities.map((c) => (
                  <li key={`${c.stateCode}-${c.slug}`}>
                    <Link
                      href={`/plumbing/${c.stateSlug}/${c.slug}/${moneyService.slug}/`}
                      className="group flex items-center justify-between py-2 text-sm"
                    >
                      <span className="font-medium text-slate-700 group-hover:text-blue-600">
                        {moneyService.name} in {c.city}, {c.stateCode}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-slate-300 group-hover:text-blue-600"
                        aria-hidden
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-semibold text-slate-900">Related plumbing guides</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/plumbing/services/${r.slug}/`}
                      className="font-medium text-slate-700 hover:text-blue-600"
                    >
                      {r.h1} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </>
  );
}
