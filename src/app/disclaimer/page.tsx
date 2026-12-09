import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

const LAST_UPDATED = "December 9, 2026";

export const metadata: Metadata = {
  title: "Disclaimer & Advertising Disclosure",
  description: `Referral service disclaimer, FTC affiliate & pay-per-call disclosure, Google AdSense advertising notice, and plumbing safety disclaimer for ${SITE.fullName}.`,
  alternates: { canonical: "/disclaimer/" },
  openGraph: {
    title: `Disclaimer & Advertising Disclosure | ${SITE.fullName}`,
    description: `How ${SITE.fullName} earns revenue via display advertising and optional referral dispatch while keeping directory rankings independent.`,
    url: `${SITE.url}/disclaimer/`,
  },
};

export default function DisclaimerPage() {
  return (
    <>
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Disclaimer & Disclosures" }]}
      />

      <article className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Transparency &amp; Compliance
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Disclaimer &amp; Advertising Disclosure
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Last Updated: <strong className="text-slate-700">{LAST_UPDATED}</strong>
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-slate-600">
          <section className="rounded-2xl border border-blue-200 bg-blue-50/50 p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              1. Lead-Matching &amp; Referral Service Disclosure
            </h2>
            <p className="mt-2">
              <strong className="text-slate-900">{SITE.fullName}</strong> is an independent online
              plumbing directory and lead-matching referral service designed to connect homeowners
              with available local plumbing providers. We are{" "}
              <strong className="text-slate-900">not</strong> a plumbing company, we do not employ
              plumbers, and we do not directly perform plumbing repairs or issue binding quotes.
            </p>
            <p className="mt-2">
              In accordance with FTC endorsement guidelines, please note that we may receive a
              referral commission when a visitor chooses to call the optional 24/7 dispatch phone
              number displayed in our header, dispatch banners, or mobile call bar. Calling any
              individual plumbing business listed organically inside our city directories is direct
              and involves zero referral fee to us.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              2. Display Advertising (Google AdSense) &amp; Editorial Independence
            </h2>
            <p>
              To keep our 2,168-city directory, 25 repair guides, 51 state licensing lookups, and 8
              interactive calculators 100% free without paywalls, {SITE.fullName} displays
              third-party advertisements served by Google AdSense and partner ad networks.
            </p>
            <p>
              Advertising and call-referral partnerships{" "}
              <strong className="text-slate-900">never</strong> influence our organic directory
              ranking formula, our state licensing guidance, or our calculator math. Review our full{" "}
              <Link href="/methodology/" className="font-medium text-blue-600 hover:underline">
                Ranking Methodology
              </Link>{" "}
              and{" "}
              <Link href="/editorial-policy/" className="font-medium text-blue-600 hover:underline">
                Editorial Policy
              </Link>{" "}
              for details.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              3. Informational &amp; Safety Disclaimer (Not Professional Engineering Advice)
            </h2>
            <p>
              All repair guides, troubleshooting checklists, cost ranges, state code summaries, and
              calculator results published on {SITE.fullName} are for general informational purposes
              only. Local municipal plumbing codes, gas-fitting rules, and inspection requirements
              vary widely by city and change periodically.
            </p>
            <p>
              <strong className="text-slate-900">Gas &amp; Electrical Safety Notice:</strong> If you
              smell natural gas or propane (&ldquo;rotten eggs&rdquo;), evacuate the building
              immediately without flipping switches or using flames, and call 911 and your gas
              utility from outside. Always shut off electrical breakers before approaching standing
              water near appliances or panels, and hire a state-licensed plumber for pressurized
              water, gas, venting, and sewer work.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              4. Contractor Licensing &amp; Pricing Estimates
            </h2>
            <p>
              Listed businesses are independent third-party contractors. Inclusion in our directory
              does not constitute an endorsement, warranty, or guarantee of workmanship or license
              standing. Always confirm active state or municipal licensing, insurance coverage,
              permit responsibility, and a written estimate directly with the contractor before work
              begins.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">5. Questions or Corrections</h2>
            <p>
              If you spot an inaccurate listing, price benchmark, or state board link, please let us
              know via our{" "}
              <Link href="/contact/" className="font-medium text-blue-600 hover:underline">
                Contact page
              </Link>{" "}
              or email{" "}
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="font-medium text-blue-600 hover:underline"
              >
                {SITE.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
