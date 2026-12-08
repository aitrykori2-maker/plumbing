import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Mail, ShieldCheck, Wrench } from "lucide-react";
import BadgeGenerator from "@/components/BadgeGenerator";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getNicheStats } from "@/lib/data";
import { fmt } from "@/lib/format";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${SITE.fullName}`,
  description: `Learn how ${SITE.fullName} compiles strictly local US plumbing companies, our editorial pricing standards, and how to claim or update a business listing.`,
  alternates: { canonical: "/about/" },
  openGraph: {
    title: `About ${SITE.fullName}`,
    description: SITE.description,
    url: `${SITE.url}/about/`,
  },
};

export default function AboutPage() {
  const stats = getNicheStats("plumbing");

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <article className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          About {SITE.fullName}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          An independent directory built strictly for local plumbing
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">
          {SITE.fullName} is an independent US plumbing directory and cost-research resource
          covering {fmt(stats.uniqueBusinesses)} strictly local plumbing companies across{" "}
          {fmt(stats.cities)} verified US cities in all 50 states plus Washington, DC.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <Building2 className="h-5 w-5 text-blue-600" aria-hidden />
            <h2 className="mt-3 font-semibold text-slate-900">Our Strict Local Policy</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Many national directories pad small-town pages with contractors 40 miles away. We
              only list plumbing companies verified to have an address inside that exact city and
              state — and we filter out non-plumbing supply stores, schools, and unrelated trades.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <ShieldCheck className="h-5 w-5 text-emerald-600" aria-hidden />
            <h2 className="mt-3 font-semibold text-slate-900">Editorial &amp; Pricing Standards</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Our repair guides and calculators reference IPC/UPC plumbing code standards and
              public US residential service cost benchmarks (HomeAdvisor, Angi, and contractor
              flat-rate books). Always request an itemized written quote before authorizing work.
            </p>
          </div>
        </div>

        <section className="mt-12 space-y-4">
          <h2 className="text-2xl font-semibold text-slate-900">How we stay free</h2>
          <p className="text-[15px] leading-relaxed text-slate-600">
            Using our directory, state license lookups, repair guides, and 8 plumbing calculators is
            100% free with no account required. We earn a referral fee when homeowners choose to
            call our optional 24/7 dispatch partner hotline at the top of directory pages. That
            partnership never affects the organic order of companies listed in the directory below.
          </p>
        </section>

        <section className="mt-12">
          <BadgeGenerator />
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-blue-600">
            <Mail className="h-5 w-5" aria-hidden />
            <h2 className="font-semibold text-slate-900">Contact &amp; Listing Corrections</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Notice a closed company, wrong phone number, or want to add your licensed plumbing
            business? Visit our{" "}
            <Link href="/contact/" className="font-semibold text-blue-600 hover:underline">
              Contact &amp; Listing Update page
            </Link>{" "}
            or email{" "}
            <a
              href={`mailto:${SITE.contactEmail}`}
              className="font-semibold text-blue-600 hover:underline"
            >
              {SITE.contactEmail}
            </a>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
            <Link
              href="/methodology/"
              className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700"
            >
              <Wrench className="h-4 w-4" aria-hidden /> Read Ranking Methodology
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
