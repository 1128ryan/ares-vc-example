"use client";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Clock } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { fmtValueAtStake } from "@/lib/utils/format";
import { relativeDate, shortDate, daysAgo, isOverdue } from "@/lib/utils/dates";
import type { Initiative } from "@/lib/data/types";
import { getPortco } from "@/lib/data/seed";
import { StatusBadge } from "@/components/status-badge";
import { PortcoBadge } from "@/components/portco-badge";
import { ValueDriverBadge } from "@/components/value-driver-badge";
import { MonthsToExit } from "@/components/months-to-exit";

type SortKey =
  | "portco"
  | "name"
  | "valueDriver"
  | "stage"
  | "status"
  | "value"
  | "months"
  | "owner"
  | "next"
  | "update";

type SortDir = "asc" | "desc";

export function InitiativeTable({
  data,
  onRowClick,
}: {
  data: Initiative[];
  onRowClick: (i: Initiative) => void;
}) {
  const [sortKey, setSortKey] = useState<SortKey>("value");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const sorted = useMemo(() => {
    const copy = [...data];
    copy.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      const ap = getPortco(a.portcoId);
      const bp = getPortco(b.portcoId);
      switch (sortKey) {
        case "portco":
          return (ap?.shortName ?? "").localeCompare(bp?.shortName ?? "") * dir;
        case "name":
          return a.name.localeCompare(b.name) * dir;
        case "valueDriver":
          return a.valueDriver.localeCompare(b.valueDriver) * dir;
        case "stage":
          return a.stage.localeCompare(b.stage) * dir;
        case "status":
          return a.status.localeCompare(b.status) * dir;
        case "value":
          return (a.thesisValueAtStake - b.thesisValueAtStake) * dir;
        case "months":
          return ((ap?.monthsToExit ?? 0) - (bp?.monthsToExit ?? 0)) * dir;
        case "owner":
          return a.owner.name.localeCompare(b.owner.name) * dir;
        case "next":
          return (
            (new Date(a.nextMilestone.dueDate).getTime() -
              new Date(b.nextMilestone.dueDate).getTime()) *
            dir
          );
        case "update":
          return (
            (new Date(a.lastUpdateDate).getTime() -
              new Date(b.lastUpdateDate).getTime()) *
            dir
          );
      }
    });
    return copy;
  }, [data, sortKey, sortDir]);

  const onSort = (k: SortKey) => {
    if (k === sortKey) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortKey(k);
      setSortDir(k === "value" || k === "update" ? "desc" : "asc");
    }
  };

  return (
    <div className="rounded-md border border-slate-200 bg-white overflow-hidden">
      <div className="overflow-x-auto thin-scroll">
        <table className="w-full text-xs">
          <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
            <tr className="border-b border-slate-200">
              <Th label="Portco" k="portco" current={sortKey} dir={sortDir} onSort={onSort} />
              <Th label="Initiative" k="name" current={sortKey} dir={sortDir} onSort={onSort} />
              <Th label="Value Driver" k="valueDriver" current={sortKey} dir={sortDir} onSort={onSort} />
              <Th label="Stage" k="stage" current={sortKey} dir={sortDir} onSort={onSort} />
              <Th label="Status" k="status" current={sortKey} dir={sortDir} onSort={onSort} />
              <Th label="$ at Stake" k="value" current={sortKey} dir={sortDir} onSort={onSort} align="right" />
              <Th label="Mo to Exit" k="months" current={sortKey} dir={sortDir} onSort={onSort} align="right" />
              <Th label="Owner" k="owner" current={sortKey} dir={sortDir} onSort={onSort} />
              <Th label="Next Milestone" k="next" current={sortKey} dir={sortDir} onSort={onSort} />
              <Th label="Last Update" k="update" current={sortKey} dir={sortDir} onSort={onSort} />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sorted.map((i) => {
              const p = getPortco(i.portcoId)!;
              const stale = daysAgo(i.lastUpdateDate) > 14;
              const milestoneOverdue = isOverdue(i.nextMilestone.dueDate);
              return (
                <tr
                  key={i.id}
                  onClick={() => onRowClick(i)}
                  className="hover:bg-slate-50 cursor-pointer"
                >
                  <td className="px-3 py-2.5"><PortcoBadge portcoId={i.portcoId} /></td>
                  <td className="px-3 py-2.5 max-w-[280px]">
                    <div className="text-xs font-medium text-slate-900 truncate">{i.name}</div>
                    <div className="text-[10px] text-slate-500">{i.pillar}</div>
                  </td>
                  <td className="px-3 py-2.5"><ValueDriverBadge driver={i.valueDriver} /></td>
                  <td className="px-3 py-2.5 text-slate-700">{i.stage}</td>
                  <td className="px-3 py-2.5"><StatusBadge status={i.status} /></td>
                  <td className="px-3 py-2.5 text-right tabular font-semibold text-slate-900">
                    {fmtValueAtStake(i.thesisValueAtStake, i.valueAtStakeUnit)}
                    <div className="text-[10px] font-normal text-slate-400">{i.valueAtStakeUnit}</div>
                  </td>
                  <td className="px-3 py-2.5 text-right"><MonthsToExit months={p.monthsToExit} /></td>
                  <td className="px-3 py-2.5">
                    <div className="text-xs text-slate-800 truncate max-w-[140px]">{i.owner.name}</div>
                    <div className="text-[10px] text-slate-500 truncate max-w-[140px]">{i.owner.title}</div>
                  </td>
                  <td className="px-3 py-2.5 max-w-[220px]">
                    <div className="text-xs text-slate-800 truncate">{i.nextMilestone.description}</div>
                    <div className={cn("text-[10px]", milestoneOverdue ? "text-red-700 font-semibold" : "text-slate-500")}>
                      {shortDate(i.nextMilestone.dueDate)} · {relativeDate(i.nextMilestone.dueDate)}
                    </div>
                  </td>
                  <td className={cn("px-3 py-2.5 text-xs tabular", stale ? "text-red-700 font-semibold" : "text-slate-500")}>
                    <span className="inline-flex items-center gap-1">
                      {stale && <Clock className="h-3 w-3" />}
                      {relativeDate(i.lastUpdateDate)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {sorted.length === 0 && (
        <div className="px-6 py-12 text-center text-sm text-slate-500">
          No initiatives match these filters.
        </div>
      )}
    </div>
  );
}

function Th({
  label,
  k,
  current,
  dir,
  onSort,
  align = "left",
}: {
  label: string;
  k: SortKey;
  current: SortKey;
  dir: SortDir;
  onSort: (k: SortKey) => void;
  align?: "left" | "right";
}) {
  const active = current === k;
  return (
    <th
      className={cn(
        "px-3 py-2 font-medium whitespace-nowrap cursor-pointer select-none hover:text-slate-700",
        align === "right" ? "text-right" : "text-left",
      )}
      onClick={() => onSort(k)}
    >
      <span className={cn("inline-flex items-center gap-1", active && "text-navy")}>
        {label}
        {active && (dir === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />)}
      </span>
    </th>
  );
}
