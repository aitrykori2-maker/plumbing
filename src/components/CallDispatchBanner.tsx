import { CheckCircle2, Clock, PhoneCall, ShieldCheck } from "lucide-react";
import { CALL_TRACKING, getTrackingPhone } from "@/lib/call-tracking";
import { telHref } from "@/lib/format";

interface Props {
  headline: string;
  subheadline: string;
  serviceSlug?: string;
  urgencyBadge?: string;
  stickyMobileLabel?: string;
}

export default function CallDispatchBanner({
  headline,
  subheadline,
  serviceSlug,
  urgencyBadge = "24/7 Live Dispatch",
  stickyMobileLabel,
}: Props) {
  if (!CALL_TRACKING.enabled) return null;

  const phone = getTrackingPhone(serviceSlug);
  const href = telHref(phone);

  return (
    <>
      <div className="mt-6 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/90 via-white to-slate-50 p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {urgencyBadge}
            </div>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              {headline}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{subheadline}</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600">
              <li className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-blue-600" aria-hidden /> Same-day &amp; 24/7
                response
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> Licensed local
                pros
              </li>
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden /> No obligation
                estimate
              </li>
            </ul>
          </div>

          <div className="flex shrink-0 flex-col items-stretch sm:items-start lg:items-end">
            <a
              href={href}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <PhoneCall className="h-5 w-5" aria-hidden />
              <span>Call {phone}</span>
            </a>
            <p className="mt-2 text-center text-[11px] text-slate-500 lg:text-right">
              {CALL_TRACKING.disclosure}
            </p>
          </div>
        </div>
      </div>

      {/* Sticky mobile bottom tap-to-call bar: icon + phone number only */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.2)] backdrop-blur md:hidden">
        <a
          href={href}
          aria-label={stickyMobileLabel ? `${stickyMobileLabel}: ${phone}` : `Call ${phone}`}
          className="flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-blue-600 px-4 py-3 text-base font-semibold tracking-tight text-white shadow-sm active:bg-blue-700"
        >
          <PhoneCall className="h-4.5 w-4.5 shrink-0" aria-hidden />
          <span>{phone}</span>
        </a>
      </div>
    </>
  );
}
