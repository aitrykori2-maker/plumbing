"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { DashboardActions, KpiCard, Money } from "./CalculatorPrimitives";

const JOBS = [
  {
    id: "burst-pipe",
    name: "Burst Pipe / Emergency Leak Repair",
    low: 225,
    high: 750,
    guideSlug: "copper-pinhole-leaks-and-pipe-deterioration",
    factors: "Pipe accessibility (open basement vs. behind drywall/slab) and pipe material.",
  },
  {
    id: "drain-cleaning",
    name: "Drain Cleaning / Hydro Jetting",
    low: 125,
    high: 450,
    guideSlug: "kitchen-drain-grease-blockages",
    factors: "Simple sink snake ($125–$225) vs. main-line hydro jetting ($350–$600).",
  },
  {
    id: "water-heater",
    name: "Water Heater Replacement (Tank)",
    low: 1200,
    high: 2800,
    guideSlug: "water-heater-leak-assessment",
    factors: "40 vs. 50 gal capacity, gas venting/pan upgrades, and expansion tank.",
  },
  {
    id: "tankless",
    name: "Tankless Water Heater Installation",
    low: 2400,
    high: 5200,
    guideSlug: "tankless-water-heater-installation-and-replacement",
    factors: "Gas line upsizing, stainless venting, condensate line, and permit fees.",
  },
  {
    id: "slab-leak",
    name: "Slab Leak Detection & Repair",
    low: 600,
    high: 3500,
    guideSlug: "slab-leak-detection-and-repair",
    factors: "Spot access through concrete vs. overhead PEX reroute of the hot line.",
  },
  {
    id: "trenchless-sewer",
    name: "Trenchless Sewer Line Repair",
    low: 3500,
    high: 11500,
    guideSlug: "trenchless-sewer-repair-choices",
    factors: "Total linear feet, CIPP lining vs. pipe bursting, and depth of main line.",
  },
  {
    id: "gas-line",
    name: "Gas Line Leak Repair / New Hookup",
    low: 275,
    high: 1600,
    guideSlug: "gas-lines-for-household-equipment",
    factors: "Run length, BTU load, pressure testing, and municipal gas inspection.",
  },
  {
    id: "sewage-pump",
    name: "Sewage Ejector Pump Replacement",
    low: 450,
    high: 1500,
    guideSlug: "basement-bathroom-sewage-ejector-pumps",
    factors: "Cast-iron 1/2 HP pump quality, check valve replacement, and basin seal.",
  },
];

export default function PlumbingCostCalc() {
  const [jobId, setJobId] = useState(JOBS[0].id);
  const [urgency, setUrgency] = useState<"standard" | "emergency">("standard");
  const [region, setRegion] = useState<"low" | "avg" | "high">("avg");

  const job = JOBS.find((j) => j.id === jobId) ?? JOBS[0];
  const urgMult = urgency === "emergency" ? 1.4 : 1.0;
  const regMult = region === "low" ? 0.88 : region === "high" ? 1.22 : 1.0;

  const estLow = Math.round((job.low * urgMult * regMult) / 5) * 5;
  const estHigh = Math.round((job.high * urgMult * regMult) / 5) * 5;
  const estMid = Math.round(((estLow + estHigh) / 2) / 5) * 5;

  const reset = () => {
    setJobId(JOBS[0].id);
    setUrgency("standard");
    setRegion("avg");
  };

  const summary = `Plumbing Repair Cost Estimate (${job.name}):
- Timing: ${urgency === "emergency" ? "24/7 Emergency" : "Standard Weekday"}
- Estimated Range: ${Money(estLow)} – ${Money(estHigh)} (typical: ${Money(estMid)})`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-semibold text-slate-900">Select your plumbing job</h2>
        <div className="mt-3 space-y-1.5">
          {JOBS.map((j) => (
            <button
              key={j.id}
              type="button"
              onClick={() => setJobId(j.id)}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium ring-1 transition ${
                j.id === jobId
                  ? "bg-blue-600 text-white ring-blue-600"
                  : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              <span className="truncate pr-2">{j.name}</span>
              <span
                className={`shrink-0 text-xs tabular-nums ${
                  j.id === jobId ? "text-blue-100" : "text-slate-400"
                }`}
              >
                ${j.low}–${j.high}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Timing
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setUrgency("standard")}
                className={`rounded-lg py-2 text-xs font-semibold ring-1 ${
                  urgency === "standard"
                    ? "bg-blue-600 text-white ring-blue-600"
                    : "bg-white text-slate-600 ring-slate-200"
                }`}
              >
                Standard
              </button>
              <button
                type="button"
                onClick={() => setUrgency("emergency")}
                className={`rounded-lg py-2 text-xs font-semibold ring-1 ${
                  urgency === "emergency"
                    ? "bg-amber-600 text-white ring-amber-600"
                    : "bg-white text-slate-600 ring-slate-200"
                }`}
              >
                24/7 Urgent
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Metro Cost
            </span>
            <div className="grid grid-cols-3 gap-1">
              {(["low", "avg", "high"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(r)}
                  className={`rounded-lg py-2 text-xs font-semibold capitalize ring-1 ${
                    region === r
                      ? "bg-blue-600 text-white ring-blue-600"
                      : "bg-white text-slate-600 ring-slate-200"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              2026 Price Estimate
            </p>
            <p className="text-sm font-medium text-slate-700">{job.name}</p>
          </div>
          <DashboardActions summaryText={summary} onReset={reset} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label="Estimated Price Range"
            value={`${Money(estLow)} – ${Money(estHigh)}`}
            subtext={
              urgency === "emergency"
                ? "Includes ~40% after-hours / emergency dispatch"
                : "Standard weekday scheduling"
            }
            accent="blue"
          />
          <KpiCard
            label="Typical National Midpoint"
            value={Money(estMid)}
            subtext="Labor + standard parts included"
            accent="emerald"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">What drives the final price</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{job.factors}</p>
          <Link
            href={`/plumbing/services/${job.guideSlug}/`}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Read full troubleshooting &amp; hiring guide{" "}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
