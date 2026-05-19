"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ReTooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fmtMoney, fmtLeverage, fmtMoic } from "@/lib/utils/format";
import type { ExitBridge } from "@/lib/data/types";

const statusColor: Record<string, string> = {
  Realized: "#0F2A4A",
  "In-flight": "#3b82f6",
  Planned: "#cbd5e1",
};

export function ExitBridgeChart({ bridge }: { bridge: ExitBridge }) {
  // Build waterfall data: Entry → items → Exit
  let running = bridge.entryEbitda;
  const bars: Array<{
    label: string;
    value: number;
    base: number;
    color: string;
    type: string;
    fullValue: number;
  }> = [
    {
      label: "Entry EBITDA",
      value: bridge.entryEbitda,
      base: 0,
      color: "#1e293b",
      type: "anchor",
      fullValue: bridge.entryEbitda,
    },
  ];
  for (const item of bridge.items) {
    const isNeg = item.ebitdaContribution < 0;
    bars.push({
      label: item.label,
      value: Math.abs(item.ebitdaContribution),
      base: isNeg ? running + item.ebitdaContribution : running,
      color: statusColor[item.status],
      type: item.status,
      fullValue: item.ebitdaContribution,
    });
    running += item.ebitdaContribution;
  }
  bars.push({
    label: "Exit Target EBITDA",
    value: bridge.exitTargetEbitda,
    base: 0,
    color: "#0F2A4A",
    type: "anchor",
    fullValue: bridge.exitTargetEbitda,
  });

  // Recharts stacks require two series: invisible base + visible bar
  const data = bars.map((b) => ({
    label: b.label,
    base: b.base,
    bar: b.value,
    color: b.color,
    type: b.type,
    fullValue: b.fullValue,
  }));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-baseline justify-between">
          <CardTitle>Exit Value Bridge — EBITDA Waterfall</CardTitle>
          <div className="text-[10px] text-slate-500 uppercase tracking-wide">$M</div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[360px] sm:h-[340px] w-full overflow-x-auto thin-scroll">
          <div className="h-full" style={{ minWidth: Math.max(data.length * 70, 320) }}>
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 20, right: 20, bottom: 80, left: 10 }}>
              <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 9, fill: "#64748b" }}
                interval={0}
                angle={-30}
                textAnchor="end"
                height={70}
              />
              <YAxis tick={{ fontSize: 10, fill: "#64748b" }} />
              <ReTooltip
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const d = payload[0].payload as any;
                  return (
                    <div className="rounded-sm border border-slate-200 bg-white shadow-md px-3 py-2 text-xs">
                      <div className="font-semibold text-slate-900">{d.label}</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wide mt-0.5">{d.type}</div>
                      <div className="text-slate-700 mt-1 tabular">
                        {d.fullValue >= 0 ? "+" : ""}{fmtMoney(d.fullValue)}
                      </div>
                    </div>
                  );
                }}
              />
              <Bar dataKey="base" stackId="w" fill="transparent" isAnimationActive={false} />
              <Bar dataKey="bar" stackId="w" isAnimationActive={false}>
                {data.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          </div>
        </div>

        {/* Legend + multiples math */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-slate-500">
          {Object.entries(statusColor).map(([k, v]) => (
            <span key={k} className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm" style={{ background: v }} /> {k}
            </span>
          ))}
        </div>

        <div className="mt-4 rounded-sm border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-3 text-xs sm:items-center">
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Entry EBITDA</div>
              <div className="text-base font-semibold tabular text-slate-900">{fmtMoney(bridge.entryEbitda)}</div>
            </div>
            <div className="hidden sm:block text-center text-slate-400 text-xs">×</div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Entry → Exit Multiple</div>
              <div className="text-base font-semibold tabular text-slate-900">
                {fmtLeverage(bridge.entryMultiple)} <span className="text-slate-400">→</span> {fmtLeverage(bridge.exitMultiple)}
              </div>
            </div>
            <div className="hidden sm:block text-center text-slate-400 text-xs">=</div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Implied Exit EV</div>
              <div className="text-base font-semibold tabular text-slate-900">
                {fmtMoney(bridge.impliedExitEV, { decimals: 0 })}
                <span className="ml-2 text-xs font-normal text-slate-500">→ {fmtMoic(bridge.impliedMoic)} MOIC</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
