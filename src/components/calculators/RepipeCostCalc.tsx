"use client";

import { useState } from "react";
import { DashboardActions, KpiCard, Money, NumberInput } from "./CalculatorPrimitives";

export default function RepipeCostCalc() {
  const [sqft, setSqft] = useState(1900);
  const [bathrooms, setBathrooms] = useState(2.5);
  const [stories, setStories] = useState<1 | 2 | 3>(2);
  const [foundation, setFoundation] = useState<"crawlspace" | "slab">("slab");
  const [material, setMaterial] = useState<"pex" | "copper">("pex");

  const storyMult = stories === 1 ? 1.0 : stories === 2 ? 1.18 : 1.32;
  const foundationMult = foundation === "slab" ? 1.15 : 1.0;

  const basePex = (2600 + sqft * 1.45 + bathrooms * 950) * storyMult * foundationMult;
  const baseCopper = basePex * 1.48;

  const activeMid = material === "pex" ? basePex : baseCopper;
  const low = Math.round((activeMid * 0.85) / 100) * 100;
  const high = Math.round((activeMid * 1.18) / 100) * 100;
  const pexSavings = baseCopper - basePex;
  const estDays = sqft <= 1600 && stories === 1 ? "2–3 days" : sqft <= 2800 ? "3–4 days" : "4–6 days";

  const reset = () => {
    setSqft(1900);
    setBathrooms(2.5);
    setStories(2);
    setFoundation("slab");
    setMaterial("pex");
  };

  const summary = `Whole-House Repipe Estimate (${sqft} sq ft, ${bathrooms} bath, ${stories}-story, ${foundation}, ${material.toUpperCase()}):
- Estimated Cost Range: ${Money(low)} – ${Money(high)}
- Typical Timeline: ${estDays}
- PEX-A vs Copper Savings: ~${Money(pexSavings)}`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-semibold text-slate-900">Home specifications</h2>
        <div className="mt-4 space-y-4">
          <NumberInput
            id="rp-sqft"
            label="Home Size"
            value={sqft}
            onChange={setSqft}
            min={600}
            max={6000}
            step={100}
            suffix="sq ft"
            slider
          />
          <NumberInput
            id="rp-baths"
            label="Number of Bathrooms"
            value={bathrooms}
            onChange={setBathrooms}
            min={1}
            max={7}
            step={0.5}
            suffix="baths"
            slider
          />

          <div className="space-y-1.5">
            <span className="text-sm font-medium text-slate-800">Stories</span>
            <div className="grid grid-cols-3 gap-2">
              {([1, 2, 3] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStories(s)}
                  className={`rounded-xl py-2 text-xs font-semibold ring-1 transition ${
                    stories === s
                      ? "bg-blue-600 text-white ring-blue-600"
                      : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {s} {s === 1 ? "Story" : "Stories"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <span className="text-sm font-medium text-slate-800">Foundation</span>
              <div className="grid grid-cols-2 gap-1.5">
                {(["slab", "crawlspace"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFoundation(f)}
                    className={`rounded-xl py-2 text-xs font-semibold capitalize ring-1 transition ${
                      foundation === f
                        ? "bg-blue-600 text-white ring-blue-600"
                        : "bg-white text-slate-700 ring-slate-200"
                    }`}
                  >
                    {f === "crawlspace" ? "Crawl / Bsmt" : "Slab"}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5">
              <span className="text-sm font-medium text-slate-800">Pipe Material</span>
              <div className="grid grid-cols-2 gap-1.5">
                {(["pex", "copper"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMaterial(m)}
                    className={`rounded-xl py-2 text-xs font-semibold uppercase ring-1 transition ${
                      material === m
                        ? "bg-blue-600 text-white ring-blue-600"
                        : "bg-white text-slate-700 ring-slate-200"
                    }`}
                  >
                    {m === "pex" ? "PEX-A" : "Copper"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              2026 Installed Repipe Estimate
            </p>
            <p className="text-sm text-slate-500">
              Includes pipe, fittings, shutoff valves &amp; standard permits
            </p>
          </div>
          <DashboardActions summaryText={summary} onReset={reset} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label={`Estimated ${material === "pex" ? "PEX-A" : "Type L Copper"} Range`}
            value={`${Money(low)} – ${Money(high)}`}
            subtext={`Midpoint: ${Money(activeMid)}`}
            accent="blue"
          />
          <KpiCard
            label="Estimated Timeline"
            value={estDays}
            subtext="Water typically restored each evening"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <KpiCard
            label="PEX-A Midpoint"
            value={Money(basePex)}
            subtext={`Saves ~${Money(pexSavings)} vs. Copper`}
            accent="emerald"
          />
          <KpiCard
            label="Type L Copper Midpoint"
            value={Money(baseCopper)}
            subtext="Higher material & soldering labor"
          />
        </div>
      </div>
    </div>
  );
}
