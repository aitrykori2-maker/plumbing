"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, ChevronDown, Menu, PhoneCall, Wrench, X } from "lucide-react";
import { BUSINESS_CALCULATORS, HOMEOWNER_CALCULATORS } from "@/lib/calculators";
import { CALL_TRACKING } from "@/lib/call-tracking";
import { telHref } from "@/lib/format";
import CitySearch from "./CitySearch";

interface FeaturedGuide {
  slug: string;
  group: string;
}

export default function MobileMenu({
  featuredGuides,
}: {
  featuredGuides: FeaturedGuide[];
}) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [calcsOpen, setCalcsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const closeAll = () => {
    setOpen(false);
    setServicesOpen(false);
    setCalcsOpen(false);
  };

  // Automatically close the drawer whenever the route changes
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setCalcsOpen(false);
  }, [pathname]);

  // Close on Escape key or tap outside the menu
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        closeAll();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative ml-auto md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50"
      >
        {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 max-h-[82vh] w-[calc(100vw-2rem)] max-w-sm space-y-3 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.22)]">
          <CitySearch variant="compact" onNavigate={closeAll} />

          {CALL_TRACKING.enabled && (
            <a
              href={telHref(CALL_TRACKING.defaultPhone)}
              onClick={closeAll}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <PhoneCall className="h-4 w-4" aria-hidden />
              24/7 Dispatch: {CALL_TRACKING.defaultPhone}
            </a>
          )}

          <nav aria-label="Mobile" className="grid gap-1 text-sm font-medium text-slate-700">
            <Link
              href="/plumbing/"
              onClick={closeAll}
              className="rounded-lg px-3 py-2.5 hover:bg-slate-50"
            >
              Find Plumbers by City
            </Link>

            {/* Collapsible Plumbing Services Submenu */}
            <div className="rounded-lg bg-slate-50/70">
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 font-semibold text-slate-900"
              >
                <span className="inline-flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-blue-600" aria-hidden /> Plumbing Services (25)
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden
                />
              </button>
              {servicesOpen && (
                <div className="space-y-2 px-3 pb-3 pt-1">
                  <ul className="space-y-0.5">
                    {featuredGuides.map((g) => (
                      <li key={g.slug}>
                        <Link
                          href={`/plumbing/services/${g.slug}/`}
                          onClick={closeAll}
                          className="block rounded-md py-1.5 text-sm text-slate-700 hover:text-blue-600"
                        >
                          {g.group}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/plumbing/services/"
                    onClick={closeAll}
                    className="block pt-1 text-xs font-semibold text-blue-600"
                  >
                    View all 25 repair guides →
                  </Link>
                </div>
              )}
            </div>

            {/* Collapsible Calculators Submenu */}
            <div className="rounded-lg bg-slate-50/70">
              <button
                type="button"
                aria-expanded={calcsOpen}
                onClick={() => setCalcsOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 font-semibold text-slate-900"
              >
                <span className="inline-flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-blue-600" aria-hidden /> Calculators (8)
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-slate-400 transition-transform ${
                    calcsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden
                />
              </button>
              {calcsOpen && (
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
                            onClick={closeAll}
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
                            onClick={closeAll}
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
                    onClick={closeAll}
                    className="block pt-1 text-xs font-semibold text-blue-600"
                  >
                    View all calculators →
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/reports/us-plumbing-industry-2026/"
              onClick={closeAll}
              className="rounded-lg px-3 py-2.5 hover:bg-slate-50"
            >
              2026 US Plumbing Data Report
            </Link>
            <Link
              href="/methodology/"
              onClick={closeAll}
              className="rounded-lg px-3 py-2.5 hover:bg-slate-50"
            >
              How We Rank Plumbers
            </Link>
            <Link
              href="/about/"
              onClick={closeAll}
              className="rounded-lg px-3 py-2.5 hover:bg-slate-50"
            >
              About &amp; Contact
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
