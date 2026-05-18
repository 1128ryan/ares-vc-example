import { cn } from "@/lib/utils/cn";

export function MonthsToExit({
  months,
  size = "sm",
  className,
}: {
  months: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const color = months < 6 ? "text-red-700" : months < 12 ? "text-amber-700" : "text-slate-700";
  const sizes = {
    sm: "text-xs",
    md: "text-base",
    lg: "text-2xl font-semibold",
  };
  return (
    <span className={cn("tabular font-semibold", color, sizes[size], className)}>
      {months}
      <span className={cn("ml-0.5 font-normal", size === "lg" ? "text-sm" : "")}>mo</span>
    </span>
  );
}
