"use client";
import { useMemo, useState } from "react";
import { Search, X, LayoutGrid, Table2, Grid3x3 } from "lucide-react";
import { initiatives, portcos } from "@/lib/data/seed";
import { usePortfolioFilter, ALL_PORTCOS } from "@/components/portco-selector";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { InitiativeTable } from "@/components/initiative-table";
import { InitiativeKanban } from "@/components/initiative-kanban";
import { InitiativeMatrix } from "@/components/initiative-matrix";
import { InitiativeDetailSheet } from "@/components/initiative-detail-sheet";
import type { Initiative } from "@/lib/data/types";
import { cn } from "@/lib/utils/cn";

type View = "table" | "kanban" | "matrix";

export default function InitiativesPage() {
  const portcoFilter = usePortfolioFilter();
  const [valueDriver, setValueDriver] = useState("all");
  const [status, setStatus] = useState("all");
  const [stage, setStage] = useState("all");
  const [riskType, setRiskType] = useState("all");
  const [search, setSearch] = useState("");
  const [view, setView] = useState<View>("table");
  const [selected, setSelected] = useState<Initiative | null>(null);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    return initiatives.filter((i) => {
      if (portcoFilter !== ALL_PORTCOS && i.portcoId !== portcoFilter) return false;
      if (valueDriver !== "all" && i.valueDriver !== valueDriver) return false;
      if (status !== "all" && i.status !== status) return false;
      if (stage !== "all" && i.stage !== stage) return false;
      if (riskType !== "all" && !i.risks.some((r) => r.type === riskType)) return false;
      if (search) {
        const q = search.toLowerCase();
        if (
          !i.name.toLowerCase().includes(q) &&
          !i.pillar.toLowerCase().includes(q) &&
          !i.owner.name.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [portcoFilter, valueDriver, status, stage, riskType, search]);

  const onRowClick = (i: Initiative) => {
    setSelected(i);
    setOpen(true);
  };

  const clearFilters = () => {
    setValueDriver("all");
    setStatus("all");
    setStage("all");
    setRiskType("all");
    setSearch("");
  };
  const anyFilter =
    valueDriver !== "all" || status !== "all" || stage !== "all" || riskType !== "all" || search;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h2 className="serif text-xl sm:text-2xl text-slate-900">Initiatives</h2>
          <p className="text-xs text-slate-500 mt-1">
            {filtered.length} of {initiatives.length} initiatives across {portcos.length} control positions
          </p>
        </div>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {/* Sticky filter bar */}
      <div className="sticky top-0 z-10 -mx-3 sm:-mx-6 px-3 sm:px-6 py-3 bg-slate-50/95 backdrop-blur border-y border-slate-200">
        <div className="flex items-center gap-2 flex-wrap">
          <Select value={valueDriver} onValueChange={setValueDriver}>
            <SelectTrigger className="min-w-[140px]"><SelectValue placeholder="Value Driver" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Drivers</SelectItem>
              <SelectItem value="Revenue">Revenue</SelectItem>
              <SelectItem value="Cost">Cost</SelectItem>
              <SelectItem value="Working Capital">Working Capital</SelectItem>
              <SelectItem value="Tech & AI">Tech & AI</SelectItem>
              <SelectItem value="Org & Talent">Org & Talent</SelectItem>
              <SelectItem value="Capital Structure">Capital Structure</SelectItem>
            </SelectContent>
          </Select>

          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="min-w-[130px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="On Track">On Track</SelectItem>
              <SelectItem value="At Risk">At Risk</SelectItem>
              <SelectItem value="Off Track">Off Track</SelectItem>
              <SelectItem value="Complete">Complete</SelectItem>
              <SelectItem value="Not Started">Not Started</SelectItem>
            </SelectContent>
          </Select>

          <Select value={stage} onValueChange={setStage}>
            <SelectTrigger className="min-w-[120px]"><SelectValue placeholder="Stage" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stages</SelectItem>
              <SelectItem value="Diagnose">Diagnose</SelectItem>
              <SelectItem value="Design">Design</SelectItem>
              <SelectItem value="Pilot">Pilot</SelectItem>
              <SelectItem value="Scale">Scale</SelectItem>
              <SelectItem value="Embed">Embed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={riskType} onValueChange={setRiskType}>
            <SelectTrigger className="min-w-[130px]"><SelectValue placeholder="Risk Type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any Risk Type</SelectItem>
              <SelectItem value="Execution">Execution</SelectItem>
              <SelectItem value="Liquidity">Liquidity</SelectItem>
              <SelectItem value="Covenant">Covenant</SelectItem>
              <SelectItem value="Customer">Customer</SelectItem>
              <SelectItem value="Talent">Talent</SelectItem>
              <SelectItem value="Market">Market</SelectItem>
            </SelectContent>
          </Select>

          <div className="relative flex-1 max-w-[280px]">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <Input
              placeholder="Search initiative, pillar, owner"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-7"
            />
          </div>

          {anyFilter && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <X className="h-3 w-3" /> Clear
            </Button>
          )}
        </div>
      </div>

      {view === "table" && <InitiativeTable data={filtered} onRowClick={onRowClick} />}
      {view === "kanban" && <InitiativeKanban data={filtered} onCardClick={onRowClick} />}
      {view === "matrix" && <InitiativeMatrix data={filtered} onPointClick={onRowClick} />}

      <InitiativeDetailSheet initiative={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
}

function ViewToggle({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  const opts: { v: View; icon: React.ComponentType<{ className?: string }>; label: string }[] = [
    { v: "table", icon: Table2, label: "Table" },
    { v: "kanban", icon: LayoutGrid, label: "Kanban" },
    { v: "matrix", icon: Grid3x3, label: "Matrix" },
  ];
  return (
    <div className="inline-flex items-center rounded-sm border border-slate-300 bg-white overflow-hidden">
      {opts.map((o) => {
        const Icon = o.icon;
        const active = view === o.v;
        return (
          <button
            key={o.v}
            onClick={() => onChange(o.v)}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 h-8 text-xs border-r last:border-r-0 border-slate-200",
              active ? "bg-navy text-white" : "text-slate-600 hover:bg-slate-50",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
