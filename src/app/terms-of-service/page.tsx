import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

const LAST_UPDATED = "December 9, 2026";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing access to ${SITE.fullName}, including directory information, plumbing calculators, third-party contractors, and permitted use.`,
  alternates: { canonical: "/terms-of-service/" },
  openGraph: {
    title: `Terms of Service | ${SITE.fullName}`,
    description: `Terms and conditions for using ${SITE.fullName}'s US plumbing directory, guides, and calculators.`,
    url: `${SITE.url}/terms-of-service/`,
  },
};

export default function TermsOfServicePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />

      <article className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">Legal</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Effective &amp; Last Updated: <strong className="text-slate-700">{LAST_UPDATED}</strong>
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-slate-600">
          <p>
            By accessing or using <strong className="text-slate-900">{SITE.fullName}</strong> (
            {SITE.url}), you agree to be bound by these Terms of Service. If you do not agree with
            any part of these terms, please discontinue using the site.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              1. Nature of the Service (Directory &amp; Referral Platform Only)
            </h2>
            <p>
              {SITE.fullName} is an independent online plumbing directory, educational resource, and
              lead-matching referral website. We are <strong className="text-slate-900">not</strong>{" "}
              a licensed plumbing contractor, construction company, or home-service provider. We do
              not perform repairs, supervise job sites, set contractor rates, or employ any plumber
              listed on our site or reached via our optional 24/7 referral dispatch line.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              2. Independent Verification &amp; Third-Party Contractors
            </h2>
            <p>
              Any agreement, estimate, repair, warranty, or payment you arrange with a plumbing
              company is strictly between you and that independent third-party business. Before
              hiring any contractor, you are solely responsible for verifying:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Active state, county, or municipal plumbing/gas licensing status;</li>
              <li>Current general liability and workers&rsquo; compensation insurance;</li>
              <li>Required local building or plumbing permits and inspections; and</li>
              <li>Itemized written pricing and workmanship warranties prior to work starting.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              3. Informational Guides &amp; Interactive Calculators
            </h2>
            <p>
              Our 25 plumbing repair guides, 51 state summaries, 2026 industry report, and 8
              interactive calculators are provided strictly for general educational and estimating
              purposes. Calculator outputs (hourly rates, flat-rate quotes, drain slope, tankless
              sizing, repipe estimates, and leak-loss figures) are approximations — they do not
              substitute for an on-site inspection by a licensed Master Plumber or verification of
              your municipality&rsquo;s current adopted plumbing code.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              4. Directory Accuracy &amp; Open Data Attribution
            </h2>
            <p>
              Business listings are compiled from open public mapping and business datasets
              (Overture Maps Foundation and OpenStreetMap contributors under ODbL) and filtered for
              city accuracy and category relevance. Because phone numbers, addresses, and operating
              hours change frequently, {SITE.fullName} does not warrant that every listing is
              error-free or currently active. Business owners and visitors may request corrections
              or removals at any time via our{" "}
              <Link href="/contact/" className="font-medium text-blue-600 hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              5. Permitted Use &amp; Intellectual Property
            </h2>
            <p>
              Original editorial guides, FAQs, software code, and design elements on{" "}
              {SITE.fullName} are protected by copyright. You may freely link to our pages, cite our
              2026 Industry Report with attribution, and embed our calculators using the official
              embed snippet provided on each calculator page. Automated scraping, bulk republication
              of our editorial content, or interference with site availability is prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              6. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p>
              {SITE.fullName} is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo;
              basis without warranties of any kind, express or implied. To the fullest extent
              permitted by law, {SITE.fullName} and its operators shall not be liable for any
              direct, indirect, incidental, or consequential damages arising from your use of the
              website, reliance on cost estimates or guides, or services performed by any
              third-party plumbing contractor.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">7. Contact</h2>
            <p>
              Questions regarding these Terms of Service or listing removal requests may be sent to{" "}
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="font-medium text-blue-600 hover:underline"
              >
                {SITE.contactEmail}
              </a>
              . Please also review our{" "}
              <Link href="/privacy-policy/" className="font-medium text-blue-600 hover:underline">
                Privacy Policy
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
