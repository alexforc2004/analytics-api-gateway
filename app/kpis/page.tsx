"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { KpiChart } from "@/components/dashboard/charts/kpi-chart"
import { useAnalytics } from "@/hooks/use-analytics"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, Users, Target } from "lucide-react"

export default function KpisPage() {
  const { data, isLoading } = useAnalytics()

  const kpis = data?.kpis || []

  // Group KPIs by name and create time series
  const kpisByName = kpis.reduce(
    (
      acc: Record<string, { date: string; value: number }[]>,
      kpi: { kpi_name: string; value: number; recorded_at: string },
    ) => {
      if (!acc[kpi.kpi_name]) acc[kpi.kpi_name] = []
      acc[kpi.kpi_name].push({
        date: new Date(kpi.recorded_at).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        value: kpi.value,
      })
      return acc
    },
    {},
  )

  // Get latest values for each KPI
  const latestKpis = Object.entries(kpisByName).map(([name, data]) => ({
    name,
    value:
      (data as { date: string; value: number }[])[(data as { date: string; value: number }[]).length - 1]?.value || 0,
    data: data as { date: string; value: number }[],
  }))

  const kpiIcons: Record<string, typeof TrendingUp> = {
    revenue: DollarSign,
    users: Users,
    conversion: Target,
    default: TrendingUp,
  }

  const kpiColors: Record<string, string> = {
    revenue: "hsl(var(--chart-1))",
    users: "hsl(var(--chart-2))",
    conversion: "hsl(var(--chart-3))",
    engagement: "hsl(var(--chart-4))",
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Business KPIs</h1>
          <p className="text-muted-foreground mt-1">Track key performance indicators and business metrics</p>
        </div>

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {latestKpis.slice(0, 4).map((kpi) => {
            const Icon = kpiIcons[kpi.name.toLowerCase()] || kpiIcons.default
            const unit = kpi.name.toLowerCase() === "revenue" ? "$" : ""
            const suffix = kpi.name.toLowerCase() === "conversion" ? "%" : ""
            return (
              <Card key={kpi.name}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground capitalize">{kpi.name}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">
                    {unit}
                    {kpi.value.toLocaleString()}
                    {suffix}
                  </div>
                </CardContent>
              </Card>
            )
          })}
          {latestKpis.length === 0 && (
            <Card className="col-span-4">
              <CardContent className="flex items-center justify-center h-24 text-muted-foreground">
                No KPIs recorded yet
              </CardContent>
            </Card>
          )}
        </div>

        {/* KPI Charts */}
        {latestKpis.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {latestKpis.map((kpi) => (
              <KpiChart
                key={kpi.name}
                title={kpi.name.charAt(0).toUpperCase() + kpi.name.slice(1)}
                description={`${kpi.name} over time`}
                data={kpi.data}
                unit={kpi.name.toLowerCase() === "conversion" ? "%" : ""}
                color={kpiColors[kpi.name.toLowerCase()] || "hsl(var(--chart-1))"}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <TrendingUp className="h-12 w-12 mb-4 opacity-50" />
              <p>No KPI data available</p>
              <p className="text-sm mt-2">Use the /api/kpi endpoint to start recording KPIs</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
