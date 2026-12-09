const STYLES: Record<number, string> = {
  1: "bg-amber-50 text-amber-700 ring-amber-200",
  2: "bg-slate-100 text-slate-700 ring-slate-300",
  3: "bg-orange-50 text-orange-800 ring-orange-200",
};

export default function RankBadge({ rank }: { rank: number }) {
  return (
    <div
      className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl ring-1 sm:h-14 sm:w-14 ${
        STYLES[rank] ?? "bg-white text-slate-500 ring-slate-200"
      }`}
      aria-label={`Rank ${rank}`}
    >
      <span className="text-[9px] font-medium uppercase leading-none tracking-wider opacity-70 sm:text-[10px]">
        Rank
      </span>
      <span className="mt-0.5 text-base font-semibold leading-none sm:text-xl">#{rank}</span>
    </div>
  );
}
