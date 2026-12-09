"use client";

import { useState } from "react";
import {
  BreakdownBar,
  DashboardActions,
  KpiCard,
  Money,
  NumberInput,
} from "./CalculatorPrimitives";

const REFERENCE_ROWS = [
  { markup: 25, margin: 20.0 },
  { markup: 50, margin: 33.3 },
  { markup: 75, margin: 42.9 },
  { markup: 100, margin: 50.0 },
  { markup: 150, margin: 60.0 },
  { markup: 200, margin: 66.7 },
];

export default function ProfitMarginCalc() {
  const [mode, setMode] = useState<"margin" | "markup">("margin");
  const [cost, setCost] = useState(450);
  const [percent, setPercent] = useState(55);

  const clampedPct = mode === "margin" ? Math.min(95, Math.max(0, percent)) : Math.max(0, percent);

  const sellPrice =
    mode === "margin" ? cost / Math.max(0.01, 1 - clampedPct / 100) : cost * (1 + clampedPct / 100);
  const profit = sellPrice - cost;
  const trueMargin = sellPrice > 0 ? (profit / sellPrice) * 100 : 0;
  const trueMarkup = cost > 0 ? (profit / cost) * 100 : 0;

  const healthLabel =
    trueMargin >= 50
      ? "Healthy plumbing service margin (50%+)"
      : trueMargin >= 40
        ? "Moderate — tight for truck overhead"
        : "Low — risk of losing money after overhead";

  const reset = () => {
    setMode("margin");
    setCost(450);
    setPercent(55);
  };

  const summary = `Plumbing Margin vs Markup:
- Job Cost: ${Money(cost)}
- Customer Price: ${Money(sellPrice)}
- Gross Profit: ${Money(profit)}
- Gross Margin: ${trueMargin.toFixed(1)}% | Markup: ${trueMarkup.toFixed(1)}%`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-semibold text-slate-900">Calculate by</h2>
        <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("margin");
              setPercent(55);
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "margin" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600"
            }`}
          >
            Target Margin %
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("markup");
              setPercent(100);
            }}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === "markup" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600"
            }`}
          >
            Markup %
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <NumberInput
            id="pm-cost"
            label="Total Direct Job Cost (Parts + Tech Labor)"
            value={cost}
            onChange={setCost}
            prefix="$"
            max={10000}
            step={25}
            slider
          />
          <NumberInput
            id="pm-pct"
            label={mode === "margin" ? "Desired Gross Profit Margin" : "Desired Markup Percentage"}
            value={percent}
            onChange={setPercent}
            min={0}
            max={mode === "margin" ? 85 : 300}
            step={1}
            suffix="%"
            slider
          />
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Quick Cheat Sheet
          </h3>
          <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
            {REFERENCE_ROWS.map((r) => (
              <div key={r.markup} className="flex justify-between py-0.5 text-slate-600">
                <span>{r.markup}% markup</span>
                <span className="font-semibold text-slate-900">{r.margin}% margin</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Pricing Breakdown
            </p>
            <p className="text-sm text-slate-500">{healthLabel}</p>
          </div>
          <DashboardActions summaryText={summary} onReset={reset} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label="Customer Selling Price"
            value={Money(sellPrice)}
            subtext={`Direct cost: ${Money(cost)}`}
            accent="blue"
          />
          <KpiCard
            label="Gross Profit Dollars"
            value={Money(profit)}
            subtext="Before fixed shop overhead"
            accent="emerald"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label="True Gross Profit Margin"
            value={`${trueMargin.toFixed(1)}%`}
            subtext="Profit ÷ Selling Price"
            accent={trueMargin >= 50 ? "emerald" : "amber"}
          />
          <KpiCard
            label="Equivalent Markup"
            value={`${trueMarkup.toFixed(1)}%`}
            subtext="Profit ÷ Job Cost"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Cost vs. Profit Share</h3>
          <div className="mt-4">
            <BreakdownBar
              segments={[
                { label: "Direct Cost", value: cost, color: "bg-slate-400" },
                { label: "Gross Profit", value: profit, color: "bg-emerald-500" },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
