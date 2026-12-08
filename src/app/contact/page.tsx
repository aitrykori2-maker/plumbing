import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactFormClient from "@/components/ContactFormClient";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact & Listing Corrections`,
  description: `Report an incorrect listing, request removal, or submit updated contact info for your licensed plumbing company on ${SITE.fullName}.`,
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: `Contact ${SITE.fullName}`,
    description: `Submit listing corrections or business updates to ${SITE.fullName}.`,
    url: `${SITE.url}/contact/`,
  },
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <section className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Directory Maintenance
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          Contact &amp; Report a Listing
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Help keep {SITE.fullName} accurate. Report a closed business, non-plumber listing, or
          wrong phone number — or submit your licensed plumbing company&rsquo;s updated hours and
          contact details. Direct email:{" "}
          <a
            href={`mailto:${SITE.contactEmail}`}
            className="font-semibold text-blue-600 hover:underline"
          >
            {SITE.contactEmail}
          </a>
          .
        </p>

        <div className="mt-8">
          <ContactFormClient />
        </div>
      </section>
    </>
  );
}
