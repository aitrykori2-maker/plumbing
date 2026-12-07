import { ShieldCheck, Star } from "lucide-react";

export default function Rating({
  rating,
  reviewCount,
}: {
  rating: number | null;
  reviewCount: number;
}) {
  if (reviewCount > 0 && rating) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <span className="flex" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.round(rating)
                  ? "fill-amber-500 text-amber-500"
                  : "fill-slate-200 text-slate-200"
              }`}
            />
          ))}
        </span>
        <span className="font-semibold text-slate-900">{rating.toFixed(1)}</span>
        <span className="text-slate-500">({reviewCount.toLocaleString("en-US")} reviews)</span>
        <span className="sr-only">
          {rating} out of 5 stars from {reviewCount} reviews
        </span>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100">
      <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
      Verified Public Listing
    </span>
  );
}
