import Link from "next/link";
import type { City } from "@/types/directory";
import type { StateInfo } from "@/lib/data";
import { fmt } from "@/lib/format";
import { SITE } from "@/lib/site";
import { Logo } from "./Navbar";

interface Props {
  topCities: City[];
  states: StateInfo[];
  cityCount: number;
  businessCount: number;
}

export default function Footer({ topCities, states, cityCount, businessCount }: Props) {
  const topStates = [...states].sort((a, b) => b.cityCount - a.cityCount).slice(0, 8);

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="shell grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-slate-500">
            Independent US directory of {fmt(businessCount)} strictly local plumbing companies
            across {fmt(cityCount)} verified US cities — plus state licensing lookups, 25 repair
            guides, and 8 free calculators.
          </p>
        </div>

        <FooterCol title="Top US Cities">
          {topCities.slice(0, 8).map((c) => (
            <FooterLink
              key={`${c.stateCode}-${c.slug}`}
              href={`/plumbing/${c.stateSlug}/${c.slug}/`}
            >
              Plumbing Companies in {c.city}, {c.stateCode}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Popular States">
          {topStates.map((s) => (
            <FooterLink key={s.stateSlug} href={`/plumbing/${s.stateSlug}/`}>
              {s.state} Plumbing Companies
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Resources & Company">
          <FooterLink href="/plumbing/">Browse All {fmt(cityCount)} Cities</FooterLink>
          <FooterLink href="/plumbing/services/">25 Plumbing Repair Guides</FooterLink>
          <FooterLink href="/calculators/">8 Free Plumbing Calculators</FooterLink>
          <FooterLink href="/reports/us-plumbing-industry-2026/">
            2026 US Plumbing Data Report
          </FooterLink>
          <FooterLink href="/methodology/">Ranking Methodology</FooterLink>
          <FooterLink href="/editorial-policy/">Editorial Policy</FooterLink>
          <FooterLink href="/about/">About {SITE.fullName}</FooterLink>
          <FooterLink href="/contact/">Contact &amp; Report Listing</FooterLink>
        </FooterCol>
      </div>

      <div className="border-t border-slate-200 bg-slate-100/70">
        <div className="shell py-5 text-xs leading-relaxed text-slate-500">
          <p>
            <strong className="font-semibold text-slate-700">Referral Service Disclaimer:</strong>{" "}
            {SITE.fullName} is an independent online plumbing directory and lead-matching referral
            service aimed at connecting homeowners with available local plumbing providers. We are
            not a plumbing company or service provider and do not directly perform repairs, issue
            work estimates, or employ any contractors listed or reached through our dispatch line.
            All service providers are independent third-party businesses; please verify active state
            licensing, insurance coverage, and written pricing before hiring.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="shell flex flex-col gap-3 py-5 pb-24 text-xs text-slate-500 md:pb-5">
          <nav
            aria-label="Legal & Policies"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-medium text-slate-600"
          >
            <Link href="/privacy-policy/" className="hover:text-blue-600">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service/" className="hover:text-blue-600">
              Terms of Service
            </Link>
            <Link href="/disclaimer/" className="hover:text-blue-600">
              Disclaimer &amp; Disclosures
            </Link>
            <Link href="/cookie-policy/" className="hover:text-blue-600">
              Cookie Policy
            </Link>
            <Link href="/editorial-policy/" className="hover:text-blue-600">
              Editorial Policy
            </Link>
            <Link href="/contact/" className="hover:text-blue-600">
              Contact Us
            </Link>
          </nav>
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</p>
            <p>Business data © OpenStreetMap contributors (ODbL) · Overture Maps Foundation</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-900">{title}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-slate-600 transition hover:text-blue-600">
        {children}
      </Link>
    </li>
  );
}
