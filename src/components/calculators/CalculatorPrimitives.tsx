"use client";

import { useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";

export function Money(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n >= 1000 ? 0 : 2,
  }).format(Number.isFinite(n) ? n : 0);
}

export function NumberInput({
  id,
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  prefix,
  suffix,
  hint,
  slider,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  hint?: string;
  slider?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-slate-800">
          {label}
        </label>
        {hint && <span className="text-xs text-slate-400">{hint}</span>}
      </div>
      <div className="relative flex items-center">
        {prefix && (
          <span className="pointer-events-none absolute left-3 text-sm font-medium text-slate-400">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isNaN(value) ? "" : value}
          onChange={(e) => {
            const parsed = parseFloat(e.target.value);
            onChange(Number.isNaN(parsed) ? 0 : parsed);
          }}
          className={`h-11 w-full rounded-xl border border-slate-200 bg-white text-base font-medium text-slate-900 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm ${
            prefix ? "pl-8" : "pl-3.5"
          } ${suffix ? "pr-14" : "pr-3.5"}`}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 text-xs font-medium text-slate-400">
            {suffix}
          </span>
        )}
      </div>
      {slider && max !== undefined && (
        <input
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={Math.min(max, Math.max(min, value || 0))}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-blue-600"
        />
      )}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  subtext,
  accent = "default",
}: {
  label: string;
  value: string;
  subtext?: string;
  accent?: "blue" | "emerald" | "amber" | "default";
}) {
  const styles = {
    blue: "border-blue-200 bg-blue-50/60 text-blue-950",
    emerald: "border-emerald-200 bg-emerald-50/60 text-emerald-950",
    amber: "border-amber-200 bg-amber-50/60 text-amber-950",
    default: "border-slate-200 bg-white text-slate-900",
  }[accent];

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 ${styles}`}>
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">{value}</div>
      {subtext && <div className="mt-1 text-xs text-slate-500">{subtext}</div>}
    </div>
  );
}

export function DashboardActions({
  summaryText,
  onReset,
}: {
  summaryText: string;
  onReset: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden /> Copy Results
          </>
        )}
      </button>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
      >
        <RotateCcw className="h-3.5 w-3.5 text-slate-400" aria-hidden /> Reset
      </button>
    </div>
  );
}

export function BreakdownBar({
  segments,
}: {
  segments: { label: string; value: number; color: string }[];
}) {
  const total = segments.reduce((s, seg) => s + Math.max(0, seg.value), 0) || 1;
  return (
    <div className="space-y-2.5">
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
        {segments.map((seg) => {
          const pct = Math.max(0, (seg.value / total) * 100);
          if (pct <= 0) return null;
          return (
            <div
              key={seg.label}
              style={{ width: `${pct}%` }}
              className={`${seg.color} transition-all duration-300`}
              title={`${seg.label}: ${pct.toFixed(1)}%`}
            />
          );
        })}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
        {segments.map((seg) => {
          const pct = Math.max(0, (seg.value / total) * 100);
          return (
            <div key={seg.label} className="inline-flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${seg.color}`} />
              <span className="font-medium text-slate-700">{seg.label}</span>
              <span className="tabular-nums text-slate-400">{pct.toFixed(0)}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
