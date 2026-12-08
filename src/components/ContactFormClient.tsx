"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { SITE } from "@/lib/site";

export default function ContactFormClient() {
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("");
  const [issueType, setIssueType] = useState("Incorrect phone or website");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const issue = params.get("issue");
    const c = params.get("city");
    if (issue) setCompany(issue);
    if (c) setCity(c);
  }, []);

  const subject = `[${SITE.fullName}] ${issueType}${company ? ` — ${company}` : ""}`;
  const body = `Listing / Company: ${company || "N/A"}\nCity / State: ${city || "N/A"}\nRequest Type: ${issueType}\n\nDetails:\n${details || "(Please add details here)"}`;
  const mailto = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${SITE.contactEmail}\nSubject: ${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-biz" className="block text-sm font-medium text-slate-800">
            Plumbing Company Name
          </label>
          <input
            id="c-biz"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Lone Star Plumbing"
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="c-city" className="block text-sm font-medium text-slate-800">
            City &amp; State
          </label>
          <input
            id="c-city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Houston, TX"
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="c-type" className="block text-sm font-medium text-slate-800">
          Request Type
        </label>
        <select
          id="c-type"
          value={issueType}
          onChange={(e) => setIssueType(e.target.value)}
          className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-base text-slate-900 focus:border-blue-600 focus:outline-none sm:text-sm"
        >
          <option>Incorrect phone or website</option>
          <option>Business is closed or not a plumbing company</option>
          <option>Add or claim my licensed plumbing company</option>
          <option>Update operating hours / 24-7 emergency status</option>
          <option>Press, data report, or general inquiry</option>
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="c-details" className="block text-sm font-medium text-slate-800">
          Correction or Message Details
        </label>
        <textarea
          id="c-details"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Include updated phone number, website, state license number, or what needs correction…"
          className="mt-1.5 w-full rounded-xl border border-slate-200 p-3.5 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={mailto}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Mail className="h-4 w-4" aria-hidden /> Open in Email App
        </a>
        <button
          type="button"
          onClick={copyMessage}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" aria-hidden /> Copied Message
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-slate-400" aria-hidden /> Copy Message
            </>
          )}
        </button>
      </div>
    </div>
  );
}
