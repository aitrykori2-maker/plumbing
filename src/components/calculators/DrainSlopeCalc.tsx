"use client";

import { useState } from "react";
import { DashboardActions, KpiCard, NumberInput } from "./CalculatorPrimitives";

const PIPE_SIZES = [
  { label: '1.5"', inches: 1.5, minInPerFt: 0.25, codeNote: 'IPC/UPC min 1/4" per ft (2.08%)' },
  { label: '2"', inches: 2, minInPerFt: 0.25, codeNote: 'IPC/UPC min 1/4" per ft (2.08%)' },
  { label: '3"', inches: 3, minInPerFt: 0.125, codeNote: 'Min 1/8" per ft (1/4" preferred)' },
  { label: '4"', inches: 4, minInPerFt: 0.125, codeNote: 'IPC/UPC min 1/8" per ft (1.04%)' },
  { label: '6"+', inches: 6, minInPerFt: 0.125, codeNote: 'IPC/UPC min 1/8" per ft (1.04%)' },
];

export default function DrainSlopeCalc() {
  const [pipeIdx, setPipeIdx] = useState(2); // 3" default
  const [runFeet, setRunFeet] = useState(40);
  const [slopeInPerFt, setSlopeInPerFt] = useState(0.25);

  const pipe = PIPE_SIZES[pipeIdx];
  const totalFallInches = runFeet * slopeInPerFt;
  const totalFallFeet = totalFallInches / 12;
  const gradePct = (slopeInPerFt / 12) * 100;

  const isCompliant = slopeInPerFt >= pipe.minInPerFt && slopeInPerFt <= 0.5;
  const statusText =
    slopeInPerFt < pipe.minInPerFt
      ? `Too flat — below ${pipe.minInPerFt}"/ft code minimum for ${pipe.label} pipe`
      : slopeInPerFt > 0.5
        ? "Too steep — water may outrun solids and cause clogs"
        : "Code compliant (IPC / UPC self-scouring flow)";

  const reset = () => {
    setPipeIdx(2);
    setRunFeet(40);
    setSlopeInPerFt(0.25);
  };

  const summary = `Drain Pipe Slope (${pipe.label} pipe, ${runFeet} ft run):
- Slope: ${slopeInPerFt}" per ft (${gradePct.toFixed(2)}% grade)
- Total Vertical Fall: ${totalFallInches.toFixed(2)} inches (${totalFallFeet.toFixed(2)} ft)
- Status: ${statusText}`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-semibold text-slate-900">Pipe &amp; run dimensions</h2>

        <div className="mt-4">
          <span className="text-sm font-medium text-slate-800">Nominal Pipe Diameter</span>
          <div className="mt-2 grid grid-cols-5 gap-1.5">
            {PIPE_SIZES.map((p, i) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setPipeIdx(i);
                  if (slopeInPerFt < p.minInPerFt) setSlopeInPerFt(p.minInPerFt);
                }}
                className={`rounded-xl py-2.5 text-sm font-semibold ring-1 transition ${
                  i === pipeIdx
                    ? "bg-blue-600 text-white ring-blue-600"
                    : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-500">{pipe.codeNote}</p>
        </div>

        <div className="mt-5 space-y-4">
          <NumberInput
            id="ds-run"
            label="Horizontal Pipe Run Length"
            value={runFeet}
            onChange={setRunFeet}
            min={1}
            max={300}
            step={1}
            suffix="ft"
            slider
          />

          <div className="space-y-1.5">
            <span className="text-sm font-medium text-slate-800">Slope (Drop per Foot)</span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: '1/8" / ft', val: 0.125 },
                { label: '1/4" / ft', val: 0.25 },
                { label: '1/2" / ft', val: 0.5 },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setSlopeInPerFt(opt.val)}
                  className={`rounded-xl py-2 text-xs font-semibold ring-1 transition ${
                    slopeInPerFt === opt.val
                      ? "bg-blue-50 text-blue-700 ring-blue-300"
                      : "bg-white text-slate-600 ring-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {opt.label}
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
              IPC / UPC Field Output
            </p>
            <p
              className={`text-sm font-medium ${
                isCompliant ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              {statusText}
            </p>
          </div>
          <DashboardActions summaryText={summary} onReset={reset} />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <KpiCard
            label="Total Vertical Drop"
            value={`${totalFallInches.toFixed(2)}"`}
            subtext={`Over ${runFeet} ft run`}
            accent="blue"
          />
          <KpiCard
            label="Drop in Feet"
            value={`${totalFallFeet.toFixed(2)} ft`}
            subtext={`${Math.floor(totalFallFeet)} ft ${(totalFallInches % 12).toFixed(1)} in`}
          />
          <KpiCard
            label="Slope Grade"
            value={`${gradePct.toFixed(2)}%`}
            subtext={`${slopeInPerFt}" per foot`}
            accent={isCompliant ? "emerald" : "amber"}
          />
        </div>

        {/* Clean visual slope diagram */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900">Visual Grade Preview</h3>
          <svg
            viewBox="0 0 400 110"
            className="mt-3 h-28 w-full"
            role="img"
            aria-label={`Drain pipe sloping ${totalFallInches.toFixed(1)} inches over ${runFeet} feet`}
          >
            {/* Horizontal reference */}
            <line x1="24" y1="24" x2="376" y2="24" stroke="#cbd5e1" strokeDasharray="4 4" />
            {/* Sloped pipe */}
            <line
              x1="24"
              y1="24"
              x2="376"
              y2={Math.min(92, 24 + Math.max(14, gradePct * 14))}
              stroke="#2563eb"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Vertical fall indicator */}
            <line
              x1="376"
              y1="24"
              x2="376"
              y2={Math.min(92, 24 + Math.max(14, gradePct * 14))}
              stroke="#059669"
              strokeWidth="2"
            />
            <text x="200" y="16" textAnchor="middle" className="fill-slate-500 text-[11px]">
              Run: {runFeet} ft
            </text>
            <text x="368" y="104" textAnchor="end" className="fill-emerald-700 text-[11px] font-semibold">
              Fall: {totalFallInches.toFixed(2)}&quot; ({gradePct.toFixed(2)}%)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
