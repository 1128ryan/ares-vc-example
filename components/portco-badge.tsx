import { cn } from "@/lib/utils/cn";
import { getPortco } from "@/lib/data/seed";

const colorMap: Record<string, string> = {
  meridian: "bg-blue-50 text-blue-900 border-blue-200",
  carta: "bg-rose-50 text-rose-900 border-rose-200",
  vertex: "bg-violet-50 text-violet-900 border-violet-200",
};

export function PortcoBadge({ portcoId, className }: { portcoId: string; className?: string }) {
  const p = getPortco(portcoId);
  if (!p) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center px-1.5 py-0.5 rounded-sm text-[10px] font-medium border leading-none",
        colorMap[portcoId] ?? "bg-slate-50 text-slate-900 border-slate-200",
        className,
      )}
      title={p.name}
    >
      {p.shortName}
    </span>
  );
}
