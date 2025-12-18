"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { PageViewsChart } from "@/components/dashboard/charts/page-views-chart"
import { useAnalytics } from "@/hooks/use-analytics"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, TrendingUp, Clock, Users } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

export default function PageAnalyticsPage() {
  const { data, isLoading } = useAnalytics()

  const pageViews = data?.pageViews || []
  const pageViewsTimeSeries = data?.pageViewsTimeSeries || []

  // Calculate top pages
  const pageStats = pageViews.reduce((acc: Record<string, number>, pv: { path: string }) => {
    acc[pv.path] = (acc[pv.path] || 0) + 1
    return acc
  }, {})

  const topPages = Object.entries(pageStats)
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 10)

  const totalViews = pageViews.length
  const uniquePaths = Object.keys(pageStats).length
  const avgViewsPerPage = uniquePaths > 0 ? Math.round(totalViews / uniquePaths) : 0

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Page Analytics</h1>
          <p className="text-muted-foreground mt-1">Track page views and visitor engagement</p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Views</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{totalViews.toLocaleString()}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Unique Pages</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{uniquePaths}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg Views/Page</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{avgViewsPerPage}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Last 7 Days</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {pageViewsTimeSeries.reduce((sum: number, d: { views: number }) => sum + d.views, 0)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <PageViewsChart data={pageViewsTimeSeries} />

          <Card>
            <CardHeader>
              <CardTitle>Top Pages</CardTitle>
              <CardDescription>Most visited pages by view count</CardDescription>
            </CardHeader>
            <CardContent>
              {topPages.length === 0 ? (
                <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                  No page data available
                </div>
              ) : (
                <div className="space-y-4">
                  {topPages.map(([path, count], index) => (
                    <div key={path} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-muted-foreground w-6">{index + 1}</span>
                        <span className="text-sm font-medium text-foreground truncate max-w-[300px]">{path}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{(count as number).toLocaleString()} views</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Page Views */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Page Views</CardTitle>
            <CardDescription>Latest visitor activity</CardDescription>
          </CardHeader>
          <CardContent>
            {pageViews.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No page views recorded yet</div>
            ) : (
              <div className="space-y-3">
                {pageViews
                  .slice(0, 10)
                  .map((pv: { id: string; path: string; referrer: string | null; created_at: string }) => (
                    <div
                      key={pv.id}
                      className="flex items-center justify-between border-b border-border pb-3 last:border-0"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium text-foreground">{pv.path}</span>
                        {pv.referrer && <span className="text-xs text-muted-foreground">from {pv.referrer}</span>}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(pv.created_at), { addSuffix: true })}
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
