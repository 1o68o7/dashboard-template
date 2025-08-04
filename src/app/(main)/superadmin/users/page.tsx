import { Suspense } from "react";
import { UsersStatsCards } from "./_components/users-stats-cards";
import { UsersDataTable } from "./_components/users-data-table";
import { ActiveSessionsPanel } from "./_components/active-sessions-panel";
import { UserFilters } from "./_components/user-filters";

export default function SuperadminUsersPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      {/* Statistics Cards */}
      <Suspense fallback={<div>Chargement des statistiques...</div>}>
        <UsersStatsCards />
      </Suspense>

      {/* Filters and Actions */}
      <UserFilters />

      {/* Main Content Grid */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-4">
        {/* Users Table */}
        <div className="lg:col-span-3">
          <Suspense fallback={<div>Chargement des utilisateurs...</div>}>
            <UsersDataTable />
          </Suspense>
        </div>

        {/* Active Sessions Panel */}
        <div>
          <Suspense fallback={<div>Chargement des sessions...</div>}>
            <ActiveSessionsPanel />
          </Suspense>
        </div>
      </div>
    </div>
  );
}