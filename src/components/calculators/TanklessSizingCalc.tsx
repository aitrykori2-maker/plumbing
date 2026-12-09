"use client";

import { useState } from "react";
import { DashboardActions, KpiCard, NumberInput } from "./CalculatorPrimitives";

const ZONES = [
  { label: "Northern US (42°F winter)", temp: 42 },
  { label: "Mid-US (52°F winter)", temp: 52 },
  { label: "Southern US (62°F winter)", temp: 62 },
  { label: "Deep South / FL (70°F)", temp: 70 },
];

const FIXTURES = [
  { key: "showers", label: "Simultaneous Showers", gpm: 2.2, defaultQty: 2, max: 5 },
  { key: "faucets", label: "Bathroom / Kitchen Faucets", gpm: 1.5, defaultQty: 1, max: 5 },
  { key: "dishwasher", label: "Dishwasher", gpm: 1.5, defaultQty: 1, max: 2 },
  { key: "washer", label: "Washing Machine", gpm: 2.0, defaultQty: 0, max: 2 },
] as const;

export default function TanklessSizingCalc() {
  const [zoneIdx, setZoneIdx] = useState(1);
  const [targetTemp, setTargetTemp] = useState(120);
  const [counts, setCounts] = useState<Record<string, number>>({
    showers: 2,
    faucets: 1,
    dishwasher: 1,
    washer: 0,
  });

  const inletTemp = ZONES[zoneIdx].temp;
  const tempRise = Math.max(20, targetTemp - inletTemp);
  const totalGpm = FIXTURES.reduce((sum, f) => sum + (counts[f.key] ?? 0) * f.gpm, 0);

  // Formula: BTU/hr = GPM * 500 * TempRise / 0.92 (condensing gas efficiency)
  const requiredBtu = Math.round((totalGpm * 500 * tempRise) / 0.92);
  // Formula: Electric kW = (GPM * TempRise) / 6.83
  const requiredKw = (totalGpm * tempRise) / 6.83;

  const recommendation =
    requiredBtu <= 150000
      ? "150,000–160,000 BTU Gas Condensing Unit (Mid-Size)"
      : requiredBtu <= 199000
        ? "180,000–199,000 BTU Gas Condensing Unit (Whole-House)"
        : "Dual Cascaded 199,000 BTU Gas Units (Large Home)";

  const reset = () => {
    setZoneIdx(1);
    setTargetTemp(120);
    setCounts({ showers: 2, faucets: 1, dishwasher: 1, washer: 0 });
  };

  const summary = `Tankless Water Heater Sizing:
- Peak Flow Demand: ${totalGpm.toFixed(1)} GPM
- Temperature Rise: ${tempRise}°F (${inletTemp}°F → ${targetTemp}°F)
- Required Gas Input: ${requiredBtu.toLocaleString("en-US")} BTU/hr
- Electric Equivalent: ${requiredKw.toFixed(1)} kW
- Recommendation: ${recommendation}`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-semibold text-slate-900">Your home &amp; peak demand</h2>

        <div className="mt-4 space-y-2">
          <span className="text-sm font-medium text-slate-800">US Climate / Groundwater Temp</span>
          <div className="grid grid-cols-2 gap-2">
            {ZONES.map((z, i) => (
              <button
                key={z.label}
                type="button"
                onClick={() => setZoneIdx(i)}
                className={`rounded-xl px-3 py-2 text-left text-xs font-semibold ring-1 transition ${
                  i === zoneIdx
                    ? "bg-blue-600 text-white ring-blue-600"
                    : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <NumberInput
            id="tw-temp"
            label="Desired Hot Water Temp"
            value={targetTemp}
            onChange={setTargetTemp}
            min={105}
            max={135}
            suffix="°F"
            hint="Standard: 120°F"
            slider
          />
        </div>

        <div className="mt-5 space-y-3">
          <span className="text-sm font-medium text-slate-800">
            Fixtures running at the same time
          </span>
          {FIXTURES.map((f) => {
            const qty = counts[f.key] ?? 0;
            return (
              <div
                key={f.key}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5"
              >
                <div>
                  <div className="text-sm font-medium text-slate-800">{f.label}</div>
                  <div className="text-xs text-slate-400">{f.gpm} GPM each</div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Decrease ${f.label}`}
                    onClick={() => setCounts((c) => ({ ...c, [f.key]: Math.max(0, qty - 1) }))}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm font-semibold tabular-nums text-slate-900">
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${f.label}`}
                    onClick={() => setCounts((c) => ({ ...c, [f.key]: Math.min(f.max, qty + 1) }))}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-sm font-bold text-slate-700 hover:bg-slate-50"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Recommended Tankless Size
            </p>
            <p className="text-sm font-medium text-slate-700">{recommendation}</p>
          </div>
          <DashboardActions summaryText={summary} onReset={reset} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label="Required Peak Flow Rate"
            value={`${totalGpm.toFixed(1)} GPM`}
            subtext={`At ${tempRise}°F temperature rise`}
            accent="blue"
          />
          <KpiCard
            label="Required Gas Capacity"
            value={`${(requiredBtu / 1000).toFixed(0)}k BTU`}
            subtext={`${requiredBtu.toLocaleString("en-US")} BTU/hr (92% AFUE)`}
            accent="emerald"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label="Electric Tankless Equivalent"
            value={`${requiredKw.toFixed(1)} kW`}
            subtext={
              requiredKw > 27
                ? "May require 200A–300A panel upgrade — gas strongly advised"
                : "Feasible with adequate 240V breaker capacity"
            }
            accent={requiredKw > 27 ? "amber" : "default"}
          />
          <KpiCard
            label="Temperature Rise Needed"
            value={`${tempRise}°F`}
            subtext={`${inletTemp}°F inlet → ${targetTemp}°F tap`}
          />
        </div>
      </div>
    </div>
  );
}
