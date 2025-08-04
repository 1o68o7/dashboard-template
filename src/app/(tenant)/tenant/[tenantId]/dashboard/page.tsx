import { Suspense } from "react";
import { TenantDashboardMetrics } from "./_components/tenant-dashboard-metrics";
import { TenantLogsChart } from "./_components/tenant-logs-chart";
import { TenantSourcesPanel } from "./_components/tenant-sources-panel";
import { TenantRecentLogs } from "./_components/tenant-recent-logs";
import { TenantQuickActions } from "./_components/tenant-quick-actions";
import { TenantUsageAlert } from "./_components/tenant-usage-alert";

interface TenantDashboardPageProps {
  params: {
    tenantId: string;
  };
}

export default function TenantDashboardPage({ params }: TenantDashboardPageProps) {
  const { tenantId } = params;

  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      {/* Usage Alert (si proche des limites) */}
      <Suspense fallback={null}>
        <TenantUsageAlert tenantId={tenantId} />
      </Suspense>

      {/* Quick Actions */}
      <TenantQuickActions tenantId={tenantId} />

      {/* Metrics Cards */}
      <Suspense fallback={<div>Chargement des métriques...</div>}>
        <TenantDashboardMetrics tenantId={tenantId} />
      </Suspense>

      {/* Charts and Panels */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Suspense fallback={<div>Chargement du graphique...</div>}>
            <TenantLogsChart tenantId={tenantId} />
          </Suspense>
        </div>
        <div>
          <Suspense fallback={<div>Chargement des sources...</div>}>
            <TenantSourcesPanel tenantId={tenantId} />
          </Suspense>
        </div>
      </div>

      {/* Recent Logs Table */}
      <Suspense fallback={<div>Chargement des logs récents...</div>}>
        <TenantRecentLogs tenantId={tenantId} />
      </Suspense>
    </div>
  );
}