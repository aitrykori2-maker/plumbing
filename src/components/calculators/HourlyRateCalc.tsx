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
  annualPay: 85000,
  overhead: 24000,
  truckCost: 22000,
  billableHoursPerWeek: 28,
  workingWeeks: 48,
  targetMargin: 20,
};

export default function HourlyRateCalc() {
  const [annualPay, setAnnualPay] = useState(DEFAULTS.annualPay);
  const [overhead, setOverhead] = useState(DEFAULTS.overhead);
  const [truckCost, setTruckCost] = useState(DEFAULTS.truckCost);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(DEFAULTS.billableHoursPerWeek);
  const [workingWeeks, setWorkingWeeks] = useState(DEFAULTS.workingWeeks);
  const [targetMargin, setTargetMargin] = useState(DEFAULTS.targetMargin);

  const totalCost = annualPay + overhead + truckCost;
  const annualBillableHours = Math.max(1, billableHoursPerWeek * workingWeeks);
  const breakEvenRate = totalCost / annualBillableHours;
  const clampedMargin = Math.min(60, Math.max(0, targetMargin)) / 100;
  const recommendedRate = breakEvenRate / (1 - clampedMargin);
  const annualRevenue = recommendedRate * annualBillableHours;
  const annualProfit = annualRevenue - totalCost;
  const monthlyRevenue = annualRevenue / 12;
  const dailyTarget = annualRevenue / Math.max(1, workingWeeks * 5);

  const reset = () => {
    setAnnualPay(DEFAULTS.annualPay);
    setOverhead(DEFAULTS.overhead);
    setTruckCost(DEFAULTS.truckCost);
    setBillableHoursPerWeek(DEFAULTS.billableHoursPerWeek);
    setWorkingWeeks(DEFAULTS.workingWeeks);
    setTargetMargin(DEFAULTS.targetMargin);
  };

  const applyPreset = (p: typeof DEFAULTS) => {
    setAnnualPay(p.annualPay);
    setOverhead(p.overhead);
    setTruckCost(p.truckCost);
    setBillableHoursPerWeek(p.billableHoursPerWeek);
    setWorkingWeeks(p.workingWeeks);
    setTargetMargin(p.targetMargin);
  };

  const summary = `Plumber Hourly Rate Summary:
- Recommended Billable Rate: ${Money(recommendedRate)}/hr
- Break-Even Rate: ${Money(breakEvenRate)}/hr
- Annual Revenue Target: ${Money(annualRevenue)} (${Money(monthlyRevenue)}/mo)
- Target Net Profit: ${Money(annualProfit)}/yr (${targetMargin}%)
- Billable Hours: ${annualBillableHours} hrs/yr`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      {/* Inputs panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">Your annual costs &amp; capacity</h2>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() =>
                applyPreset({
                  annualPay: 78000,
                  overhead: 19000,
                  truckCost: 21000,
                  billableHoursPerWeek: 28,
                  workingWeeks: 48,
                  targetMargin: 18,
                })
              }
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700"
            >
              Solo Van
            </button>
            <button
              type="button"
              onClick={() =>
                applyPreset({
                  annualPay: 105000,
                  overhead: 38000,
                  truckCost: 26000,
                  billableHoursPerWeek: 30,
                  workingWeeks: 49,
                  targetMargin: 22,
                })
              }
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700"
            >
              Senior Tech
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <NumberInput
            id="annual-pay"
            label="Annual Tech / Owner Pay + Benefits"
            value={annualPay}
            onChange={setAnnualPay}
            prefix="$"
            step={1000}
            max={250000}
            slider
          />
          <NumberInput
            id="overhead"
            label="Annual Overhead (Insurance, Software, Ads)"
            value={overhead}
            onChange={setOverhead}
            prefix="$"
            step={1000}
            max={150000}
            slider
          />
          <NumberInput
            id="truck-cost"
            label="Annual Truck, Fuel & Maintenance"
            value={truckCost}
            onChange={setTruckCost}
            prefix="$"
            step={500}
            max={60000}
            slider
          />
          <div className="grid grid-cols-2 gap-3">
            <NumberInput
              id="billable-hrs"
              label="Billable Hrs / Wk"
              value={billableHoursPerWeek}
              onChange={setBillableHoursPerWeek}
              min={5}
              max={60}
              suffix="hrs"
            />
            <NumberInput
              id="work-weeks"
              label="Working Weeks / Yr"
              value={workingWeeks}
              onChange={setWorkingWeeks}
              min={20}
              max={52}
              suffix="wks"
            />
          </div>
          <NumberInput
            id="net-margin"
            label="Target Net Profit Margin"
            value={targetMargin}
            onChange={setTargetMargin}
            min={0}
            max={50}
            suffix="%"
            hint="Industry target: 15–25%"
            slider
          />
        </div>
      </div>

      {/* Live dashboard output */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Live Rate Dashboard
            </p>
            <p className="text-sm text-slate-500">
              Based on {annualBillableHours.toLocaleString("en-US")} billable hours / year
            </p>
          </div>
          <DashboardActions summaryText={summary} onReset={reset} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label="Recommended Billable Hourly Rate"
            value={`${Money(recommendedRate)}/hr`}
            subtext={`Includes ${targetMargin}% net profit margin`}
            accent="blue"
          />
          <KpiCard
            label="Break-Even Hourly Rate"
            value={`${Money(breakEvenRate)}/hr`}
            subtext="Minimum rate to cover costs ($0 profit)"
            accent="default"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <KpiCard
            label="Daily Truck Target"
            value={Money(dailyTarget)}
            subtext="Per 5-day workweek"
          />
          <KpiCard
            label="Monthly Revenue Goal"
            value={Money(monthlyRevenue)}
            subtext={`${Money(annualRevenue)} / year`}
          />
          <KpiCard
            label="Projected Net Profit"
            value={Money(annualProfit)}
            subtext="After all expenses"
            accent="emerald"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Where every billed dollar goes</h3>
          <div className="mt-4">
            <BreakdownBar
              segments={[
                { label: "Labor & Pay", value: annualPay, color: "bg-blue-600" },
                { label: "Overhead", value: overhead, color: "bg-slate-500" },
                { label: "Truck & Fuel", value: truckCost, color: "bg-amber-500" },
                { label: "Net Profit", value: annualProfit, color: "bg-emerald-500" },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
