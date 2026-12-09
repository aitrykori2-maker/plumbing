import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

const LAST_UPDATED = "December 9, 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.fullName}, including Google AdSense cookie disclosures, personalized advertising opt-out options, geolocation handling, and CCPA/GDPR rights.`,
  alternates: { canonical: "/privacy-policy/" },
  openGraph: {
    title: `Privacy Policy | ${SITE.fullName}`,
    description: `How ${SITE.fullName} handles visitor privacy, cookies, Google AdSense advertising, and data protection rights.`,
    url: `${SITE.url}/privacy-policy/`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />

      <article className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Legal &amp; Privacy
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Effective &amp; Last Updated: <strong className="text-slate-700">{LAST_UPDATED}</strong>
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-slate-600">
          <p>
            At <strong className="text-slate-900">{SITE.fullName}</strong> ({SITE.url}), protecting
            visitor privacy is a core priority. This Privacy Policy explains what information is
            collected when you visit our website, how advertising partners such as Google AdSense
            use cookies, and how you can control or opt out of data collection.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              1. Information We Collect (and What We Do Not Collect)
            </h2>
            <p>
              {SITE.fullName} is a free, static informational directory and calculator resource that
              does not require user registration, accounts, or logins. We do not collect or store
              passwords, payment card numbers, or calculator inputs on our servers — all 8 plumbing
              calculators run entirely inside your browser.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-slate-800">Standard Server &amp; CDN Logs:</strong> Our
                hosting and CDN provider (Cloudflare Pages) automatically logs routine technical
                request data such as IP address, browser type, device type, referring page, and
                timestamps for security, DDoS protection, and site reliability.
              </li>
              <li>
                <strong className="text-slate-800">Optional Browser Location (&ldquo;Near Me&rdquo;):</strong>{" "}
                If you explicitly tap the &ldquo;Near Me&rdquo; button in our city search bar and
                grant browser permission, your approximate latitude and longitude are processed
                strictly inside your browser to jump to the closest US city page. Your location
                coordinates are never transmitted to or saved by {SITE.fullName}.
              </li>
              <li>
                <strong className="text-slate-800">Voluntary Contact Emails:</strong> If you email{" "}
                <a
                  href={`mailto:${SITE.contactEmail}`}
                  className="font-medium text-blue-600 hover:underline"
                >
                  {SITE.contactEmail}
                </a>{" "}
                to report a listing error or submit a business update, we use your message solely to
                review and respond to your request.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              2. Google AdSense &amp; Third-Party Advertising Cookies
            </h2>
            <p>
              We may display third-party advertisements served by{" "}
              <strong className="text-slate-900">Google AdSense</strong> and Google-certified ad
              technology partners to keep our directory and calculators free to use.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Third-party vendors, including Google, use cookies to serve ads based on a
                visitor&rsquo;s prior visits to {SITE.fullName} or other websites across the
                Internet.
              </li>
              <li>
                Google&rsquo;s use of advertising cookies (including the DoubleClick/Google Ad
                cookie) enables it and its partners to serve relevant ads to you based on your visit
                to this site and/or other sites on the Internet.
              </li>
              <li>
                You may opt out of personalized advertising at any time by visiting{" "}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Google Ads Settings
                </a>
                . You can also opt out of a third-party vendor&rsquo;s use of cookies for
                personalized advertising by visiting{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  www.aboutads.info
                </a>{" "}
                or the{" "}
                <a
                  href="https://optout.networkadvertising.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Network Advertising Initiative opt-out page
                </a>
                .
              </li>
              <li>
                Learn more about how Google uses data from partner sites at{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Google Privacy &amp; Terms — Partner Sites
                </a>
                .
              </li>
            </ul>
            <p>
              For full details on cookies and browser controls, please review our{" "}
              <Link href="/cookie-policy/" className="font-medium text-blue-600 hover:underline">
                Cookie Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              3. Phone Call Referral &amp; Outbound Third-Party Links
            </h2>
            <p>
              {SITE.fullName} contains direct links to independent local plumbing company websites,
              official state licensing portals, Google Maps, and an optional 24/7 third-party
              plumbing referral dispatch phone number. When you click an external link or place a
              telephone call to a third-party provider or dispatch partner, your interaction is
              governed by that third party&rsquo;s privacy policy and terms, not ours.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              4. US State Privacy Rights (CCPA / CPRA) &amp; GDPR / UK Rights
            </h2>
            <p>
              Depending on your jurisdiction (including California, Virginia, Colorado, Connecticut,
              Utah, the European Economic Area, and the United Kingdom), you may have the right to
              request access to, correction of, or deletion of personal information you have sent us
              directly, and the right to opt out of personalized advertising cookies via our consent
              controls or the links listed in Section 2 above.
            </p>
            <p>
              {SITE.fullName} does not sell personal contact lists or maintain user profile
              databases. To submit a privacy request or request removal of a business contact email
              you own, contact{" "}
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="font-medium text-blue-600 hover:underline"
              >
                {SITE.contactEmail}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">5. Children&rsquo;s Privacy</h2>
            <p>
              {SITE.fullName} is intended for adult homeowners, property managers, and plumbing
              contractors. We do not knowingly collect personal information from children under 13
              years of age. If you believe a child has submitted personal information to us via
              email, please contact us so we can delete it promptly.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">6. Changes &amp; Contact</h2>
            <p>
              We may update this Privacy Policy periodically as advertising tools, privacy
              regulations, or site features evolve. The updated date at the top of this page
              reflects the latest revision. Questions about this policy may be sent to{" "}
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="font-medium text-blue-600 hover:underline"
              >
                {SITE.contactEmail}
              </a>{" "}
              or submitted through our{" "}
              <Link href="/contact/" className="font-medium text-blue-600 hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
