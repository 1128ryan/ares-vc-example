"use client";
import { cn } from "@/lib/utils/cn";
import type { HoldPhase } from "@/lib/data/types";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const map: Record<HoldPhase, { border: string; bg: string; text: string; tooltip: string }> = {
  Diagnose: {
    border: "border-l-slate-700",
    bg: "bg-slate-50",
    text: "text-slate-800",
    tooltip: "Months 0-3: 100-day plan, team assessment, control establishment, financial transparency.",
  },
  Stabilize: {
    border: "border-l-amber-500",
    bg: "bg-amber-50",
    text: "text-amber-900",
    tooltip: "Months 3-9: liquidity secured, covenant cured, team in place, operating cadence established.",
  },
  Optimize: {
    border: "border-l-blue-600",
    bg: "bg-blue-50",
    text: "text-blue-900",
    tooltip: "Months 6-24: execute value creation initiatives, EBITDA expansion, working capital release.",
  },
  "Exit-Ready": {
    border: "border-l-emerald-600",
    bg: "bg-emerald-50",
    text: "text-emerald-900",
    tooltip: "Last 6 months: clean financials, management succession, growth narrative, vendor data room.",
  },
};

export function HoldPhaseBadge({ phase, className }: { phase: HoldPhase; className?: string }) {
  const s = map[phase];
  return (
    <Tooltip delayDuration={150}>
      <TooltipTrigger asChild>
        <span
          className={cn(
            "inline-flex items-center border-l-2 pl-1.5 pr-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide leading-tight",
            s.border,
            s.bg,
            s.text,
            className,
          )}
        >
          {phase}
        </span>
      </TooltipTrigger>
      <TooltipContent>{s.tooltip}</TooltipContent>
    </Tooltip>
  );
}
