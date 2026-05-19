"use client";
import { useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Users } from "lucide-react";
import {
  getPortco,
  getCapStruct,
  getExitBridge,
  initiativesByPortco,
  steercos,
  taskForces,
} from "@/lib/data/seed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KpiTile } from "@/components/kpi-tile";
import { HoldPhaseBadge } from "@/components/hold-phase-badge";
import { CapStructCard } from "@/components/cap-struct-card";
import { ExitBridgeChart } from "@/components/exit-bridge-chart";
import { StatusDot, StatusBadge } from "@/components/status-badge";
import { InitiativeTable } from "@/components/initiative-table";
import { InitiativeDetailSheet } from "@/components/initiative-detail-sheet";
import { Progress } from "@/components/ui/progress";
import { fmtMoney, fmtLeverage, fmtMoic } from "@/lib/utils/format";
import { shortDate, relativeDate } from "@/lib/utils/dates";
import { MonthsToExit } from "@/components/months-to-exit";
import type { Initiative } from "@/lib/data/types";

export default function CompanyPage({ params }: { params: { id: string } }) {
  const portco = getPortco(params.id);
  if (!portco) notFound();
  const capStruct = getCapStruct(portco.id)!;
  const bridge = getExitBridge(portco.id)!;
  const inits = initiativesByPortco(portco.id);
  const steerco = steercos.find((s) => s.portcoId === portco.id);
  const portTaskForces = taskForces.filter((t) => t.portcoId === portco.id);

  const [selected, setSelected] = useState<Initiative | null>(null);
  const [open, setOpen] = useState(false);
  const onRowClick = (i: Initiative) => {
    setSelected(i);
    setOpen(true);
  };

  const elapsedPct = Math.round((portco.monthsInHold / portco.totalHoldMonths) * 100);

  return (
    <div className="space-y-6">
      <div>
        <Link href="/companies" className="text-xs text-slate-500 hover:text-navy inline-flex items-center gap-1">
          <ArrowLeft className="h-3 w-3" /> All companies
        </Link>
      </div>

      {/* Header block */}
      <Card>
        <CardContent className="py-5">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <HoldPhaseBadge phase={portco.holdPhase} />
                <span className="text-[10px] uppercase tracking-wide text-slate-500 font-medium">
                  {portco.sector}
                </span>
              </div>
              <h2 className="serif text-xl sm:text-2xl text-slate-900">{portco.name}</h2>
              <p className="text-sm text-slate-700 leading-relaxed mt-2 max-w-3xl">{portco.situation}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-[11px] text-slate-600">
                <span><b className="text-slate-900 tabular">{portco.aresEquityStake}%</b> Ares equity</span>
                <span>{portco.boardSeats}</span>
                <span>Entry {shortDate(portco.entryDate)}</span>
                <span className="basis-full lg:basis-auto">Cap structure at entry: {portco.capitalStructure}</span>
              </div>
            </div>
            <div className="lg:border-l border-slate-200 lg:pl-6 pt-4 lg:pt-0 border-t lg:border-t-0">
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Hold Timeline</div>
              <div className="mt-2 flex items-baseline gap-2">
                <MonthsToExit months={portco.monthsToExit} size="lg" />
                <span className="text-xs text-slate-500">remaining</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Exit target: {portco.exitTargetLabel}</div>
              <div className="mt-3">
                <Progress value={elapsedPct} />
                <div className="text-[10px] text-slate-500 mt-1 tabular">
                  Month {portco.monthsInHold} of {portco.totalHoldMonths} ({elapsedPct}% elapsed)
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <KpiTile label="Entry EBITDA" value={fmtMoney(portco.entryEbitda)} />
        <KpiTile label="Current EBITDA" value={fmtMoney(portco.currentEbitda)} sublabel={`${portco.currentEbitda > portco.entryEbitda ? "+" : ""}${(portco.currentEbitda - portco.entryEbitda).toFixed(1)} from entry`} />
        <KpiTile label="Exit Target EBITDA" value={fmtMoney(portco.exitTargetEbitda)} sublabel={`+${(portco.exitTargetEbitda - portco.currentEbitda).toFixed(1)} to go`} />
        <KpiTile label="Current Net Leverage" value={fmtLeverage(portco.currentLeverage)} sublabel={`from ${fmtLeverage(portco.entryLeverage)} at entry`} />
        <KpiTile label="Exit Target Leverage" value={fmtLeverage(portco.exitTargetLeverage)} sublabel={`−${(portco.currentLeverage - portco.exitTargetLeverage).toFixed(1)} turns to go`} />
        <KpiTile label="Implied Exit MOIC" value={fmtMoic(portco.impliedMoic)} sublabel={`on ${portco.aresEquityStake}% equity`} />
      </div>

      {/* Cap structure + Exit bridge */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
        <div className="lg:col-span-2">
          <CapStructCard snap={capStruct} />
        </div>
        <div className="lg:col-span-3">
          <ExitBridgeChart bridge={bridge} />
        </div>
      </div>

      {/* Thesis pillars */}
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Thesis pillars</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {portco.thesisPillars.map((pillar) => {
            const pillarInits = inits.filter((i) => i.pillar === pillar);
            const totalAtStake = pillarInits
              .filter((i) => i.valueAtStakeUnit === "EBITDA $M")
              .reduce((s, i) => s + i.thesisValueAtStake, 0);
            const realized = bridge.items
              .filter((b) => b.pillar === pillar && b.status === "Realized")
              .reduce((s, b) => s + b.ebitdaContribution, 0);
            return (
              <Card key={pillar}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs leading-snug">{pillar}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-slate-500">EBITDA at stake</span>
                    <span className="font-semibold tabular text-slate-900">{fmtMoney(totalAtStake)}</span>
                  </div>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-slate-500">Realized</span>
                    <span className="font-semibold tabular text-emerald-700">{fmtMoney(realized)}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <div className="text-[10px] uppercase tracking-wide text-slate-500 mb-1.5">Initiatives ({pillarInits.length})</div>
                    <ul className="space-y-1">
                      {pillarInits.map((i) => (
                        <li key={i.id} className="flex items-start gap-1.5 text-[11px] text-slate-700">
                          <StatusDot status={i.status} className="mt-1 shrink-0" />
                          <span className="leading-snug">{i.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Governance summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {steerco && (
          <Card>
            <CardHeader>
              <CardTitle className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-slate-500" /> Steerco
              </CardTitle>
            </CardHeader>
            <CardContent className="text-xs space-y-1.5">
              <div className="font-semibold text-slate-900">{steerco.name}</div>
              <div className="text-slate-500">{steerco.cadence} · {steerco.members.length} members</div>
              <div className="text-slate-700">Next: <b>{shortDate(steerco.nextMeetingDate)}</b> ({relativeDate(steerco.nextMeetingDate)})</div>
              <div className="text-slate-500">{steerco.openDecisions.length} open decisions</div>
            </CardContent>
          </Card>
        )}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-500" /> Task forces ({portTaskForces.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {portTaskForces.map((t) => (
                <div key={t.id} className="rounded-sm border border-slate-200 px-3 py-2">
                  <div className="text-xs font-semibold text-slate-900 leading-snug">{t.name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{t.cadence} · Lead: {t.lead.name}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Initiatives */}
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Initiatives ({inits.length})</h3>
        <InitiativeTable data={inits} onRowClick={onRowClick} />
      </div>

      <InitiativeDetailSheet initiative={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
}
