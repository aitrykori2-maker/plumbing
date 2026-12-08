"use client";

import { useState } from "react";
import { Check, Code2, Copy, Share2 } from "lucide-react";
import { SITE } from "@/lib/site";

export default function CalculatorEmbedBox({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const pageUrl = `${SITE.url}/calculators/${slug}/`;
  const embedCode = `<iframe src="${pageUrl}" title="${title}" width="100%" height="760" style="border:1px solid #e2e8f0;border-radius:16px;" loading="lazy"></iframe>\n<p style="font-size:12px;color:#64748b;margin-top:6px;">Free tool by <a href="${pageUrl}" target="_blank" rel="noopener">${SITE.fullName}</a></p>`;

  const copyText = async (text: string, which: "embed" | "link") => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "embed") {
        setCopiedEmbed(true);
        setTimeout(() => setCopiedEmbed(false), 2000);
      } else {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Code2 className="h-4.5 w-4.5 text-blue-600" aria-hidden />
          <h2 className="text-sm font-semibold text-slate-900">
            Embed or Share This Calculator Free
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => copyText(pageUrl, "link")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> Link Copied
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5 text-slate-400" aria-hidden /> Copy Share Link
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => copyText(embedCode, "embed")}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            {copiedEmbed ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden /> Embed Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden /> Copy Embed Code
              </>
            )}
          </button>
        </div>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Plumbing blogs, contractor sites, and homeowner guides may embed this calculator free with
        attribution to {SITE.fullName}.
      </p>
      <textarea
        readOnly
        rows={2}
        aria-label="Calculator iframe embed snippet"
        value={embedCode}
        className="mt-3 w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-[11px] text-slate-600"
      />
    </div>
  );
}
