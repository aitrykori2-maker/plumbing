import Link from "next/link";
import type { City } from "@/types/directory";
import type { StateInfo } from "@/lib/data";
import { SITE } from "@/lib/site";
import { Logo } from "./Navbar";

interface Props {
  topCities: City[];
  states: StateInfo[];
}

export default function Footer({ topCities, states }: Props) {
  const topStates = [...states].sort((a, b) => b.cityCount - a.cityCount).slice(0, 8);

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-slate-500">
            Strictly local plumbing directory covering 2,216 verified US cities — plus 25 plumbing
            repair guides and 8 free calculators for contractors and homeowners.
          </p>
        </div>

        <FooterCol title="Top US Cities">
          {topCities.slice(0, 8).map((c) => (
            <FooterLink
              key={`${c.stateCode}-${c.slug}`}
              href={`/plumbing/${c.stateSlug}/${c.slug}/`}
            >
              Plumbers in {c.city}, {c.stateCode}
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Popular States">
          {topStates.map((s) => (
            <FooterLink key={s.stateSlug} href={`/plumbing/${s.stateSlug}/`}>
              {s.state} Plumbers
            </FooterLink>
          ))}
        </FooterCol>

        <FooterCol title="Plumbing Resources">
          <FooterLink href="/plumbing/">Browse All US Cities</FooterLink>
          <FooterLink href="/plumbing/services/">25 Plumbing Repair Guides</FooterLink>
          <FooterLink href="/calculators/">8 Free Plumbing Calculators</FooterLink>
          <FooterLink href="/calculators/plumber-hourly-rate/">Plumber Hourly Rate Tool</FooterLink>
          <FooterLink href="/calculators/plumbing-cost-estimator/">
            Repair Cost Estimator
          </FooterLink>
          <FooterLink href="/plumbing/services/water-heater-leak-assessment/">
            Water Heater Leak Guide
          </FooterLink>
          <FooterLink href="/plumbing/services/slab-leak-detection-and-repair/">
            Slab Leak Detection Guide
          </FooterLink>
          <FooterLink href="/methodology/">How We Rank Plumbers</FooterLink>
        </FooterCol>
      </div>

      <div className="border-t border-slate-200">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name} {SITE.suffix}. Listings compiled from public
            sources; confirm licensing and pricing before hiring.
          </p>
          <p>Business data © OpenStreetMap contributors (ODbL) · Overture Maps Foundation</p>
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
