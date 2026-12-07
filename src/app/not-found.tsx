import Link from "next/link";
import CitySearch from "@/components/CitySearch";

export default function NotFound() {
  return (
    <section className="relative">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="shell relative py-24 text-center sm:py-32">
        <p className="text-sm font-semibold text-blue-600">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          We couldn&rsquo;t find that page
        </h1>
        <p className="mx-auto mt-4 max-w-md text-slate-600">
          Search for your city below to find verified local plumbers across 2,216 US cities.
        </p>
        <div className="mx-auto mt-8 max-w-md">
          <CitySearch variant="compact" />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
          <Link
            href="/"
            className="rounded-lg bg-blue-600 px-4 py-2.5 text-white hover:bg-blue-700"
          >
            Go home
          </Link>
          <Link
            href="/plumbing/"
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-slate-700 hover:bg-slate-50"
          >
            Browse US plumbers
          </Link>
          <Link
            href="/calculators/"
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-slate-700 hover:bg-slate-50"
          >
            Plumbing calculators
          </Link>
        </div>
      </div>
    </section>
  );
}
