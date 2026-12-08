import Link from "next/link";
import { Calculator, ChevronDown, PhoneCall, Wrench } from "lucide-react";
import { BUSINESS_CALCULATORS, HOMEOWNER_CALCULATORS } from "@/lib/calculators";
import { CALL_TRACKING } from "@/lib/call-tracking";
import { telHref } from "@/lib/format";
import { SYMPTOM_GUIDES } from "@/lib/plumbing-services";
import { SITE } from "@/lib/site";
import CitySearch from "./CitySearch";
import MobileMenu from "./MobileMenu";

const FEATURED_EMERGENCY_GUIDES = [
  "water-heater-leak-assessment",
  "slab-leak-detection-and-repair",
  "hidden-leaks-and-unexplained-water-bills",
  "sewer-camera-inspections-for-recurring-backups",
  "trenchless-sewer-repair-choices",
  "gas-lines-for-household-equipment",
]
  .map((slug) => SYMPTOM_GUIDES.find((g) => g.slug === slug))
  .filter((g): g is NonNullable<typeof g> => Boolean(g));

const FEATURED_REPAIR_GUIDES = [
  "tankless-water-heater-installation-and-replacement",
  "tankless-water-heater-service-symptoms",
  "kitchen-drain-grease-blockages",
  "toilet-base-leaks-and-flange-repairs",
  "copper-pinhole-leaks-and-pipe-deterioration",
  "basement-bathroom-sewage-ejector-pumps",
]
  .map((slug) => SYMPTOM_GUIDES.find((g) => g.slug === slug))
  .filter((g): g is NonNullable<typeof g> => Boolean(g));

export function Logo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2"
      aria-label={`${SITE.fullName} home`}
    >
      {/* Crisp custom PlumbingCompanies.online emblem */}
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-600 text-white shadow-xs">
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" aria-hidden>
          <path
            d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.5 1.5 0 0 0 2.1 2.1l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.1-2.1 2.1-2.1Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="17.5" r="2.5" fill="#93C5FD" />
        </svg>
      </span>
      <span className="text-[15px] font-bold tracking-tight text-slate-900 sm:text-[16px]">
        {SITE.name}
        <span className="font-semibold text-blue-600">{SITE.tld}</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="shell flex h-16 items-center gap-3 lg:gap-4">
        <Logo />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 text-sm font-medium text-slate-600 md:flex"
        >
          <Link
            href="/plumbing/"
            className="rounded-lg px-2.5 py-2 hover:bg-slate-50 hover:text-slate-900"
          >
            Directory
          </Link>

          {/* Plumbing Services & Repair Guides Submenu */}
          <div className="group relative">
            <Link
              href="/plumbing/services/"
              className="flex items-center gap-1 rounded-lg px-2.5 py-2 hover:bg-slate-50 hover:text-slate-900"
            >
              Services{" "}
              <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="w-[560px] rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.22)]">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-red-600">
                      Urgent &amp; Emergency
                    </p>
                    <ul className="mt-2 space-y-0.5">
                      {FEATURED_EMERGENCY_GUIDES.map((g) => (
                        <li key={g.slug}>
                          <Link
                            href={`/plumbing/services/${g.slug}/`}
                            className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-blue-600"
                          >
                            {g.group}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                      Popular Repairs &amp; Installs
                    </p>
                    <ul className="mt-2 space-y-0.5">
                      {FEATURED_REPAIR_GUIDES.map((g) => (
                        <li key={g.slug}>
                          <Link
                            href={`/plumbing/services/${g.slug}/`}
                            className="block rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:text-blue-600"
                          >
                            {g.group}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-3 border-t border-slate-100 pt-3">
                  <Link
                    href="/plumbing/services/"
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Wrench className="h-3.5 w-3.5" aria-hidden /> Browse all 25 plumbing repair
                      guides
                    </span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Plumbing Calculators Submenu */}
          <div className="group relative">
            <Link
              href="/calculators/"
              className="flex items-center gap-1 rounded-lg px-2.5 py-2 hover:bg-slate-50 hover:text-slate-900"
            >
              Calculators{" "}
              <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="w-[540px] rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.22)]">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                      For Plumbing Business Owners
                    </p>
                    <ul className="mt-2 space-y-0.5">
                      {BUSINESS_CALCULATORS.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/calculators/${c.slug}/`}
                            className="block rounded-lg px-2.5 py-2 hover:bg-slate-50"
                          >
                            <span className="block text-sm font-medium text-slate-900">
                              {c.shortTitle}
                            </span>
                            <span className="block text-xs text-slate-500">{c.badge}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-600">
                      For Homeowners
                    </p>
                    <ul className="mt-2 space-y-0.5">
                      {HOMEOWNER_CALCULATORS.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/calculators/${c.slug}/`}
                            className="block rounded-lg px-2.5 py-2 hover:bg-slate-50"
                          >
                            <span className="block text-sm font-medium text-slate-900">
                              {c.shortTitle}
                            </span>
                            <span className="block text-xs text-slate-500">{c.badge}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-3 border-t border-slate-100 pt-3">
                  <Link
                    href="/calculators/"
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Calculator className="h-3.5 w-3.5" aria-hidden /> View all 8 plumbing
                      calculators
                    </span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/reports/us-plumbing-industry-2026/"
            className="hidden rounded-lg px-2.5 py-2 hover:bg-slate-50 hover:text-slate-900 lg:inline-block"
          >
            Data Report
          </Link>
          <Link
            href="/about/"
            className="rounded-lg px-2.5 py-2 hover:bg-slate-50 hover:text-slate-900"
          >
            About
          </Link>
        </nav>

        <div className="ml-auto hidden items-center gap-2.5 md:flex">
          <div className="hidden w-48 xl:block">
            <CitySearch variant="compact" />
          </div>
          {CALL_TRACKING.enabled && (
            <a
              href={telHref(CALL_TRACKING.defaultPhone)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden />
              <span>{CALL_TRACKING.defaultPhone}</span>
            </a>
          )}
        </div>

        <MobileMenu
          featuredGuides={FEATURED_EMERGENCY_GUIDES.map((g) => ({
            slug: g.slug,
            group: g.group,
          }))}
        />
      </div>
    </header>
  );
}
