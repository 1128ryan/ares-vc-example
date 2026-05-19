import Link from "next/link";
import { portcos } from "@/lib/data/seed";
import { Card, CardContent } from "@/components/ui/card";
import { HoldPhaseBadge } from "@/components/hold-phase-badge";
import { LiquidityDot } from "@/components/liquidity-dot";
import { MonthsToExit } from "@/components/months-to-exit";
import { Progress } from "@/components/ui/progress";
import { ArrowRight } from "lucide-react";
import { fmtMoney, fmtLeverage, fmtMoic } from "@/lib/utils/format";

export default function CompaniesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="serif text-xl sm:text-2xl text-slate-900">Companies</h2>
        <p className="text-xs text-slate-500 mt-1">Three control positions across opportunistic credit.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {portcos.map((p) => {
          const elapsedPct = Math.round((p.monthsInHold / p.totalHoldMonths) * 100);
          return (
            <Card key={p.id}>
              <CardContent className="py-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link href={`/companies/${p.id}`} className="text-base font-semibold text-slate-900 hover:text-navy">
                      {p.name}
                    </Link>
                    <div className="text-[11px] text-slate-500 mt-0.5">{p.sector}</div>
                  </div>
                  <HoldPhaseBadge phase={p.holdPhase} />
                </div>
                <p className="text-xs text-slate-600 leading-snug line-clamp-3">{p.situation}</p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <MonthsToExit months={p.monthsToExit} size="md" />
                  <span className="text-[10px] text-slate-500 tabular">Exit {p.exitTargetLabel}</span>
                </div>
                <Progress value={elapsedPct} className="h-1" />

                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <div className="text-[10px] uppercase text-slate-500">EBITDA</div>
                    <div className="font-semibold tabular">{fmtMoney(p.currentEbitda)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-500">Leverage</div>
                    <div className="font-semibold tabular">{fmtLeverage(p.currentLeverage)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-slate-500">MOIC tgt</div>
                    <div className="font-semibold tabular">{fmtMoic(p.impliedMoic)}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <LiquidityDot flag={p.liquidityFlag} withLabel />
                  <Link href={`/companies/${p.id}`} className="text-xs text-navy font-medium inline-flex items-center gap-1 hover:underline">
                    Detail <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
