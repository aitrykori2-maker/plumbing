"use client";

import { useState } from "react";
import {
  BreakdownBar,
  DashboardActions,
  KpiCard,
  Money,
  NumberInput,
} from "./CalculatorPrimitives";

const DEFAULTS = {
  laborRate: 135,
  jobHours: 2.5,
  partsCost: 185,
  partsMarkup: 65,
  dispatchFee: 69,
};

export default function FlatRateCalc() {
  const [laborRate, setLaborRate] = useState(DEFAULTS.laborRate);
  const [jobHours, setJobHours] = useState(DEFAULTS.jobHours);
  const [partsCost, setPartsCost] = useState(DEFAULTS.partsCost);
  const [partsMarkup, setPartsMarkup] = useState(DEFAULTS.partsMarkup);
  const [dispatchFee, setDispatchFee] = useState(DEFAULTS.dispatchFee);

  const laborPrice = laborRate * jobHours;
  const partsPrice = partsCost * (1 + partsMarkup / 100);
  const goodPrice = laborPrice + partsPrice + dispatchFee;
  const betterPrice = goodPrice * 1.22; // Upgraded parts + 2-yr warranty
  const bestPrice = goodPrice * 1.48; // Premium replacement + 5-yr protection

  const directCost = partsCost + jobHours * (laborRate * 0.42); // est direct tech cost
  const grossProfit = goodPrice - directCost;
  const grossMarginPct = goodPrice > 0 ? (grossProfit / goodPrice) * 100 : 0;

  const reset = () => {
    setLaborRate(DEFAULTS.laborRate);
    setJobHours(DEFAULTS.jobHours);
    setPartsCost(DEFAULTS.partsCost);
    setPartsMarkup(DEFAULTS.partsMarkup);
    setDispatchFee(DEFAULTS.dispatchFee);
  };

  const summary = `Flat-Rate Plumbing Quote:
- Good (Standard): ${Money(goodPrice)}
- Better (Upgraded + 2yr Warranty): ${Money(betterPrice)}
- Best (Premium + 5yr Warranty): ${Money(bestPrice)}
- Est. Gross Margin: ${grossMarginPct.toFixed(1)}%`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <h2 className="font-semibold text-slate-900">Job inputs</h2>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                setLaborRate(135);
                setJobHours(1.5);
                setPartsCost(45);
                setPartsMarkup(80);
                setDispatchFee(69);
              }}
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700"
            >
              Drain Clear
            </button>
            <button
              type="button"
              onClick={() => {
                setLaborRate(145);
                setJobHours(3.5);
                setPartsCost(720);
                setPartsMarkup(55);
                setDispatchFee(0);
              }}
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700"
            >
              Water Heater
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <NumberInput
            id="fr-rate"
            label="Billable Hourly Labor Rate"
            value={laborRate}
            onChange={setLaborRate}
            prefix="$"
            suffix="/hr"
            max={350}
            step={5}
            slider
          />
          <NumberInput
            id="fr-hours"
            label="Standard Task Time"
            value={jobHours}
            onChange={setJobHours}
            min={0.5}
            max={20}
            step={0.5}
            suffix="hrs"
            slider
          />
          <NumberInput
            id="fr-parts"
            label="Direct Parts & Materials Cost"
            value={partsCost}
            onChange={setPartsCost}
            prefix="$"
            max={3000}
            step={25}
            slider
          />
          <NumberInput
            id="fr-markup"
            label="Parts Markup Percentage"
            value={partsMarkup}
            onChange={setPartsMarkup}
            min={0}
            max={200}
            step={5}
            suffix="%"
            slider
          />
          <NumberInput
            id="fr-dispatch"
            label="Dispatch / Trip Fee (optional)"
            value={dispatchFee}
            onChange={setDispatchFee}
            prefix="$"
            min={0}
            max={300}
            step={5}
          />
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Customer Flat-Rate Menu
            </p>
            <p className="text-sm text-slate-500">Ready-to-present Good / Better / Best options</p>
          </div>
          <DashboardActions summaryText={summary} onReset={reset} />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
              Good · Standard
            </span>
            <div className="mt-3 text-2xl font-bold text-slate-900">{Money(goodPrice)}</div>
            <p className="mt-1 text-xs text-slate-500">Standard repair + 1-yr workmanship</p>
          </div>

          <div className="rounded-2xl border-2 border-blue-600 bg-blue-50/40 p-4">
            <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-semibold text-white">
              Better · Most Popular
            </span>
            <div className="mt-3 text-2xl font-bold text-blue-950">{Money(betterPrice)}</div>
            <p className="mt-1 text-xs text-slate-600">Upgraded parts + 2-yr warranty</p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4">
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
              Best · Full Protection
            </span>
            <div className="mt-3 text-2xl font-bold text-slate-900">{Money(bestPrice)}</div>
            <p className="mt-1 text-xs text-slate-600">Commercial-grade + 5-yr coverage</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label="Estimated Gross Profit (Good Tier)"
            value={Money(grossProfit)}
            subtext="After parts & direct tech labor"
            accent="emerald"
          />
          <KpiCard
            label="Estimated Gross Margin"
            value={`${grossMarginPct.toFixed(1)}%`}
            subtext={
              grossMarginPct >= 50
                ? "Healthy target range (50–65%)"
                : "Below 50% target — consider raising rate or markup"
            }
            accent={grossMarginPct >= 50 ? "blue" : "amber"}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Quote price composition</h3>
          <div className="mt-4">
            <BreakdownBar
              segments={[
                { label: "Labor", value: laborPrice, color: "bg-blue-600" },
                { label: "Parts Cost", value: partsCost, color: "bg-slate-400" },
                { label: "Parts Markup", value: partsPrice - partsCost, color: "bg-emerald-500" },
                { label: "Dispatch Fee", value: dispatchFee, color: "bg-amber-500" },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
