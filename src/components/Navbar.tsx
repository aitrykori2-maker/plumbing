import Link from "next/link";
import { Calculator, ChevronDown, Menu, PhoneCall, Wrench } from "lucide-react";
import { BUSINESS_CALCULATORS, HOMEOWNER_CALCULATORS } from "@/lib/calculators";
import { CALL_TRACKING } from "@/lib/call-tracking";
import { telHref } from "@/lib/format";
import { SYMPTOM_GUIDES } from "@/lib/plumbing-services";
import { SITE } from "@/lib/site";
import CitySearch from "./CitySearch";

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
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={`${SITE.name} home`}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white">
        <Wrench className="h-4.5 w-4.5" aria-hidden />
      </span>
      <span className="text-[17px] font-semibold tracking-tight text-slate-900">
        {SITE.name}
        <span className="font-normal text-slate-400"> {SITE.suffix}</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="shell flex h-16 items-center gap-3 lg:gap-5">
        <Logo />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 text-sm font-medium text-slate-600 md:flex"
        >
          <Link
            href="/plumbing/"
            className="rounded-lg px-3 py-2 hover:bg-slate-50 hover:text-slate-900"
          >
            Find Plumbers
          </Link>

          {/* Plumbing Services & Repair Guides Submenu */}
          <div className="group relative">
            <Link
              href="/plumbing/services/"
              className="flex items-center gap-1 rounded-lg px-3 py-2 hover:bg-slate-50 hover:text-slate-900"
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
                      guides &amp; 14 categories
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
              className="flex items-center gap-1 rounded-lg px-3 py-2 hover:bg-slate-50 hover:text-slate-900"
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
            href="/methodology/"
            className="rounded-lg px-3 py-2 hover:bg-slate-50 hover:text-slate-900"
          >
            How We Rank
          </Link>
        </nav>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <div className="hidden w-52 xl:block">
            <CitySearch variant="compact" />
          </div>
          {CALL_TRACKING.enabled && (
            <a
              href={telHref(CALL_TRACKING.defaultPhone)}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden />
              <span>24/7 Dispatch: {CALL_TRACKING.defaultPhone}</span>
            </a>
          )}
        </div>

        {/* Mobile menu drawer */}
        <details className="relative ml-auto md:hidden">
          <summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-lg border border-slate-200 text-slate-700 [&::-webkit-details-marker]:hidden">
            <Menu className="h-5 w-5" aria-label="Open menu" />
          </summary>
          <div className="absolute right-0 top-12 max-h-[82vh] w-[calc(100vw-2rem)] max-w-sm space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.22)]">
            <CitySearch variant="compact" />

            {CALL_TRACKING.enabled && (
              <a
                href={telHref(CALL_TRACKING.defaultPhone)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <PhoneCall className="h-4 w-4" aria-hidden />
                24/7 Dispatch: {CALL_TRACKING.defaultPhone}
              </a>
            )}

            <nav className="grid gap-1 text-sm font-medium text-slate-700">
              <Link href="/plumbing/" className="rounded-lg px-3 py-2.5 hover:bg-slate-50">
                Find Plumbers by City
              </Link>

              {/* Mobile Plumbing Services Submenu */}
              <details className="rounded-lg bg-slate-50/70">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2.5 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  <span className="inline-flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-blue-600" aria-hidden /> Plumbing Services (25)
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden />
                </summary>
                <div className="space-y-2 px-3 pb-3 pt-1">
                  <ul className="space-y-0.5">
                    {FEATURED_EMERGENCY_GUIDES.map((g) => (
                      <li key={g.slug}>
                        <Link
                          href={`/plumbing/services/${g.slug}/`}
                          className="block rounded-md py-1.5 text-sm text-slate-700 hover:text-blue-600"
                        >
                          {g.group}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/plumbing/services/"
                    className="block pt-1 text-xs font-semibold text-blue-600"
                  >
                    View all 25 repair guides →
                  </Link>
                </div>
              </details>

              {/* Mobile Calculators Submenu */}
              <details className="rounded-lg bg-slate-50/70">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2.5 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  <span className="inline-flex items-center gap-2">
                    <Calculator className="h-4 w-4 text-blue-600" aria-hidden /> Calculators (8)
                  </span>
                  <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden />
                </summary>
                <div className="space-y-3 px-3 pb-3 pt-1">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                      For Business Owners
                    </p>
                    <ul className="mt-1 space-y-0.5">
                      {BUSINESS_CALCULATORS.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/calculators/${c.slug}/`}
                            className="block rounded-md py-1.5 text-sm text-slate-700 hover:text-blue-600"
                          >
                            {c.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600">
                      For Homeowners
                    </p>
                    <ul className="mt-1 space-y-0.5">
                      {HOMEOWNER_CALCULATORS.map((c) => (
                        <li key={c.slug}>
                          <Link
                            href={`/calculators/${c.slug}/`}
                            className="block rounded-md py-1.5 text-sm text-slate-700 hover:text-blue-600"
                          >
                            {c.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/calculators/"
                    className="block pt-1 text-xs font-semibold text-blue-600"
                  >
                    View all calculators →
                  </Link>
                </div>
              </details>

              <Link href="/methodology/" className="rounded-lg px-3 py-2.5 hover:bg-slate-50">
                How We Rank Plumbers
              </Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
