"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, Calendar, Clock, TrendingUp } from "lucide-react";
import {
  initiatives,
  portcos,
  steercos,
  taskForces,
} from "@/lib/data/seed";
import { usePortfolioFilter, ALL_PORTCOS } from "@/components/portco-selector";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { KpiTile } from "@/components/kpi-tile";
import { StatusBadge, StatusDot } from "@/components/status-badge";
import { HoldPhaseBadge } from "@/components/hold-phase-badge";
import { PortcoBadge } from "@/components/portco-badge";
import { LiquidityDot } from "@/components/liquidity-dot";
import { RiskTypePill } from "@/components/risk-type-pill";
import { MonthsToExit } from "@/components/months-to-exit";
import { InitiativeDetailSheet } from "@/components/initiative-detail-sheet";
import { Progress } from "@/components/ui/progress";
import { fmtMoney, fmtLeverage, fmtValueAtStake } from "@/lib/utils/format";
import { relativeDate, shortDate, daysFromToday, daysAgo, isUpcoming, isStale, isOverdue } from "@/lib/utils/dates";
import { cn } from "@/lib/utils/cn";
import type { Initiative } from "@/lib/data/types";

export default function Dashboard() {
  const portcoFilter = usePortfolioFilter();
  const [selected, setSelected] = useState<Initiative | null>(null);
  const [open, setOpen] = useState(false);

  const filteredInitiatives = useMemo(
    () => initiatives.filter((i) => portcoFilter === ALL_PORTCOS || i.portcoId === portcoFilter),
    [portcoFilter],
  );
  const filteredPortcos = portcoFilter === ALL_PORTCOS ? portcos : portcos.filter((p) => p.id === portcoFilter);
  const filteredSteercos = steercos.filter((s) => portcoFilter === ALL_PORTCOS || s.portcoId === portcoFilter);
  const filteredTaskForces = taskForces.filter((t) => portcoFilter === ALL_PORTCOS || t.portcoId === portcoFilter);

  // KPI math
  const onTrack = filteredInitiatives.filter((i) => i.status === "On Track").length;
  const atRisk = filteredInitiatives.filter((i) => i.status === "At Risk").length;
  const offTrack = filteredInitiatives.filter((i) => i.status === "Off Track").length;
  const inFlight = filteredInitiatives.filter((i) => i.status !== "Complete" && i.status !== "Not Started").length;
  const valueAtStake = filteredInitiatives
    .filter((i) => i.valueAtStakeUnit === "EBITDA $M")
    .reduce((s, i) => s + i.thesisValueAtStake, 0);
  const offTrackInitiatives = filteredInitiatives.filter((i) => i.status === "Off Track");

  // Next governance meeting
  const upcoming = [
    ...filteredSteercos.map((s) => ({ kind: "Steerco", name: s.name, date: s.nextMeetingDate, portcoId: s.portcoId, members: s.members.length, cadence: s.cadence })),
    ...filteredTaskForces.map((t) => ({ kind: "Task Force", name: t.name, date: "2025-11-21", portcoId: t.portcoId, members: t.members.length, cadence: t.cadence })),
  ]
    .filter((u) => daysFromToday(u.date) >= 0)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const nextMeeting = upcoming[0];

  // Needs attention
  const needsAttention = filteredInitiatives.filter((i) => {
    if (i.status === "At Risk" || i.status === "Off Track") return true;
    if (isUpcoming(i.nextMilestone.dueDate, 7) || isOverdue(i.nextMilestone.dueDate)) return true;
    if (isStale(i.lastUpdateDate, 14)) return true;
    return false;
  });

  const onRowClick = (i: Initiative) => {
    setSelected(i);
    setOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Row 1: KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiTile
          label="Initiatives in flight"
          value={<span>{inFlight}</span>}
          sublabel={
            <div className="flex items-center gap-3 mt-2">
              <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /><span className="tabular text-slate-700">{onTrack}</span> on</span>
              <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" /><span className="tabular text-slate-700">{atRisk}</span> risk</span>
              <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-red-500" /><span className="tabular text-slate-700">{offTrack}</span> off</span>
            </div>
          }
        />
        <KpiTile
          label="EBITDA value at stake"
          value={fmtMoney(valueAtStake)}
          sublabel="Run-rate across in-flight initiatives"
        />
        <KpiTile
          label="Initiatives off track"
          value={offTrack}
          emphasis={offTrack > 0 ? "danger" : "default"}
          sublabel={
            offTrackInitiatives.length > 0 ? (
              <div className="space-y-0.5 mt-1.5">
                {offTrackInitiatives.slice(0, 3).map((i) => (
                  <div key={i.id} className="flex items-center gap-1.5 text-[11px] text-slate-600">
                    <PortcoBadge portcoId={i.portcoId} className="text-[9px]" />
                    <span className="truncate">{i.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              "None"
            )
          }
        />
        <KpiTile
          label="Next steerco"
          value={nextMeeting ? shortDate(nextMeeting.date) : "—"}
          sublabel={
            nextMeeting ? (
              <div className="mt-1 flex items-center gap-2">
                <PortcoBadge portcoId={nextMeeting.portcoId} />
                <span className="text-[11px] text-slate-600">in {daysFromToday(nextMeeting.date)} days</span>
              </div>
            ) : (
              "No upcoming meetings"
            )
          }
        />
      </div>

      {/* Row 2: Portco summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredPortcos.map((p) => {
          const port = filteredInitiatives.filter((i) => i.portcoId === p.id);
          const portOn = port.filter((i) => i.status === "On Track").length;
          const portTotal = port.length;
          const pct = portTotal > 0 ? Math.round((portOn / portTotal) * 100) : 0;
          const ebitdaDelta = p.exitTargetEbitda - p.currentEbitda;
          const leverageDelta = p.currentLeverage - p.exitTargetLeverage;
          const elapsedPct = Math.round((p.monthsInHold / p.totalHoldMonths) * 100);

          const borderColor =
            p.liquidityFlag === "Tight" ? "border-red-300 ring-1 ring-red-200" :
            p.liquidityFlag === "Watch" ? "border-amber-300" :
            "border-slate-200";

          return (
            <Card key={p.id} className={cn("flex flex-col", borderColor)}>
              <div className="px-4 pt-4 pb-3">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <Link href={`/companies/${p.id}`} className="text-base font-semibold text-slate-900 hover:text-navy">
                      {p.name}
                    </Link>
                    <div className="text-[11px] text-slate-500 mt-0.5">{p.sector}</div>
                  </div>
                  <HoldPhaseBadge phase={p.holdPhase} />
                </div>

                {/* Hold timeline */}
                <div className="mt-3">
                  <div className="flex items-baseline justify-between mb-1">
                    <div className="flex items-baseline gap-1.5">
                      <MonthsToExit months={p.monthsToExit} size="lg" />
                      <span className="text-[11px] text-slate-500">to exit</span>
                    </div>
                    <span className="text-[10px] text-slate-500 tabular">
                      Month {p.monthsInHold} of {p.totalHoldMonths} · exit {p.exitTargetLabel}
                    </span>
                  </div>
                  <Progress
                    value={elapsedPct}
                    className="h-1"
                    indicatorClassName={p.holdPhase === "Stabilize" ? "bg-amber-500" : "bg-navy"}
                  />
                </div>
              </div>

              <div className="px-4 py-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-[10px] uppercase tracking-wide text-slate-500">EBITDA</div>
                  <div className="mt-0.5 flex items-baseline gap-1 tabular">
                    <span className="font-semibold text-slate-900">{fmtMoney(p.currentEbitda)}</span>
                    <span className="text-slate-400 text-[10px]">→</span>
                    <span className="text-slate-700">{fmtMoney(p.exitTargetEbitda)}</span>
                  </div>
                  <div className="text-[10px] text-slate-500">+{fmtMoney(ebitdaDelta)} to go</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wide text-slate-500">Net leverage</div>
                  <div className="mt-0.5 flex items-baseline gap-1 tabular">
                    <span className="font-semibold text-slate-900">{fmtLeverage(p.currentLeverage)}</span>
                    <span className="text-slate-400 text-[10px]">→</span>
                    <span className="text-slate-700">{fmtLeverage(p.exitTargetLeverage)}</span>
                  </div>
                  <div className="text-[10px] text-slate-500">−{leverageDelta.toFixed(1)} turns to go</div>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
                <LiquidityDot flag={p.liquidityFlag} withLabel />
                <div className="text-xs text-slate-700 tabular">
                  <b>{portOn}</b> / {portTotal} on track <span className="text-slate-400">({pct}%)</span>
                </div>
              </div>

              <div className="px-4 py-2.5 border-t border-slate-100 mt-auto">
                <Link href={`/companies/${p.id}`} className="text-xs font-medium text-navy inline-flex items-center gap-1 hover:underline">
                  Portco detail <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Row 3: Needs Attention + Upcoming Governance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="inline-flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                Needs attention this week
              </CardTitle>
              <span className="text-[11px] text-slate-500 tabular">{needsAttention.length} items</span>
            </div>
          </CardHeader>
          <div className="overflow-x-auto thin-scroll">
            <table className="w-full text-xs">
              <thead className="text-[10px] uppercase tracking-wide text-slate-500 bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Portco</th>
                  <th className="px-3 py-2 text-left font-medium">Initiative</th>
                  <th className="px-3 py-2 text-left font-medium">Status</th>
                  <th className="px-3 py-2 text-right font-medium">$ at Stake</th>
                  <th className="px-3 py-2 text-left font-medium">Owner</th>
                  <th className="px-3 py-2 text-left font-medium">Next Milestone</th>
                  <th className="px-3 py-2 text-left font-medium">Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {needsAttention.map((i) => (
                  <tr key={i.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => onRowClick(i)}>
                    <td className="px-3 py-2"><PortcoBadge portcoId={i.portcoId} /></td>
                    <td className="px-3 py-2 max-w-[260px]">
                      <div className="text-xs font-medium text-slate-900 truncate">{i.name}</div>
                    </td>
                    <td className="px-3 py-2"><StatusBadge status={i.status} /></td>
                    <td className="px-3 py-2 text-right tabular font-semibold text-slate-900">
                      {fmtValueAtStake(i.thesisValueAtStake, i.valueAtStakeUnit)}
                    </td>
                    <td className="px-3 py-2 text-slate-700 truncate max-w-[140px]">{i.owner.name}</td>
                    <td className="px-3 py-2 max-w-[200px]">
                      <div className="text-xs text-slate-800 truncate">{i.nextMilestone.description}</div>
                      <div className={cn("text-[10px]", isOverdue(i.nextMilestone.dueDate) ? "text-red-700 font-semibold" : "text-slate-500")}>
                        {shortDate(i.nextMilestone.dueDate)} · {relativeDate(i.nextMilestone.dueDate)}
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      {i.risks[0] ? <RiskTypePill type={i.risks[0].type} /> : <span className="text-slate-400 text-[10px]">—</span>}
                    </td>
                  </tr>
                ))}
                {needsAttention.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-sm text-slate-500">
                      Nothing flagged for attention.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              Upcoming governance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y divide-slate-100">
              {upcoming.slice(0, 5).map((u, i) => (
                <li key={i} className="px-4 py-3 hover:bg-slate-50">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5">
                      <PortcoBadge portcoId={u.portcoId} />
                      <span className="text-[10px] text-slate-500 uppercase tracking-wide">{u.kind}</span>
                    </div>
                    <span className="text-[11px] tabular text-slate-700 font-semibold">
                      {shortDate(u.date)}
                    </span>
                  </div>
                  <div className="text-xs text-slate-800 leading-snug">{u.name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5 tabular">
                    in {daysFromToday(u.date)} days · {u.members} members · {u.cadence}
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <InitiativeDetailSheet initiative={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
}
