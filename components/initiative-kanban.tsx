"use client";
import type { Initiative, InitiativeStage } from "@/lib/data/types";
import { PortcoBadge } from "@/components/portco-badge";
import { StatusDot } from "@/components/status-badge";
import { MonthsToExit } from "@/components/months-to-exit";
import { fmtValueAtStake } from "@/lib/utils/format";
import { getPortco } from "@/lib/data/seed";

const STAGES: InitiativeStage[] = ["Diagnose", "Design", "Pilot", "Scale", "Embed"];

export function InitiativeKanban({
  data,
  onCardClick,
}: {
  data: Initiative[];
  onCardClick: (i: Initiative) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {STAGES.map((stage) => {
        const items = data.filter((d) => d.stage === stage);
        return (
          <div key={stage} className="rounded-md border border-slate-200 bg-slate-50">
            <div className="px-3 py-2 border-b border-slate-200 flex items-baseline justify-between">
              <span className="text-xs font-semibold text-slate-700">{stage}</span>
              <span className="text-[10px] text-slate-500 tabular">{items.length}</span>
            </div>
            <div className="p-2 space-y-2 min-h-[40px]">
              {items.map((i) => {
                const p = getPortco(i.portcoId)!;
                return (
                  <button
                    key={i.id}
                    onClick={() => onCardClick(i)}
                    className="w-full text-left rounded-sm border border-slate-200 bg-white px-2.5 py-2 hover:border-navy/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <PortcoBadge portcoId={i.portcoId} />
                      <StatusDot status={i.status} />
                    </div>
                    <div className="text-[11px] font-medium leading-snug text-slate-900 mb-1.5">
                      {i.name}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] tabular font-semibold text-slate-700">
                        {fmtValueAtStake(i.thesisValueAtStake, i.valueAtStakeUnit)}
                      </span>
                      <MonthsToExit months={p.monthsToExit} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
