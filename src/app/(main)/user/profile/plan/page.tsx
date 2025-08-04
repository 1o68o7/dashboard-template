import { Suspense } from "react";
import { CurrentPlanCard } from "./_components/current-plan-card";
import { UsageMetrics } from "./_components/usage-metrics";
import { PlanUpgrade } from "./_components/plan-upgrade";

export default function PlanPage() {
  return (
    <div className="@container/main flex flex-col gap-6">
      {/* Current Plan */}
      <Suspense fallback={<div>Chargement du plan...</div>}>
        <CurrentPlanCard />
      </Suspense>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Usage Metrics */}
        <div className="lg:col-span-2">
          <Suspense fallback={<div>Chargement de l'utilisation...</div>}>
            <UsageMetrics />
          </Suspense>
        </div>

        {/* Plan Upgrade */}
        <div>
          <PlanUpgrade />
        </div>
      </div>
    </div>
  );
}