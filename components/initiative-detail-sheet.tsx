"use client";
import { useMemo } from "react";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/status-badge";
import { HoldPhaseBadge } from "@/components/hold-phase-badge";
import { ValueDriverBadge } from "@/components/value-driver-badge";
import { PortcoBadge } from "@/components/portco-badge";
import { RiskTypePill } from "@/components/risk-type-pill";
import { MonthsToExit } from "@/components/months-to-exit";
import { fmtValueAtStake } from "@/lib/utils/format";
import { relativeDate, shortDate, isOverdue, daysFromToday } from "@/lib/utils/dates";
import {
  getPortco,
  getSteerco,
  getTaskForce,
} from "@/lib/data/seed";
import type { Initiative } from "@/lib/data/types";
import { TrendingUp, Target, Calendar, Users, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export function InitiativeDetailSheet({
  initiative,
  open,
  onOpenChange,
}: {
  initiative: Initiative | null;
  open: boolean;
  onOpenChange: (b: boolean) => void;
}) {
  const portco = initiative ? getPortco(initiative.portcoId) : null;
  const steerco = initiative ? getSteerco(initiative.steercoId) : null;
  const taskForce = initiative ? getTaskForce(initiative.taskForceId) : null;

  const milestones = useMemo(() => {
    if (!initiative) return [];
    return [
      ...initiative.pastMilestones.map((m) => ({ ...m, done: true })),
      { ...initiative.nextMilestone, done: false },
    ];
  }, [initiative]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        {initiative && portco && (
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="px-4 sm:px-6 pt-5 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2 mb-2">
                <PortcoBadge portcoId={initiative.portcoId} />
                <ValueDriverBadge driver={initiative.valueDriver} />
                <HoldPhaseBadge phase={portco.holdPhase} />
              </div>
              <SheetTitle className="text-lg leading-snug pr-8">{initiative.name}</SheetTitle>
              <SheetDescription className="mt-1">{portco.name} · Stage: {initiative.stage}</SheetDescription>
              <div className="mt-3 flex items-center gap-3">
                <StatusBadge status={initiative.status} />
                <span className="text-xs text-slate-500">Last update {relativeDate(initiative.lastUpdateDate)}</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto thin-scroll">
              {/* Exit Thesis Link callout */}
              <section className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-4">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-2">
                  <Target className="h-3 w-3" />
                  Exit Thesis Link
                </div>
                <p className="text-sm text-slate-800 leading-snug">{initiative.exitThesisLink}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div>
                    <div className="text-[10px] uppercase tracking-wide text-slate-500">Value at Stake</div>
                    <div className="text-base font-semibold tabular text-slate-900">
                      {fmtValueAtStake(initiative.thesisValueAtStake, initiative.valueAtStakeUnit)}
                    </div>
                  </div>
                  <Separator orientation="vertical" className="h-8 hidden sm:block" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wide text-slate-500">Months to Exit</div>
                    <MonthsToExit months={portco.monthsToExit} size="md" />
                  </div>
                  <Separator orientation="vertical" className="h-8 hidden sm:block" />
                  <div className="min-w-0 flex-1 basis-full sm:basis-auto">
                    <div className="text-[10px] uppercase tracking-wide text-slate-500">Pillar</div>
                    <div className="text-xs font-medium text-slate-800">{initiative.pillar}</div>
                  </div>
                </div>
              </section>

              {/* KPIs */}
              <section className="px-4 sm:px-6 py-4 border-b border-slate-100">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-3">
                  <TrendingUp className="h-3 w-3" />
                  KPIs
                </div>
                <div className="space-y-3">
                  {initiative.kpis.map((k, i) => (
                    <KpiBar key={i} kpi={k} />
                  ))}
                </div>
              </section>

              {/* Governance */}
              <section className="px-4 sm:px-6 py-4 border-b border-slate-100">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-3">
                  <Users className="h-3 w-3" />
                  Governance
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="text-[10px] uppercase text-slate-500 tracking-wide">Steerco</div>
                    <div className="font-medium text-slate-800 mt-0.5">{steerco?.name}</div>
                    <div className="text-slate-500 mt-0.5">
                      {steerco?.cadence} · Next {steerco && shortDate(steerco.nextMeetingDate)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-500 tracking-wide">Task Force</div>
                    <div className="font-medium text-slate-800 mt-0.5">{taskForce?.name ?? "—"}</div>
                    <div className="text-slate-500 mt-0.5">{taskForce?.cadence ?? ""}</div>
                  </div>
                </div>
              </section>

              {/* Latest Update */}
              <section className="px-4 sm:px-6 py-4 border-b border-slate-100">
                <div className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-2">
                  Latest Update · {shortDate(initiative.lastUpdateDate)}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{initiative.latestUpdate}</p>
              </section>

              {/* Risks */}
              {initiative.risks.length > 0 && (
                <section className="px-4 sm:px-6 py-4 border-b border-slate-100">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-3">
                    <AlertTriangle className="h-3 w-3" />
                    Risks
                  </div>
                  <ul className="space-y-2">
                    {initiative.risks.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs">
                        <RiskTypePill type={r.type} className="mt-0.5 shrink-0" />
                        <span className="text-slate-700 leading-snug">{r.description}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Milestones */}
              <section className="px-4 sm:px-6 py-4 border-b border-slate-100">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-3">
                  <Calendar className="h-3 w-3" />
                  Milestone Timeline
                </div>
                <ol className="relative border-l border-slate-200 ml-2 space-y-3">
                  {milestones.map((m, i) => {
                    const overdue = !m.done && isOverdue(m.dueDate);
                    return (
                      <li key={i} className="pl-4 relative">
                        <span
                          className={cn(
                            "absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white",
                            m.done ? "bg-emerald-500" : overdue ? "bg-red-500" : "bg-navy",
                          )}
                        />
                        <div className="flex items-baseline justify-between gap-3">
                          <span className={cn("text-xs", m.done ? "text-slate-500 line-through" : "text-slate-800")}>
                            {m.description}
                          </span>
                          <span className={cn("text-[10px] tabular shrink-0", overdue ? "text-red-700 font-semibold" : "text-slate-500")}>
                            {shortDate(m.dueDate)}
                            {!m.done && (
                              <span className="ml-1 text-slate-400">({relativeDate(m.dueDate)})</span>
                            )}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>

              {/* Owner / Sponsor */}
              <section className="px-4 sm:px-6 py-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <PersonCard label="Initiative Owner" name={initiative.owner.name} title={initiative.owner.title} org={initiative.owner.company} />
                  <PersonCard label="Ares Sponsor" name={initiative.aresSponsor} title="Sponsor" org="Ares" />
                </div>
              </section>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

function KpiBar({ kpi }: { kpi: Initiative["kpis"][number] }) {
  const higher = kpi.higherIsBetter ?? true;
  const lo = Math.min(kpi.baseline, kpi.target);
  const hi = Math.max(kpi.baseline, kpi.target);
  const span = hi - lo || 1;
  const pos = (v: number) => Math.max(0, Math.min(100, ((v - lo) / span) * 100));
  const progress = higher
    ? Math.max(0, Math.min(100, ((kpi.current - kpi.baseline) / (kpi.target - kpi.baseline || 1)) * 100))
    : Math.max(0, Math.min(100, ((kpi.baseline - kpi.current) / (kpi.baseline - kpi.target || 1)) * 100));
  const trackColor =
    progress >= 80 ? "bg-emerald-500" : progress >= 50 ? "bg-amber-500" : "bg-red-500";

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium text-slate-800">{kpi.name}</span>
        <span className="text-xs tabular text-slate-700">
          <span className="text-slate-400">{kpi.baseline}</span>
          <span className="mx-1.5 text-slate-300">→</span>
          <span className="font-semibold">{kpi.current}</span>
          <span className="mx-1.5 text-slate-300">→</span>
          <span className="text-slate-500">{kpi.target}</span>
          <span className="ml-1 text-[10px] text-slate-400">{kpi.unit}</span>
        </span>
      </div>
      <div className="mt-1.5 relative h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
        <div
          className={cn("absolute top-0 left-0 h-full rounded-full", trackColor)}
          style={{ width: `${pos(kpi.current)}%` }}
        />
        <div
          className="absolute top-[-2px] h-[10px] w-0.5 bg-slate-700"
          style={{ left: `${pos(kpi.target)}%` }}
          title="Target"
        />
      </div>
    </div>
  );
}

function PersonCard({ label, name, title, org }: { label: string; name: string; title: string; org?: string }) {
  return (
    <div className="rounded-sm border border-slate-200 px-3 py-2">
      <div className="text-[10px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className="text-xs font-semibold text-slate-900 mt-1">{name}</div>
      <div className="text-[11px] text-slate-500">{title}{org ? ` · ${org}` : ""}</div>
    </div>
  );
}
