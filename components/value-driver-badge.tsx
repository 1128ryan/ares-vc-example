import { cn } from "@/lib/utils/cn";
import type { ValueDriver } from "@/lib/data/types";

const map: Record<ValueDriver, string> = {
  Revenue: "bg-indigo-50 text-indigo-800",
  Cost: "bg-stone-100 text-stone-800",
  "Working Capital": "bg-cyan-50 text-cyan-800",
  "Tech & AI": "bg-violet-50 text-violet-800",
  "Org & Talent": "bg-rose-50 text-rose-800",
  "Capital Structure": "bg-zinc-100 text-zinc-800",
};

export function ValueDriverBadge({ driver, className }: { driver: ValueDriver; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-1.5 py-0.5 rounded-sm text-[10px] font-medium leading-none",
        map[driver],
        className,
      )}
    >
      {driver}
    </span>
  );
}
