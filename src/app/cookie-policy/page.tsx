import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

const LAST_UPDATED = "December 9, 2026";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookie Policy for ${SITE.fullName} explaining essential technical cookies, Google AdSense advertising cookies, and how to manage or disable cookies in your browser.`,
  alternates: { canonical: "/cookie-policy/" },
  openGraph: {
    title: `Cookie Policy | ${SITE.fullName}`,
    description: `How ${SITE.fullName} and advertising partners such as Google AdSense use cookies, and how to control cookie preferences.`,
    url: `${SITE.url}/cookie-policy/`,
  },
};

export default function CookiePolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cookie Policy" }]} />

      <article className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Legal &amp; Privacy
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Cookie Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Effective &amp; Last Updated: <strong className="text-slate-700">{LAST_UPDATED}</strong>
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-slate-600">
          <p>
            This Cookie Policy explains how <strong className="text-slate-900">{SITE.fullName}</strong>{" "}
            and third-party service providers use cookies and similar browser technologies when you
            visit {SITE.url}.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files placed on your computer, tablet, or smartphone by websites
              and partner services you visit. They are widely used to keep websites secure, remember
              preferences, measure traffic, and deliver relevant advertising.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              2. Types of Cookies Used on {SITE.fullName}
            </h2>
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-900">
                  Strictly Necessary &amp; Security Cookies
                </h3>
                <p className="mt-1 text-sm">
                  Our CDN and hosting provider (Cloudflare) may set essential security cookies (such
                  as bot-mitigation and network routing tokens) required to deliver pages quickly
                  and protect the website from abuse.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-900">
                  Advertising Cookies (Google AdSense)
                </h3>
                <p className="mt-1 text-sm">
                  We use Google AdSense to display advertisements. Google and its certified third-party
                  ad vendors use cookies to serve ads based on your prior visits to this website or
                  other websites, limit ad repetition, measure ad performance, and prevent click
                  fraud. Visitors in the EEA, UK, and applicable US states are presented with consent
                  controls for personalized vs. non-personalized ads.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-900">Embedded Map Tiles (OpenStreetMap)</h3>
                <p className="mt-1 text-sm">
                  When you explicitly switch a city directory from List view to Map view, an
                  embedded OpenStreetMap frame loads so you can inspect street locations. Standard
                  HTTP requests are sent directly to OpenStreetMap servers when that view is opened.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">
              3. How to Manage or Opt Out of Cookies
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-slate-800">Google Ads Opt-Out:</strong> Manage or turn off
                Google personalized advertising directly at{" "}
                <a
                  href="https://adssettings.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  adssettings.google.com
                </a>
                .
              </li>
              <li>
                <strong className="text-slate-800">Industry Opt-Out Tools:</strong> Opt out of
                participating ad networks via{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Digital Advertising Alliance (aboutads.info)
                </a>{" "}
                or{" "}
                <a
                  href="https://www.youronlinechoices.eu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Your Online Choices (EU)
                </a>
                .
              </li>
              <li>
                <strong className="text-slate-800">Browser Controls:</strong> You can clear or block
                cookies in Chrome, Safari, Edge, or Firefox settings at any time. Blocking
                advertising cookies will still allow full access to our directory, repair guides,
                and calculators.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-slate-900">4. More Information</h2>
            <p>
              Read our complete{" "}
              <Link href="/privacy-policy/" className="font-medium text-blue-600 hover:underline">
                Privacy Policy
              </Link>{" "}
              or contact{" "}
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="font-medium text-blue-600 hover:underline"
              >
                {SITE.contactEmail}
              </a>{" "}
              with any privacy questions.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
