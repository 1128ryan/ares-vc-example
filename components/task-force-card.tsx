import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PortcoBadge } from "@/components/portco-badge";
import { initiativesByPortco, getSteerco } from "@/lib/data/seed";
import type { TaskForce } from "@/lib/data/types";

export function TaskForceCard({ tf }: { tf: TaskForce }) {
  const steerco = getSteerco(tf.steercoId);
  const initiativeCount = initiativesByPortco(tf.portcoId).filter((i) => i.taskForceId === tf.id).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            <PortcoBadge portcoId={tf.portcoId} />
            <span className="text-[10px] uppercase tracking-wide text-slate-500 font-medium">{tf.cadence}</span>
          </div>
        </div>
        <CardTitle className="text-sm leading-snug">{tf.name}</CardTitle>
        <p className="text-[11px] text-slate-500 mt-0.5">
          Reports to <span className="text-slate-700">{steerco?.name}</span>
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <div className="text-[10px] uppercase tracking-wide text-slate-500 mb-1">Lead</div>
          <div className="text-xs font-semibold text-slate-900">{tf.lead.name}</div>
          <div className="text-[10px] text-slate-500">{tf.lead.title}</div>
        </div>

        <div>
          <div className="text-[10px] uppercase tracking-wide text-slate-500 mb-1">Members</div>
          <ul className="space-y-0.5">
            {tf.members.map((m, i) => (
              <li key={i} className="text-xs text-slate-700">
                {m.name} <span className="text-slate-500">— {m.title}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-[10px] uppercase tracking-wide text-slate-500 mb-1">Workstreams</div>
          <ul className="space-y-0.5">
            {tf.workstreams.map((w, i) => (
              <li key={i} className="text-xs text-slate-700 flex items-start gap-1.5">
                <span className="text-slate-300 mt-1">▸</span> {w}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-600">
          <span className="tabular"><b className="text-slate-900">{initiativeCount}</b> initiative{initiativeCount === 1 ? "" : "s"}</span>
        </div>
      </CardContent>
    </Card>
  );
}
