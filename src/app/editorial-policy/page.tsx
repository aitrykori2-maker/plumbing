import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenCheck, CheckCircle2, FileCheck2, Scale } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

const LAST_UPDATED = "December 9, 2026";

export const metadata: Metadata = {
  title: "Editorial Policy & Fact-Checking Standards",
  description: `How ${SITE.fullName} researches plumbing repair guides, verifies state licensing boards, builds IPC/UPC calculators, and separates editorial content from ads and referrals.`,
  alternates: { canonical: "/editorial-policy/" },
  openGraph: {
    title: `Editorial Policy | ${SITE.fullName}`,
    description: `Our technical research, code verification, pricing benchmark, and editorial independence standards at ${SITE.fullName}.`,
    url: `${SITE.url}/editorial-policy/`,
  },
};

export default function EditorialPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Editorial Policy" }]} />

      <article className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Editorial Standards
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Editorial Policy &amp; Fact-Checking Standards
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Last Reviewed: <strong className="text-slate-700">{LAST_UPDATED}</strong>
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-slate-600">
          <p>
            Homeowners often visit <strong className="text-slate-900">{SITE.fullName}</strong>{" "}
            during stressful plumbing emergencies — burst pipes, water heater leaks, sewer backups,
            or gas odors. Our editorial mission is to provide accurate, practical, jargon-free
            guidance backed by published plumbing codes, verified state licensing boards, and
            transparent local data.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: BookOpenCheck,
                title: "Code & Technical Standards",
                body: "Our 25 symptom guides and 8 calculators reference the International Plumbing Code (IPC), Uniform Plumbing Code (UPC), manufacturer installation manuals, and state-specific amendments (such as MA 248 CMR, IL 77 Ill. Adm. Code 890, and CA Title 24).",
              },
              {
                icon: FileCheck2,
                title: "Primary Licensing Sources",
                body: "Every state licensing portal linked across our 51 state pages points directly to the official government regulatory agency (e.g., Texas TSBPE, California CSLB, Florida DBPR, Washington L&I) — never third-party resellers.",
              },
              {
                icon: Scale,
                title: "Strict Ad & Referral Separation",
                body: "Display ads (Google AdSense) and our optional 24/7 dispatch partner line fund free access to our site, but advertisers and referral partners cannot pay to edit editorial guides, alter calculator formulas, or boost organic directory ranks.",
              },
              {
                icon: CheckCircle2,
                title: "Corrections & Data Hygiene",
                body: "Directory data from Overture Maps Foundation and OpenStreetMap is audited to strip non-plumbing trades and merge duplicate phones/addresses. Reported errors are reviewed promptly through our public Contact page.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <Icon className="h-5 w-5 text-blue-600" aria-hidden />
                <h2 className="mt-3 font-semibold text-slate-900">{title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              How We Estimate Repair Costs &amp; Hourly Benchmarks
            </h2>
            <p>
              Residential plumbing prices vary sharply across US states due to licensing overhead,
              local wage levels, permit costs, and accessibility. Our cost ranges synthesize public
              2026 US trade pricing benchmarks (HomeAdvisor, Angi, contractor flat-rate price books,
              and state labor surveys) and are expressed as realistic low-to-high ranges rather than
              misleading teaser prices.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">Safety-First Guidance</h2>
            <p>
              Whenever a plumbing issue carries life-safety or structural-flood risk — such as
              suspected natural gas leaks, electrical hazards around standing water, high-pressure
              T&amp;P relief discharges, or raw sewage exposure — our guides prioritize immediate
              shutoff, evacuation, and licensed professional dispatch rather than unsafe DIY
              workarounds.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              Suggest an Editorial Correction
            </h2>
            <p>
              Notice an updated state code threshold, broken licensing-board URL, or outdated
              company phone number? Send corrections to{" "}
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="font-medium text-blue-600 hover:underline"
              >
                {SITE.contactEmail}
              </a>{" "}
              or submit details on our{" "}
              <Link href="/contact/" className="font-medium text-blue-600 hover:underline">
                Contact page
              </Link>
              . Also see our{" "}
              <Link href="/methodology/" className="font-medium text-blue-600 hover:underline">
                Ranking Methodology
              </Link>{" "}
              and{" "}
              <Link href="/disclaimer/" className="font-medium text-blue-600 hover:underline">
                Disclaimer &amp; Advertising Disclosure
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
