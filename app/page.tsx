"use client"

import { EventFeed } from "@/components/dashboard/event-feed"
import { LiveIndicator } from "@/components/dashboard/live-indicator"
import { MetricCard } from "@/components/dashboard/metric-card"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { Sidebar } from "@/components/dashboard/sidebar"
import { TopPages } from "@/components/dashboard/top-pages"
import { LatencyChart } from "@/components/dashboard/charts/latency-chart"
import { RequestsChart } from "@/components/dashboard/charts/requests-chart"
import { StatusDistributionChart } from "@/components/dashboard/charts/status-distribution-chart"
import { useAnalytics } from "@/hooks/use-analytics"
import { Activity, Clock, Globe, Server, TrendingUp, Zap } from "lucide-react"
import { useMemo } from "react"

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B"
  const k = 1024
  const sizes = ["B", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${Number.parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}

export default function DashboardPage() {
  const { data, isLoading, isConnected } = useAnalytics(7)

  const chartData = useMemo(() => {
    if (!data?.apiCalls) return { requests: [], latency: [] }

    // Group API calls by date
    const byDate: Record<string, { requests: number; errors: number; latencies: number[] }> = {}

    data.apiCalls.forEach((call: { created_at: string; status_code: number; latency_ms: number }) => {
      const date = new Date(call.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
      if (!byDate[date]) {
        byDate[date] = { requests: 0, errors: 0, latencies: [] }
      }
      byDate[date].requests++
      if (call.status_code >= 400) byDate[date].errors++
      byDate[date].latencies.push(call.latency_ms)
    })

    const sortedDates = Object.keys(byDate).reverse()

    const requests = sortedDates.map((date) => ({
      date,
      requests: byDate[date].requests,
      errors: byDate[date].errors,
    }))

    const latency = sortedDates.map((date) => {
      const latencies = byDate[date].latencies.sort((a, b) => a - b)
      const len = latencies.length
      return {
        date,
        p50: latencies[Math.floor(len * 0.5)] || 0,
        p95: latencies[Math.floor(len * 0.95)] || 0,
        p99: latencies[Math.floor(len * 0.99)] || 0,
      }
    })

    return { requests, latency }
  }, [data?.apiCalls])

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <main className="flex-1 ml-64 p-8">
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-muted-foreground">Loading analytics...</div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Overview</h1>
              <p className="text-sm text-muted-foreground">Analytics for the last 7 days</p>
            </div>
            <LiveIndicator isConnected={isConnected} />
          </div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Total Requests"
              value={formatNumber(data?.summary?.totalRequests || 0)}
              trend={12.5}
              trendLabel="vs last week"
              icon={Server}
            />
            <MetricCard
              title="Page Views"
              value={formatNumber(data?.summary?.totalPageViews || 0)}
              trend={8.2}
              trendLabel="vs last week"
              icon={Globe}
            />
            <MetricCard
              title="Avg Latency"
              value={`${data?.summary?.avgLatency || 0}ms`}
              trend={-5.3}
              trendLabel="vs last week"
              icon={Clock}
            />
            <MetricCard
              title="Success Rate"
              value={`${data?.summary?.successRate || 0}%`}
              trend={2.1}
              trendLabel="vs last week"
              icon={TrendingUp}
            />
          </div>

          {/* Secondary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricCard
              title="Total Events"
              value={formatNumber(data?.summary?.totalEvents || 0)}
              subtitle="User interactions"
              icon={Activity}
            />
            <MetricCard
              title="Data Transfer"
              value={formatBytes(data?.summary?.dataTransfer || 0)}
              subtitle="Total response size"
              icon={Zap}
            />
            <MetricCard
              title="Error Rate"
              value={`${data?.summary?.errorRate || 0}%`}
              subtitle="4XX + 5XX responses"
              icon={Server}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RequestsChart data={chartData.requests} />
            <LatencyChart data={chartData.latency} />
          </div>

          {/* Status Distribution & Top Pages */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StatusDistributionChart data={data?.statusDistribution || []} />
            <TopPages pageViews={data?.pageViews || []} />
          </div>

          {/* Activity Feeds */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentActivity apiCalls={data?.apiCalls || []} />
            <EventFeed events={data?.events || []} />
          </div>
        </div>
      </main>
    </div>
  )
}
