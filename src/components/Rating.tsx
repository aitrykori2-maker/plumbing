import { CheckCircle2, Clock, Star } from "lucide-react";

export default function Rating({
  rating,
  reviewCount,
  phone,
  website,
  openingHours,
}: {
  rating: number | null;
  reviewCount: number;
  phone?: string | null;
  website?: string | null;
  openingHours?: string | null;
}) {
  const is247 = Boolean(openingHours && /24\/7|24\s*hours/i.test(openingHours));

  return (
    <div className="flex flex-wrap items-center gap-2">
      {reviewCount > 0 && rating ? (
        <div className="flex items-center gap-1.5 text-sm">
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
        </div>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
          {phone && website
            ? "Direct Phone & Website"
            : phone
              ? "Direct Phone Listed"
              : "Public Business Record"}
        </span>
      )}

      {is247 && (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
          <Clock className="h-3 w-3" aria-hidden />
          Open 24/7
        </span>
      )}
    </div>
  );
}
