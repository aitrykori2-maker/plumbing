"use client";

import { useState } from "react";
import { Check, Code2, Copy } from "lucide-react";
import { CURRENT_YEAR, SITE } from "@/lib/site";

export default function BadgeGenerator() {
  const [cityName, setCityName] = useState("Houston");
  const [stateSlug, setStateSlug] = useState("texas");
  const [copied, setCopied] = useState(false);

  const citySlug = cityName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const cleanState = stateSlug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const targetUrl = `${SITE.url}/plumbing/${cleanState || "texas"}/${citySlug || "houston"}/`;
  const embedHtml = `<a href="${targetUrl}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1px solid #cbd5e1;border-radius:10px;background:#ffffff;color:#0f172a;font-family:system-ui,sans-serif;font-size:13px;font-weight:600;text-decoration:none;"><span style="display:inline-block;width:10px;height:10px;border-radius:999px;background:#2563eb;"></span>Listed in ${cityName || "Local"} Plumbing Companies (${CURRENT_YEAR}) · ${SITE.fullName}</a>`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(embedHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <div className="flex items-center gap-2 text-blue-600">
        <Code2 className="h-5 w-5" aria-hidden />
        <h3 className="font-semibold text-slate-900">
          For Listed Plumbing Companies: Free Directory Badge
        </h3>
      </div>
      <p className="mt-2 text-sm text-slate-600">
        Are you listed on {SITE.fullName}? Embed this clean verification badge on your company
        website linking to your city directory page.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="badge-city" className="block text-xs font-medium text-slate-700">
            Your City
          </label>
          <input
            id="badge-city"
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
            className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900"
          />
        </div>
        <div>
          <label htmlFor="badge-state" className="block text-xs font-medium text-slate-700">
            State Name (e.g. texas, california)
          </label>
          <input
            id="badge-state"
            value={stateSlug}
            onChange={(e) => setStateSlug(e.target.value)}
            className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900"
          />
        </div>
      </div>

      {/* Live Preview */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Preview
        </div>
        <div className="mt-2">
          <span className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-900">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
            Listed in {cityName || "Local"} Plumbing Companies ({CURRENT_YEAR}) · {SITE.fullName}
          </span>
        </div>
      </div>

      <div className="mt-3">
        <textarea
          readOnly
          rows={3}
          aria-label="Badge HTML embed code"
          value={embedHtml}
          className="w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs text-slate-700"
        />
        <button
          type="button"
          onClick={copy}
          className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden /> Copied Embed HTML
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden /> Copy Badge HTML
            </>
          )}
        </button>
      </div>
    </div>
  );
}
