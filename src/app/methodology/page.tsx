import type { Metadata } from "next";
import Link from "next/link";
import { Database, Filter, MapPin, PhoneCall, ShieldCheck, Star } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ranking Methodology & Data Verification",
  description: `How ${SITE.fullName} filters non-plumbers, removes duplicate phone/address records, and orders local plumbing companies.`,
  alternates: { canonical: "/methodology/" },
  openGraph: {
    title: `Ranking Methodology | ${SITE.fullName}`,
    description: `Transparent data filtering and ordering criteria used on ${SITE.fullName}.`,
    url: `${SITE.url}/methodology/`,
  },
};

const FACTORS = [
  {
    icon: MapPin,
    title: "1. Strict city & state verification (required)",
    weight: "Prerequisite",
    body: "A company only appears on a city page when its public street address belongs to that exact city and state and falls within city bounds. We never pad small-city pages with out-of-area plumbers.",
  },
  {
    icon: Filter,
    title: "2. Plumbing-only whitelist & deduplication",
    weight: "Quality Gate",
    body: "We filter out non-plumbing businesses (hardware/supply stores, schools, law offices, pools, and unrelated trades), strip government or directory aggregator URLs, and merge duplicates sharing the same phone number, name, or street address.",
  },
  {
    icon: ShieldCheck,
    title: "3. Multi-source listing confidence",
    weight: "Primary Signal",
    body: "Listings corroborated across open business and mapping datasets (Overture Maps Foundation & OpenStreetMap) receive higher confidence weighting.",
  },
  {
    icon: PhoneCall,
    title: "4. Public contact completeness",
    weight: "Primary Signal",
    body: "Companies publishing a direct phone number, official website, contact email, full street address, and operating hours rank higher because homeowners can reach and vet them immediately.",
  },
  {
    icon: Star,
    title: "5. Published reviews & ratings (when available)",
    weight: "Bonus Signal",
    body: "When a company publishes verifiable structured review data on its website, rating and review volume boost its rank. We never fabricate star ratings or display empty stars when review counts are unavailable.",
  },
];

export default function MethodologyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Methodology" }]} />
      <article className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">Methodology</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          How {SITE.fullName} filters &amp; ranks plumbing companies
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">
          Every city directory on {SITE.fullName} uses the same deterministic, transparent ruleset.
          No company can pay to alter its organic directory order.
        </p>

        <h2 className="mt-12 text-2xl font-semibold text-slate-900">
          Quality gates &amp; ranking signals
        </h2>
        <div className="mt-6 space-y-4">
          {FACTORS.map(({ icon: Icon, title, weight, body }) => (
            <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-900">{title}</h3>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                    {weight}
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{body}</p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-semibold text-slate-900">Data sources</h2>
        <div className="mt-6 flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <Database className="h-5 w-5 shrink-0 text-slate-500" aria-hidden />
          <p className="text-[15px] leading-relaxed text-slate-600">
            Directory records are compiled from open public geospatial datasets — the Overture Maps
            Foundation Places release and OpenStreetMap (© OpenStreetMap contributors, ODbL). We
            clearly label whether a listing includes a direct phone, website, or 24/7 hours rather
            than using vague marketing badges.
          </p>
        </div>

        <h2 className="mt-14 text-2xl font-semibold text-slate-900">Corrections &amp; updates</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
          Always confirm active state plumbing licensure, liability insurance, and a written
          estimate before hiring. To correct or remove a listing, use our{" "}
          <Link href="/contact/" className="font-semibold text-blue-600 hover:underline">
            listing correction form
          </Link>
          .
        </p>
      </article>
    </>
  );
}
