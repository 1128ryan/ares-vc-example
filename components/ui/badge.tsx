import * as React from "react";
import { cn } from "@/lib/utils/cn";

export function Badge({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide leading-none",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
