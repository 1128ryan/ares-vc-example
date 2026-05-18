import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";
import type { InitiativeStatus } from "@/lib/data/types";

const map: Record<InitiativeStatus, { dot: string; bg: string; text: string }> = {
  "On Track": { dot: "bg-emerald-500", bg: "bg-emerald-50", text: "text-emerald-800" },
  "At Risk": { dot: "bg-amber-500", bg: "bg-amber-50", text: "text-amber-800" },
  "Off Track": { dot: "bg-red-500", bg: "bg-red-50", text: "text-red-800" },
  "Complete": { dot: "bg-slate-400", bg: "bg-slate-100", text: "text-slate-700" },
  "Not Started": { dot: "bg-slate-300", bg: "bg-slate-100", text: "text-slate-600" },
};

export function StatusBadge({ status, className }: { status: InitiativeStatus; className?: string }) {
  const s = map[status];
  return (
    <Badge className={cn(s.bg, s.text, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {status}
    </Badge>
  );
}

export function StatusDot({ status, className }: { status: InitiativeStatus; className?: string }) {
  return <span className={cn("inline-block h-2 w-2 rounded-full", map[status].dot, className)} />;
}
