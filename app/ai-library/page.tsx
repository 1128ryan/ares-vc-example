"use client";
import { useState, useMemo } from "react";
import { aiUseCases } from "@/lib/data/seed";
import { usePortfolioFilter, ALL_PORTCOS } from "@/components/portco-selector";
import { Card, CardContent } from "@/components/ui/card";
import { KpiTile } from "@/components/kpi-tile";
import { PortcoBadge } from "@/components/portco-badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CheckCircle2, Lightbulb, Beaker, XCircle } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { fmtMoney } from "@/lib/utils/format";
import type { AIUseCase, AIMaturity } from "@/lib/data/types";

const maturityStyle: Record<AIMaturity, { bg: string; text: string; icon: React.ComponentType<{ className?: string }> }> = {
  Idea: { bg: "bg-slate-100", text: "text-slate-700", icon: Lightbulb },
  Pilot: { bg: "bg-amber-50", text: "text-amber-800", icon: Beaker },
  Scaled: { bg: "bg-emerald-50", text: "text-emerald-800", icon: CheckCircle2 },
  Killed: { bg: "bg-slate-100", text: "text-slate-400", icon: XCircle },
};

const functionColor: Record<string, string> = {
  Sales: "bg-indigo-50 text-indigo-800",
  Ops: "bg-stone-100 text-stone-800",
  Finance: "bg-cyan-50 text-cyan-800",
  Service: "bg-violet-50 text-violet-800",
  Product: "bg-rose-50 text-rose-800",
};

export default function AILibraryPage() {
  const portcoFilter = usePortfolioFilter();
  const filtered = useMemo(() =>
    aiUseCases.filter((u) => portcoFilter === ALL_PORTCOS || u.portcoId === portcoFilter),
    [portcoFilter],
  );

  const total = filtered.length;
  const scaled = filtered.filter((u) => u.maturity === "Scaled").length;
  const inPilot = filtered.filter((u) => u.maturity === "Pilot").length;
  const scaledImpact = filtered
    .filter((u) => u.maturity === "Scaled")
    .reduce((s, u) => s + u.impactEstimate, 0);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="serif text-xl sm:text-2xl text-slate-900">AI Use Case Library</h2>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl">
          Cross-portfolio AI use case inventory. Patterns identified here become reusable plays across new control positions.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KpiTile label="Use cases" value={total} />
        <KpiTile label="Scaled" value={scaled} sublabel="In production, value flowing" />
        <KpiTile label="In pilot" value={inPilot} sublabel="Active POCs" />
        <KpiTile label="Scaled impact" value={fmtMoney(scaledImpact)} sublabel="$M EBITDA run-rate" />
      </div>

      <Tabs defaultValue="grid">
        <TabsList>
          <TabsTrigger value="grid">Grid</TabsTrigger>
          <TabsTrigger value="function">By Function</TabsTrigger>
          <TabsTrigger value="maturity">By Maturity</TabsTrigger>
        </TabsList>

        <TabsContent value="grid">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((u) => (
              <UseCaseCard key={u.id} uc={u} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="function">
          {(["Sales", "Ops", "Service", "Finance", "Product"] as const).map((fn) => {
            const items = filtered.filter((u) => u.function === fn);
            if (items.length === 0) return null;
            return (
              <div key={fn} className="mb-4">
                <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">{fn} ({items.length})</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {items.map((u) => <UseCaseCard key={u.id} uc={u} />)}
                </div>
              </div>
            );
          })}
        </TabsContent>

        <TabsContent value="maturity">
          {(["Scaled", "Pilot", "Idea", "Killed"] as AIMaturity[]).map((m) => {
            const items = filtered.filter((u) => u.maturity === m);
            if (items.length === 0) return null;
            return (
              <div key={m} className="mb-4">
                <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">{m} ({items.length})</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {items.map((u) => <UseCaseCard key={u.id} uc={u} />)}
                </div>
              </div>
            );
          })}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function UseCaseCard({ uc }: { uc: AIUseCase }) {
  const mat = maturityStyle[uc.maturity];
  const Icon = mat.icon;
  const killed = uc.maturity === "Killed";
  return (
    <Card className={cn(killed && "opacity-70")}>
      <CardContent className="py-3">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <PortcoBadge portcoId={uc.portcoId} />
            <span className={cn("inline-flex items-center px-1.5 py-0.5 rounded-sm text-[10px] font-medium", functionColor[uc.function])}>
              {uc.function}
            </span>
          </div>
          <span className={cn("inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-[10px] font-medium uppercase tracking-wide", mat.bg, mat.text)}>
            <Icon className="h-3 w-3" /> {uc.maturity}
          </span>
        </div>
        <div className={cn("text-xs font-semibold text-slate-900 leading-snug", killed && "line-through")}>{uc.name}</div>
        <p className="text-[11px] text-slate-600 leading-snug mt-1">{uc.description}</p>
        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
          <span className="text-slate-500">{uc.vendor}</span>
          <span className="tabular font-semibold text-slate-800">{uc.impactEstimate > 0 ? fmtMoney(uc.impactEstimate) : "—"}</span>
        </div>
        <div className="text-[10px] text-slate-500 mt-1">Owner: {uc.owner}</div>
      </CardContent>
    </Card>
  );
}
