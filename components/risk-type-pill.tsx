import { cn } from "@/lib/utils/cn";
import type { RiskType } from "@/lib/data/types";

const map: Record<RiskType, string> = {
  Execution: "bg-slate-100 text-slate-700",
  Liquidity: "bg-red-50 text-red-800 border border-red-200",
  Covenant: "bg-red-50 text-red-800 border border-red-200",
  Customer: "bg-amber-50 text-amber-800",
  Talent: "bg-amber-50 text-amber-800",
  Market: "bg-slate-100 text-slate-700",
};

export function RiskTypePill({ type, className }: { type: RiskType; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-1.5 py-0.5 rounded-sm text-[10px] font-medium uppercase tracking-wide leading-none",
        map[type],
        className,
      )}
    >
      {type}
    </span>
  );
}
