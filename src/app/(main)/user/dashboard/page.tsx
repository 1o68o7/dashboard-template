import { Suspense } from "react";
import { UserMetricsCards } from "./_components/user-metrics-cards";
import { LogsVolumeChart } from "./_components/logs-volume-chart";
import { RecentLogsTable } from "./_components/recent-logs-table";
import { SourcesStatusPanel } from "./_components/sources-status-panel";
import { AlertsPanel } from "./_components/alerts-panel";
import { QuickActions } from "./_components/quick-actions";

export default function UserDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      {/* Quick Actions */}
      <QuickActions />

      {/* Metrics Cards */}
      <Suspense fallback={<div>Chargement des métriques...</div>}>
        <UserMetricsCards />
      </Suspense>

      {/* Charts and Panels */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Suspense fallback={<div>Chargement du graphique...</div>}>
            <LogsVolumeChart />
          </Suspense>
        </div>
        <div className="space-y-4">
          <Suspense fallback={<div>Chargement des sources...</div>}>
            <SourcesStatusPanel />
          </Suspense>
          <Suspense fallback={<div>Chargement des alertes...</div>}>
            <AlertsPanel />
          </Suspense>
        </div>
      </div>

      {/* Recent Logs Table */}
      <Suspense fallback={<div>Chargement des logs récents...</div>}>
        <RecentLogsTable />
      </Suspense>
    </div>
  );
}