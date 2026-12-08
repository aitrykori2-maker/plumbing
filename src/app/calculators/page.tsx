import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Calculator, Home } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqAccordion from "@/components/FaqAccordion";
import SectionHeader from "@/components/SectionHeader";
import { BUSINESS_CALCULATORS, HOMEOWNER_CALCULATORS } from "@/lib/calculators";
import { CALCULATORS_HUB_FAQS } from "@/lib/hub-faqs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Plumbing Calculators for Contractors & Homeowners (2026)",
  description:
    "8 free interactive plumbing calculators: hourly rate, flat-rate pricing, profit margin vs. markup, IPC/UPC drain pipe slope, tankless sizing, water leak cost, repipe and repair estimators.",
  alternates: { canonical: "/calculators/" },
  openGraph: {
    title: `Free Plumbing Calculators | ${SITE.name}`,
    description:
      "Interactive pricing, sizing, code-compliance and cost calculators for plumbing business owners and homeowners.",
    url: `${SITE.url}/calculators/`,
  },
};

export default function CalculatorsHubPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Calculators" }]} />

      <section className="border-b border-slate-200">
        <div className="shell py-12 sm:py-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-100">
            <Calculator className="h-3.5 w-3.5" aria-hidden /> 8 Free Interactive Tools
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Plumbing Calculators for Business Owners &amp; Homeowners
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Instant, mobile-friendly calculators for setting profitable plumbing rates, sizing
            tankless systems, checking IPC/UPC drain slope, and estimating repair costs.
          </p>
        </div>
      </section>

      {/* Business Owner Calculators */}
      <section className="shell py-14 sm:py-16">
        <div className="flex items-center gap-2.5 text-blue-600">
          <Briefcase className="h-5 w-5" aria-hidden />
          <span className="text-xs font-semibold uppercase tracking-wider">
            For Plumbing Business Owners &amp; Field Techs
          </span>
        </div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Pricing, profit &amp; field reference tools
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {BUSINESS_CALCULATORS.map((c) => (
            <Link
              key={c.slug}
              href={`/calculators/${c.slug}/`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)]"
            >
              <span className="w-fit rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                {c.badge}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-blue-600">
                {c.h1}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.description}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                Open calculator{" "}
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Homeowner Calculators */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="shell py-14 sm:py-16">
          <div className="flex items-center gap-2.5 text-emerald-600">
            <Home className="h-5 w-5" aria-hidden />
            <span className="text-xs font-semibold uppercase tracking-wider">For Homeowners</span>
          </div>
          <SectionHeader
            eyebrow=""
            title="Sizing, leak-loss & cost estimators"
            subtitle="Get realistic 2026 numbers before you call a local plumber."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {HOMEOWNER_CALCULATORS.map((c) => (
              <Link
                key={c.slug}
                href={`/calculators/${c.slug}/`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)]"
              >
                <span className="w-fit rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
                  {c.badge}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-blue-600">
                  {c.h1}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {c.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                  Open calculator{" "}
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

      <section className="border-t border-slate-200 bg-white">
        <div className="shell max-w-3xl py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Plumbing calculators &amp; embedding FAQ
          </h2>
          <div className="mt-8">
            <FaqAccordion items={CALCULATORS_HUB_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
