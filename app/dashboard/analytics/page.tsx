import { RevenueChart, UserGrowthChart, TrafficSourcesChart, ConversionChart } from "@/components/dashboard/charts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { motion } from "framer-motion"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Analytics
        </h1>
        <p className="text-muted-foreground mt-2">
          Detailed insights and performance metrics
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <RevenueChart />
        <UserGrowthChart />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <TrafficSourcesChart />
        <ConversionChart />
      </div>
    </div>
  )
}
