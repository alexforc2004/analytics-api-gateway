"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { RequestsChart } from "@/components/dashboard/charts/requests-chart"
import { LatencyChart } from "@/components/dashboard/charts/latency-chart"
import { StatusDistributionChart } from "@/components/dashboard/charts/status-distribution-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { useAnalytics } from "@/hooks/use-analytics"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, Clock, AlertTriangle, CheckCircle } from "lucide-react"

export default function ApiMetricsPage() {
  const { data, isLoading } = useAnalytics()

  const apiCalls = data?.apiCalls || []
  const requestsTimeSeries = data?.requestsTimeSeries || []
  const latencyTimeSeries = data?.latencyTimeSeries || []
  const statusDistribution = data?.statusDistribution || []

  // Calculate metrics
  const totalRequests = apiCalls.length
  const avgLatency =
    apiCalls.length > 0
      ? Math.round(apiCalls.reduce((sum: number, c: { latency_ms: number }) => sum + c.latency_ms, 0) / apiCalls.length)
      : 0
  const successRate =
    apiCalls.length > 0
      ? Math.round(
          (apiCalls.filter((c: { status_code: number }) => c.status_code >= 200 && c.status_code < 300).length /
            apiCalls.length) *
            100,
        )
      : 0
  const errorCount = apiCalls.filter((c: { status_code: number }) => c.status_code >= 400).length

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">API Metrics</h1>
          <p className="text-muted-foreground mt-1">Monitor API performance and usage patterns</p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Requests</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{totalRequests.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg Latency</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{avgLatency}ms</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Success Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{successRate}%</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Errors</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{errorCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <RequestsChart data={requestsTimeSeries} />
          <LatencyChart data={latencyTimeSeries} />
        </div>

        {/* Status Distribution & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StatusDistributionChart data={statusDistribution} />
          <RecentActivity apiCalls={apiCalls} />
        </div>
      </main>
    </div>
  )
}
