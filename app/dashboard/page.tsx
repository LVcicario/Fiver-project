import { StatsCards } from "@/components/dashboard/stats-cards"
import { RevenueChart, UserGrowthChart, TrafficSourcesChart, ConversionChart } from "@/components/dashboard/charts"
import { DataTable } from "@/components/dashboard/data-table"
import { RecentActivity } from "@/components/dashboard/recent-activity"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <StatsCards />

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <RevenueChart />
        <UserGrowthChart />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <TrafficSourcesChart />
        <ConversionChart />
      </div>

      {/* Data Table and Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DataTable />
        </div>
        <div className="lg:col-span-1">
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
