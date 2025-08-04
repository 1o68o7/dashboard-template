import { Suspense } from "react";
import { KPICards } from "./_components/kpi-cards";
import { SystemHealthChart } from "./_components/system-health-chart";
import { UserActivityChart } from "./_components/user-activity-chart";
import { TopErrorsTable } from "./_components/top-errors-table";
import { RecentActivityFeed } from "./_components/recent-activity-feed";
import { SecurityAlertsPanel } from "./_components/security-alerts-panel";

export default function SuperadminDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      {/* KPIs principaux */}
      <Suspense fallback={<div>Chargement des KPIs...</div>}>
        <KPICards />
      </Suspense>

      {/* Graphiques de monitoring */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        <Suspense fallback={<div>Chargement du monitoring système...</div>}>
          <SystemHealthChart />
        </Suspense>
        <Suspense fallback={<div>Chargement de l'activité utilisateur...</div>}>
          <UserActivityChart />
        </Suspense>
      </div>

      {/* Tableaux et alertes */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Suspense fallback={<div>Chargement des erreurs...</div>}>
            <TopErrorsTable />
          </Suspense>
        </div>
        <div>
          <Suspense fallback={<div>Chargement des alertes...</div>}>
            <SecurityAlertsPanel />
          </Suspense>
        </div>
      </div>

      {/* Flux d'activité récente */}
      <Suspense fallback={<div>Chargement de l'activité récente...</div>}>
        <RecentActivityFeed />
      </Suspense>
    </div>
  );
}