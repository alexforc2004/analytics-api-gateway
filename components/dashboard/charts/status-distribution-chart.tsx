"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts"

interface StatusDistributionChartProps {
  data: { code: string; count: number; percentage: number }[]
}

const COLORS: Record<string, string> = {
  "2XX": "#10b981",
  "3XX": "#3b82f6",
  "4XX": "#f59e0b",
  "5XX": "#ef4444",
}

const chartConfig = {
  "2XX": { label: "Success (2XX)", color: "#10b981" },
  "3XX": { label: "Redirect (3XX)", color: "#3b82f6" },
  "4XX": { label: "Client Error (4XX)", color: "#f59e0b" },
  "5XX": { label: "Server Error (5XX)", color: "#ef4444" },
  count: { label: "Requests" },
}

export function StatusDistributionChart({ data }: StatusDistributionChartProps) {
  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Status Distribution</CardTitle>
          <CardDescription>Response status codes breakdown</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center text-muted-foreground">No data available</div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Status Distribution</CardTitle>
        <CardDescription>Response status codes breakdown</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="count"
                nameKey="code"
                label={({ code, percentage }) => `${code}: ${percentage}%`}
              >
                {data.map((entry) => (
                  <Cell key={entry.code} fill={COLORS[entry.code] || "#6b7280"} />
                ))}
              </Pie>
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name) => (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">
                          {chartConfig[name as keyof typeof chartConfig]?.label || name}
                        </span>
                        <span className="font-mono font-medium">{value}</span>
                      </div>
                    )}
                  />
                }
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
