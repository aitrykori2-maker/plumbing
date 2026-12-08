import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Wrench } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CallDispatchBanner from "@/components/CallDispatchBanner";
import FaqAccordion from "@/components/FaqAccordion";
import SectionHeader from "@/components/SectionHeader";
import { SERVICES_HUB_FAQS } from "@/lib/hub-faqs";
import { PLUMBING_PILLARS, SYMPTOM_GUIDES } from "@/lib/plumbing-services";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Plumbing Services & Problem Guides (2026)",
  description:
    "Explore 25 plumbing problem & symptom guides and 14 core plumbing service categories — from emergency leaks and slab leaks to tankless water heaters and trenchless sewer repair.",
  alternates: { canonical: "/plumbing/services/" },
  openGraph: {
    title: `Plumbing Services & Problem Guides | ${SITE.name}`,
    description:
      "Diagnose urgent plumbing issues, see typical repair costs, and connect with verified local plumbers across the US.",
    url: `${SITE.url}/plumbing/services/`,
  },
};

const URGENCY_BADGE: Record<string, string> = {
  Emergency: "bg-red-50 text-red-700 ring-red-200",
  Urgent: "bg-amber-50 text-amber-700 ring-amber-200",
  Standard: "bg-slate-100 text-slate-600 ring-slate-200",
};

export default function PlumbingServicesHubPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Plumbing", href: "/plumbing/" },
          { label: "Services & Problem Guides" },
        ]}
      />

      <section className="border-b border-slate-200">
        <div className="shell py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Plumbing Problems &amp; Services
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Plumbing Services &amp; Repair Guides
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Diagnose common plumbing failures, review typical repair costs, and connect directly
            with licensed local plumbers across the United States.
          </p>

          <CallDispatchBanner
            headline="Need a Licensed Plumber Right Now?"
            subheadline="Speak directly with a 24/7 local plumbing specialist for emergency leaks, drain backups, water heaters, sewer lines, or gas lines."
          />
        </div>
      </section>

      {/* 25 Symptom & Problem Pillar Guides */}
      <section className="shell py-16">
        <SectionHeader
          eyebrow="25 Problem Guides"
          title="Common plumbing symptoms & urgent repairs"
          subtitle="Pick your exact issue for immediate next steps, typical pricing, and local specialists."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SYMPTOM_GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={`/plumbing/services/${g.slug}/`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-[0_10px_30px_-12px_rgba(15,23,42,0.16)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
                    URGENCY_BADGE[g.urgency]
                  }`}
                >
                  {g.urgency === "Emergency" && (
                    <AlertTriangle className="h-3 w-3" aria-hidden />
                  )}
                  {g.urgency}
                </span>
                <span className="text-xs font-medium text-slate-500">{g.costRange}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-900 group-hover:text-blue-600">
                {g.h1}
              </h3>
              <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
                {g.summary}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                Read guide &amp; find pros{" "}
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 14 Core Service Pillars */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="shell py-16">
          <SectionHeader
            eyebrow="Full Service Index"
            title="All 14 residential & commercial plumbing categories"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PLUMBING_PILLARS.map((p) => (
              <div key={p.slug} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <Wrench className="h-4.5 w-4.5 text-blue-600" aria-hidden />
                  <h3 className="font-semibold text-slate-900">{p.name}</h3>
                </div>
                <p className="mt-1.5 text-sm text-slate-500">{p.shortDesc}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.items.slice(0, 8).map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-slate-50 px-2 py-1 text-xs text-slate-600 ring-1 ring-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="shell max-w-3xl py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Plumbing services, warranties &amp; permits: FAQ
          </h2>
          <div className="mt-8">
            <FaqAccordion items={SERVICES_HUB_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
