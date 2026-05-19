import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";
import { LiquidityDot } from "@/components/liquidity-dot";
import { Progress } from "@/components/ui/progress";
import { fmtMoney, fmtLeverage } from "@/lib/utils/format";
import type { CapStructSnapshot } from "@/lib/data/types";
import { cn } from "@/lib/utils/cn";

export function CapStructCard({ snap }: { snap: CapStructSnapshot }) {
  const revolverPct = (snap.revolverDrawn / snap.revolverCapacity) * 100;
  const isTight = snap.liquidityFlag === "Tight";

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Capital Structure & Liquidity</CardTitle>
          <LiquidityDot flag={snap.liquidityFlag} withLabel />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Top metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <Metric label="Total Debt" value={fmtMoney(snap.totalDebt)} />
          <Metric label="Net Debt" value={fmtMoney(snap.netDebt)} />
          <Metric label="Net Leverage" value={fmtLeverage(snap.netLeverage)} sub={`Exit target ${fmtLeverage(snap.exitLeverageTarget)}`} />
          <Metric label="Cash on Hand" value={fmtMoney(snap.cashOnHand)} />
        </div>

        {/* Revolver */}
        <div className="rounded-sm border border-slate-200 px-3 py-2.5">
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-[10px] uppercase tracking-wide text-slate-500">Revolver utilization</span>
            <span className="text-xs tabular text-slate-700">
              <span className="font-semibold">{fmtMoney(snap.revolverDrawn)}</span> drawn
              <span className="text-slate-400 mx-1">/</span>
              {fmtMoney(snap.revolverCapacity)} capacity
              <span className="ml-2 text-slate-500">({revolverPct.toFixed(0)}%)</span>
            </span>
          </div>
          <Progress
            value={revolverPct}
            indicatorClassName={revolverPct > 35 ? "bg-red-500" : revolverPct > 20 ? "bg-amber-500" : "bg-emerald-500"}
          />
          {revolverPct > 35 && (
            <div className="text-[10px] text-red-700 mt-1.5 font-medium">Above 35% — covenant springing trigger live</div>
          )}
        </div>

        {/* Covenant */}
        <div className={cn("rounded-sm border px-3 py-2.5", isTight ? "border-red-300 bg-red-50" : "border-slate-200")}>
          <div className="text-[10px] uppercase tracking-wide text-slate-500 mb-1">Covenant</div>
          <div className="text-xs text-slate-800">{snap.covenantType}</div>
          <div className={cn("text-xs mt-1.5 tabular font-semibold", isTight ? "text-red-800" : "text-slate-900")}>
            {snap.covenantHeadroom}
          </div>
        </div>

        {/* LTM FCF */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <Metric label="LTM Free Cash Flow" value={fmtMoney(snap.ltmFcf)} />
          <Metric label="Liquidity flag" value={snap.liquidityFlag} emphasis={isTight ? "danger" : "default"} />
        </div>

        {isTight && (
          <Alert variant="destructive">
            <span className="font-semibold">Liquidity tight.</span> Site closure cash costs and slower-than-planned WC release compressing headroom. Preemptive waiver request in flight; equity cure pre-positioned at fund.
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}

function Metric({
  label,
  value,
  sub,
  emphasis = "default",
}: {
  label: string;
  value: React.ReactNode;
  sub?: string;
  emphasis?: "default" | "danger";
}) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className={cn("mt-0.5 text-base font-semibold tabular", emphasis === "danger" ? "text-red-700" : "text-slate-900")}>
        {value}
      </div>
      {sub && <div className="text-[10px] text-slate-500 mt-0.5">{sub}</div>}
    </div>
  );
}
