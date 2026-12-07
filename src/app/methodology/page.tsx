import type { Metadata } from "next";
import { Database, MapPin, PhoneCall, ShieldCheck, Star } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "How We Rank Local Pros",
  description:
    "The public data sources, strict city-verification rule, and ranking signals behind every city list.",
  alternates: { canonical: "/methodology/" },
  openGraph: {
    title: `How We Rank Local Pros | ${SITE.name}`,
    description:
      "The public data sources, strict city-verification rule, and ranking signals behind every city list.",
    url: `${SITE.url}/methodology/`,
  },
};

const FACTORS = [
  {
    icon: MapPin,
    title: "Strict city verification (required)",
    weight: "Prerequisite",
    body: "A company is only eligible for a city page when its verified public address belongs to that exact city and state. We never pad city pages with out-of-area businesses just to fill space.",
  },
  {
    icon: Star,
    title: "Published reviews & ratings",
    weight: "Strongest signal",
    body: "When a company publishes review data (for example through structured data on its website), review volume and average rating carry the most weight. More reviews at a high rating means a higher rank.",
  },
  {
    icon: ShieldCheck,
    title: "Listing confidence",
    weight: "High",
    body: "Businesses that appear consistently across multiple public map and business datasets are more likely to be active and accurate.",
  },
  {
    icon: PhoneCall,
    title: "Contact completeness",
    weight: "Medium",
    body: "A working phone number, email, website, street address and opening hours each add to a listing’s score — because they make it easier for you to hire.",
  },
];

export default function MethodologyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How We Rank" }]} />
      <article className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">Methodology</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          How we rank local pros
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">
          Every city list on {SITE.name} only includes businesses verified to operate in that city,
          ordered from best to least using the same transparent, data-driven formula.
        </p>

        <h2 className="mt-14 text-2xl font-semibold text-slate-900">Ranking signals</h2>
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

        <h2 className="mt-14 text-2xl font-semibold text-slate-900">Where the data comes from</h2>
        <div className="mt-6 flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <Database className="h-5 w-5 shrink-0 text-slate-500" aria-hidden />
          <p className="text-[15px] leading-relaxed text-slate-600">
            Listings are compiled from open public datasets — OpenStreetMap (© OpenStreetMap
            contributors, ODbL) and the Overture Maps Foundation places dataset — plus details
            businesses publish on their own websites. We don&rsquo;t invent ratings: if a company
            hasn&rsquo;t published reviews, we show it as a Verified Public Listing instead.
          </p>
        </div>

        <h2 className="mt-14 text-2xl font-semibold text-slate-900">Corrections</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
          Public data can go out of date. Always confirm licensing, insurance and pricing directly
          with a company before hiring. If your business details are wrong, contact us and
          we&rsquo;ll update them in the next refresh.
        </p>
      </article>
    </>
  );
}
