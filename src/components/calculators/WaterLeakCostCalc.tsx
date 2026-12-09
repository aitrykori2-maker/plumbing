"use client";

import { useState } from "react";
import { DashboardActions, KpiCard, Money, NumberInput } from "./CalculatorPrimitives";

const PRESETS = [
  { label: "Slow Faucet Drip", galPerDay: 8 },
  { label: "Fast Faucet Drip", galPerDay: 30 },
  { label: "Running Toilet", galPerDay: 200 },
  { label: "Severe Toilet / Pipe Leak", galPerDay: 750 },
];

export default function WaterLeakCostCalc() {
  const [galPerDay, setGalPerDay] = useState(200);
  const [ratePer1000, setRatePer1000] = useState(11.5); // Combined US avg water + sewer per 1,000 gal

  const galPerMonth = galPerDay * 30;
  const galPerYear = galPerDay * 365;
  const costPerMonth = (galPerMonth / 1000) * ratePer1000;
  const costPerYear = (galPerYear / 1000) * ratePer1000;
  const typicalRepair = galPerDay <= 30 ? 175 : galPerDay <= 250 ? 225 : 450;
  const paybackMonths = costPerMonth > 0 ? typicalRepair / costPerMonth : 0;

  const reset = () => {
    setGalPerDay(200);
    setRatePer1000(11.5);
  };

  const summary = `Water Leak Waste Summary:
- Estimated Loss: ${galPerDay.toLocaleString("en-US")} gal/day (${galPerMonth.toLocaleString("en-US")} gal/month)
- Monthly Bill Loss: ${Money(costPerMonth)}
- Annual Bill Loss: ${Money(costPerYear)}
- Est. Repair Payback: ~${paybackMonths.toFixed(1)} months`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-semibold text-slate-900">Select leak severity</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setGalPerDay(p.galPerDay)}
              className={`rounded-xl px-3 py-2.5 text-left text-xs font-semibold ring-1 transition ${
                galPerDay === p.galPerDay
                  ? "bg-blue-600 text-white ring-blue-600"
                  : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              <span className="block">{p.label}</span>
              <span className={galPerDay === p.galPerDay ? "text-blue-100" : "text-slate-400"}>
                ~{p.galPerDay} gal/day
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          <NumberInput
            id="wl-gpd"
            label="Estimated Gallons Lost per Day"
            value={galPerDay}
            onChange={setGalPerDay}
            min={1}
            max={2000}
            step={5}
            suffix="gal/day"
            slider
          />
          <NumberInput
            id="wl-rate"
            label="Local Water + Sewer Rate"
            value={ratePer1000}
            onChange={setRatePer1000}
            min={2}
            max={35}
            step={0.5}
            prefix="$"
            suffix="/1k gal"
            hint="US avg: $9–$15"
            slider
          />
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Water &amp; Bill Loss Dashboard
            </p>
            <p className="text-sm text-slate-500">
              Combined water + municipal sewer charges
            </p>
          </div>
          <DashboardActions summaryText={summary} onReset={reset} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label="Wasted Per Year"
            value={Money(costPerYear)}
            subtext={`${galPerYear.toLocaleString("en-US")} gallons / year`}
            accent="amber"
          />
          <KpiCard
            label="Wasted Per Month"
            value={Money(costPerMonth)}
            subtext={`${galPerMonth.toLocaleString("en-US")} gallons / month`}
            accent="blue"
          />
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Repair Payback Insight
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            A typical fix (~{Money(typicalRepair)}) pays for itself in roughly{" "}
            <span className="font-bold text-slate-900">
              {paybackMonths < 1
                ? `${Math.max(1, Math.round(paybackMonths * 30))} days`
                : `${paybackMonths.toFixed(1)} months`}
            </span>{" "}
            — and prevents hidden subfloor, drywall, or foundation water damage.
          </p>
        </div>
      </div>
    </div>
  );
}
