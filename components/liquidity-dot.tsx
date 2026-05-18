import { cn } from "@/lib/utils/cn";
import type { LiquidityFlag } from "@/lib/data/types";

const map: Record<LiquidityFlag, { dot: string; label: string }> = {
  Healthy: { dot: "bg-emerald-500", label: "Healthy" },
  Watch: { dot: "bg-amber-500", label: "Watch" },
  Tight: { dot: "bg-red-500", label: "Tight" },
};

export function LiquidityDot({ flag, withLabel = false, className }: { flag: LiquidityFlag; withLabel?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs", className)}>
      <span className={cn("h-2 w-2 rounded-full", map[flag].dot)} />
      {withLabel && <span className="font-medium text-slate-700">Liquidity: {map[flag].label}</span>}
    </span>
  );
}
