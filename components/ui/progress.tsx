import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function Progress({
  value,
  className,
  indicatorClassName,
}: {
  value: number; // 0–100
  className?: string;
  indicatorClassName?: string;
}) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-slate-200", className)}>
      <div
        className={cn("h-full bg-navy transition-all", indicatorClassName)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
