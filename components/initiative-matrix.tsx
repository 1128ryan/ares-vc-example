"use client";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip as ReTooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { Initiative, InitiativeStage } from "@/lib/data/types";
import { getPortco } from "@/lib/data/seed";

const STAGES: InitiativeStage[] = ["Diagnose", "Design", "Pilot", "Scale", "Embed"];

const statusColor: Record<string, string> = {
  "On Track": "#10b981",
  "At Risk": "#f59e0b",
  "Off Track": "#ef4444",
  Complete: "#64748b",
  "Not Started": "#cbd5e1",
};

export function InitiativeMatrix({
  data,
  onPointClick,
}: {
  data: Initiative[];
  onPointClick: (i: Initiative) => void;
}) {
  const points = data
    .filter((d) => d.valueAtStakeUnit === "EBITDA $M" || d.valueAtStakeUnit === "Cash $M")
    .map((i) => {
      const p = getPortco(i.portcoId)!;
      return {
        ...i,
        x: STAGES.indexOf(i.stage) + 1,
        y: i.thesisValueAtStake,
        z: Math.max(i.thesisValueAtStake, 0.4),
        portcoName: p.shortName,
        monthsToExit: p.monthsToExit,
      };
    });

  return (
    <div className="rounded-md border border-slate-200 bg-white p-4">
      <div className="text-[10px] uppercase tracking-wide text-slate-500 mb-3">
        Stage × Value at Stake — bubble size = $ value; color = RAG
      </div>
      <div className="h-[380px] sm:h-[480px] w-full">
        <ResponsiveContainer>
          <ScatterChart margin={{ top: 16, right: 24, bottom: 24, left: 24 }}>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
            <XAxis
              dataKey="x"
              type="number"
              domain={[0.5, 5.5]}
              ticks={[1, 2, 3, 4, 5]}
              tickFormatter={(v) => STAGES[v - 1] ?? ""}
              stroke="#64748b"
              tick={{ fontSize: 11, fill: "#64748b" }}
              label={{ value: "Stage", position: "insideBottom", offset: -10, style: { fill: "#64748b", fontSize: 11 } }}
            />
            <YAxis
              dataKey="y"
              type="number"
              stroke="#64748b"
              tick={{ fontSize: 11, fill: "#64748b" }}
              label={{ value: "$ at Stake", angle: -90, position: "insideLeft", style: { fill: "#64748b", fontSize: 11 } }}
            />
            <ZAxis dataKey="z" range={[80, 1200]} />
            <ReTooltip
              cursor={{ strokeDasharray: "3 3" }}
              content={({ active, payload }) => {
                if (!active || !payload || !payload.length) return null;
                const d = payload[0].payload as any;
                return (
                  <div className="rounded-sm border border-slate-200 bg-white shadow-md px-3 py-2 text-xs">
                    <div className="font-semibold text-slate-900">{d.name}</div>
                    <div className="text-slate-500 mt-0.5">{d.portcoName} · {d.stage} · {d.status}</div>
                    <div className="text-slate-700 mt-1 tabular">
                      ${d.y}M · {d.monthsToExit}mo to exit
                    </div>
                  </div>
                );
              }}
            />
            <Scatter data={points} onClick={(p) => onPointClick(p as any)}>
              {points.map((p, idx) => (
                <Cell key={idx} fill={statusColor[p.status]} fillOpacity={0.75} stroke="#0F2A4A" strokeWidth={0.5} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-slate-500">
        {Object.entries(statusColor).map(([k, v]) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: v }} /> {k}
          </span>
        ))}
      </div>
    </div>
  );
}
