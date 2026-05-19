"use client";
import { useState } from "react";
import { Calendar, Users, AlertCircle, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PortcoBadge } from "@/components/portco-badge";
import { initiativesByPortco, getPortco, taskForces as allTaskForces } from "@/lib/data/seed";
import type { Steerco } from "@/lib/data/types";
import { shortDate, relativeDate, daysAgo } from "@/lib/utils/dates";
import { cn } from "@/lib/utils/cn";

const decisionTypeColor: Record<string, string> = {
  Operating: "bg-slate-100 text-slate-700",
  Capital: "bg-cyan-50 text-cyan-800",
  Talent: "bg-rose-50 text-rose-800",
  Exit: "bg-emerald-50 text-emerald-800",
};

const orgColor: Record<string, string> = {
  Ares: "bg-navy text-white",
  Portco: "bg-slate-100 text-slate-700",
  Board: "bg-amber-50 text-amber-800",
  Advisor: "bg-slate-50 text-slate-500 border border-slate-200",
};

export function SteercoCard({ steerco }: { steerco: Steerco }) {
  const [openDialog, setOpenDialog] = useState(false);
  const portco = getPortco(steerco.portcoId)!;
  const linkedInitiatives = initiativesByPortco(steerco.portcoId).filter(
    (i) => i.steercoId === steerco.id,
  );
  const linkedTaskForces = allTaskForces.filter((t) => t.steercoId === steerco.id);
  const oldDecisions = steerco.openDecisions.filter((d) => daysAgo(d.raisedDate) > 7);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            <PortcoBadge portcoId={steerco.portcoId} />
            <span className="text-[10px] uppercase tracking-wide text-slate-500 font-medium">
              {steerco.cadence}
            </span>
          </div>
          {oldDecisions.length > 0 && (
            <span className="inline-flex items-center gap-1 text-[10px] text-red-700 font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              {oldDecisions.length} aging
            </span>
          )}
        </div>
        <CardTitle className="text-sm leading-snug">{steerco.name}</CardTitle>
        {steerco.cadenceNote && (
          <p className="text-[10px] text-slate-500 italic mt-0.5">{steerco.cadenceNote}</p>
        )}
      </CardHeader>

      <CardContent className="space-y-3 flex-1">
        {/* Meeting dates */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-sm border border-slate-200 px-2.5 py-2">
            <div className="text-[10px] uppercase tracking-wide text-slate-500">Next</div>
            <div className="text-xs font-semibold text-slate-900 mt-0.5">
              {shortDate(steerco.nextMeetingDate)}
            </div>
            <div className="text-[10px] text-slate-500">{relativeDate(steerco.nextMeetingDate)}</div>
          </div>
          <div className="rounded-sm border border-slate-200 px-2.5 py-2">
            <div className="text-[10px] uppercase tracking-wide text-slate-500">Last</div>
            <div className="text-xs font-semibold text-slate-900 mt-0.5">
              {shortDate(steerco.lastMeetingDate)}
            </div>
            <div className="text-[10px] text-slate-500">{relativeDate(steerco.lastMeetingDate)}</div>
          </div>
        </div>

        {/* Members */}
        <div>
          <div className="text-[10px] uppercase tracking-wide text-slate-500 mb-1.5">
            Members ({steerco.members.length})
          </div>
          <div className="flex flex-wrap gap-1">
            {steerco.members.slice(0, 6).map((m, i) => (
              <span
                key={i}
                title={`${m.name} · ${m.title}`}
                className={cn(
                  "inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm text-[10px]",
                  orgColor[m.org ?? "Portco"],
                )}
              >
                <Initials name={m.name} />
                <span className="truncate max-w-[80px]">{m.name.split(" ").slice(-1)[0]}</span>
              </span>
            ))}
            {steerco.members.length > 6 && (
              <span className="text-[10px] text-slate-500 px-1.5 py-0.5">
                +{steerco.members.length - 6}
              </span>
            )}
          </div>
        </div>

        {/* Open decisions */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="text-[10px] uppercase tracking-wide text-slate-500">
              Open Decisions ({steerco.openDecisions.length})
            </div>
          </div>
          <ul className="space-y-1.5">
            {steerco.openDecisions.slice(0, 2).map((d, i) => {
              const aging = daysAgo(d.raisedDate) > 7;
              return (
                <li key={i} className="text-xs leading-snug flex items-start gap-2">
                  <span className={cn("inline-flex shrink-0 px-1.5 py-0.5 rounded-sm text-[10px] uppercase tracking-wide font-medium", decisionTypeColor[d.type])}>
                    {d.type}
                  </span>
                  <span className="text-slate-700 flex-1">{d.description}</span>
                  {aging && <span className="text-[10px] text-red-700 font-semibold shrink-0">{daysAgo(d.raisedDate)}d</span>}
                </li>
              );
            })}
            {steerco.openDecisions.length > 2 && (
              <li className="text-[10px] text-slate-500">+{steerco.openDecisions.length - 2} more</li>
            )}
          </ul>
        </div>

        {/* Footer counts */}
        <div className="flex items-center gap-3 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
          <span className="tabular"><b className="text-slate-900">{linkedInitiatives.length}</b> initiatives</span>
          <span className="tabular"><b className="text-slate-900">{linkedTaskForces.length}</b> task forces</span>
        </div>
      </CardContent>

      <div className="px-4 pb-3">
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="w-full">
              View detail <ChevronRight className="h-3 w-3" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <SteercoDetailDialog steerco={steerco} />
          </DialogContent>
        </Dialog>
      </div>
    </Card>
  );
}

function SteercoDetailDialog({ steerco }: { steerco: Steerco }) {
  const portco = getPortco(steerco.portcoId)!;
  const linkedInitiatives = initiativesByPortco(steerco.portcoId).filter(
    (i) => i.steercoId === steerco.id,
  );
  return (
    <div className="p-4 sm:p-6 max-h-[88vh] overflow-y-auto thin-scroll">
      <div className="flex items-center gap-2 mb-2">
        <PortcoBadge portcoId={steerco.portcoId} />
        <span className="text-[10px] uppercase tracking-wide text-slate-500">{steerco.cadence}</span>
      </div>
      <DialogTitle>{steerco.name}</DialogTitle>
      <p className="text-xs text-slate-500 mt-1">{portco.name}</p>
      <Separator className="my-4" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <h4 className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-2">Members</h4>
          <ul className="space-y-1.5">
            {steerco.members.map((m, i) => (
              <li key={i} className="flex items-center gap-2 text-xs">
                <span className={cn("inline-flex h-5 px-1.5 items-center rounded-sm text-[10px]", orgColor[m.org ?? "Portco"])}>
                  {m.org ?? "Portco"}
                </span>
                <div>
                  <div className="font-medium text-slate-800">{m.name}</div>
                  <div className="text-[10px] text-slate-500">{m.title}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-2">Initiatives ({linkedInitiatives.length})</h4>
          <ul className="space-y-1">
            {linkedInitiatives.map((i) => (
              <li key={i.id} className="text-xs flex items-center justify-between gap-2 py-1 border-b border-slate-100 last:border-0">
                <span className="text-slate-700 truncate">{i.name}</span>
                <span className="text-[10px] text-slate-500 shrink-0">{i.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Separator className="my-4" />

      <div>
        <h4 className="text-[10px] uppercase tracking-wide text-slate-500 font-semibold mb-2">
          Open Decisions ({steerco.openDecisions.length})
        </h4>
        <ul className="space-y-2">
          {steerco.openDecisions.map((d, i) => {
            const aging = daysAgo(d.raisedDate) > 7;
            return (
              <li key={i} className="rounded-sm border border-slate-200 px-3 py-2 flex items-start gap-3">
                <span className={cn("inline-flex shrink-0 px-1.5 py-0.5 rounded-sm text-[10px] uppercase tracking-wide font-medium", decisionTypeColor[d.type])}>
                  {d.type}
                </span>
                <div className="flex-1">
                  <div className="text-xs text-slate-800">{d.description}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Owner: {d.owner} · Raised {relativeDate(d.raisedDate)}</div>
                </div>
                {aging && (
                  <span className="text-[10px] text-red-700 font-semibold shrink-0 inline-flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> aging
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function Initials({ name }: { name: string }) {
  const parts = name.split(" ");
  const initials = ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
  return <span className="font-semibold tabular text-[10px]">{initials}</span>;
}
