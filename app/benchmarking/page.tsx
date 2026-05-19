"use client";
import { benchmarks, portcos } from "@/lib/data/seed";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fmtNumber } from "@/lib/utils/format";
import { ArrowUp, ArrowDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export default function BenchmarkingPage() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="serif text-xl sm:text-2xl text-slate-900">Benchmarking</h2>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl">
          Cross-portfolio operating benchmarks vs. industry. Outliers flag portfolio learning opportunities — what
          one portco does well becomes a play for the others.
        </p>
      </div>

      <Card>
        <CardContent className="p-0 overflow-x-auto thin-scroll">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-2.5 text-left font-medium">Metric</th>
                {portcos.map((p) => (
                  <th key={p.id} className="px-4 py-2.5 text-right font-medium">{p.shortName}</th>
                ))}
                <th className="px-4 py-2.5 text-right font-medium border-l border-slate-200">Portfolio Median</th>
                <th className="px-4 py-2.5 text-right font-medium">Industry Benchmark</th>
                <th className="px-4 py-2.5 text-right font-medium">Best-in-Class</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {benchmarks.map((b) => (
                <tr key={b.metric} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="text-xs font-medium text-slate-900">{b.metric}</div>
                    <div className="text-[10px] text-slate-500">{b.unit} {b.higherIsBetter ? "(higher better)" : "(lower better)"}</div>
                  </td>
                  {portcos.map((p) => {
                    const v = b.portcoValues[p.id];
                    return (
                      <td key={p.id} className="px-4 py-3 text-right">
                        <PortcoCell value={v} benchmark={b.industryBenchmark} higherIsBetter={b.higherIsBetter} unit={b.unit} />
                      </td>
                    );
                  })}
                  <td className="px-4 py-3 text-right border-l border-slate-200 tabular text-slate-700">{fmtNumber(b.portfolioMedian, 1)}</td>
                  <td className="px-4 py-3 text-right tabular text-slate-700">{fmtNumber(b.industryBenchmark, 1)}</td>
                  <td className="px-4 py-3 text-right tabular text-slate-900 font-semibold">{fmtNumber(b.bestInClass, 1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Per-portco learning cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {portcos.map((p) => {
          const best: string[] = [];
          const learn: string[] = [];
          for (const b of benchmarks) {
            const v = b.portcoValues[p.id];
            const others = portcos.filter((q) => q.id !== p.id).map((q) => b.portcoValues[q.id]);
            const bestInPortfolio = b.higherIsBetter ? v >= Math.max(...others) : v <= Math.min(...others);
            const worstInPortfolio = b.higherIsBetter ? v <= Math.min(...others) : v >= Math.max(...others);
            if (bestInPortfolio) best.push(b.metric);
            if (worstInPortfolio) learn.push(b.metric);
          }
          return (
            <Card key={p.id}>
              <CardHeader>
                <CardTitle>{p.shortName}</CardTitle>
                <p className="text-[11px] text-slate-500">{p.sector}</p>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div>
                  <div className="text-[10px] uppercase tracking-wide text-emerald-700 font-semibold">Best in portfolio</div>
                  <ul className="mt-1 space-y-1">
                    {best.slice(0, 2).map((m) => (
                      <li key={m} className="text-slate-700">▸ {m}</li>
                    ))}
                    {best.length === 0 && <li className="text-slate-400">—</li>}
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wide text-amber-700 font-semibold">Learn from peers</div>
                  <ul className="mt-1 space-y-1">
                    {learn.slice(0, 2).map((m) => (
                      <li key={m} className="text-slate-700">▸ {m}</li>
                    ))}
                    {learn.length === 0 && <li className="text-slate-400">—</li>}
                  </ul>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function PortcoCell({
  value,
  benchmark,
  higherIsBetter,
  unit,
}: {
  value: number;
  benchmark: number;
  higherIsBetter: boolean;
  unit: string;
}) {
  const betterThanBenchmark = higherIsBetter ? value > benchmark : value < benchmark;
  const equal = Math.abs(value - benchmark) / benchmark < 0.02;
  const color = equal ? "text-slate-700" : betterThanBenchmark ? "text-emerald-700" : "text-red-700";
  const Icon = equal ? Minus : betterThanBenchmark ? (higherIsBetter ? ArrowUp : ArrowDown) : higherIsBetter ? ArrowDown : ArrowUp;
  return (
    <span className={cn("inline-flex items-center gap-1 tabular font-semibold", color)}>
      <Icon className="h-3 w-3" />
      {fmtNumber(value, 1)}
    </span>
  );
}
