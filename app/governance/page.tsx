"use client";
import { steercos, taskForces } from "@/lib/data/seed";
import { usePortfolioFilter, ALL_PORTCOS } from "@/components/portco-selector";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SteercoCard } from "@/components/steerco-card";
import { TaskForceCard } from "@/components/task-force-card";

export default function GovernancePage() {
  const portcoFilter = usePortfolioFilter();
  const filteredSteercos = steercos.filter(
    (s) => portcoFilter === ALL_PORTCOS || s.portcoId === portcoFilter,
  );
  const filteredTaskForces = taskForces.filter(
    (t) => portcoFilter === ALL_PORTCOS || t.portcoId === portcoFilter,
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="serif text-xl sm:text-2xl text-slate-900">Governance</h2>
        <p className="text-xs text-slate-500 mt-1">
          Portfolio → portco steerco → task force → initiative. Cadence is calibrated to hold phase and risk.
        </p>
      </div>

      <Tabs defaultValue="steercos">
        <TabsList>
          <TabsTrigger value="steercos">
            Steercos <span className="ml-1.5 text-slate-400 tabular">{filteredSteercos.length}</span>
          </TabsTrigger>
          <TabsTrigger value="taskforces">
            Task Forces <span className="ml-1.5 text-slate-400 tabular">{filteredTaskForces.length}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="steercos">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSteercos.map((s) => (
              <SteercoCard key={s.id} steerco={s} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="taskforces">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTaskForces.map((t) => (
              <TaskForceCard key={t.id} tf={t} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
