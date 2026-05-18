import { cn } from "@/lib/utils/cn";

export function KpiTile({
  label,
  value,
  sublabel,
  emphasis = "default",
  children,
  className,
}: {
  label: string;
  value: React.ReactNode;
  sublabel?: React.ReactNode;
  emphasis?: "default" | "danger" | "muted";
  children?: React.ReactNode;
  className?: string;
}) {
  const colors = {
    default: "text-slate-900",
    danger: "text-red-700",
    muted: "text-slate-500",
  };
  return (
    <div className={cn("rounded-md border border-slate-200 bg-white px-4 py-3", className)}>
      <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500">{label}</div>
      <div className={cn("mt-1 text-2xl font-semibold tabular leading-tight", colors[emphasis])}>{value}</div>
      {sublabel && <div className="mt-1 text-[11px] text-slate-500 leading-tight">{sublabel}</div>}
      {children}
    </div>
  );
}
