import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function Alert({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "warn" | "destructive" }) {
  const variants = {
    default: "border-slate-200 bg-slate-50 text-slate-700",
    warn: "border-amber-300 bg-amber-50 text-amber-900",
    destructive: "border-red-300 bg-red-50 text-red-900",
  };
  return (
    <div
      className={cn(
        "relative w-full rounded-sm border px-3 py-2 text-xs leading-snug",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
