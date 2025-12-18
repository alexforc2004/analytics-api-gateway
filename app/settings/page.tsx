"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Copy, Check, Database, Key, Webhook } from "lucide-react"
import { useState } from "react"

export default function SettingsPage() {
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  const apiEndpoints = [
    { method: "POST", path: "/api/track", description: "Track custom events" },
    { method: "POST", path: "/api/pageview", description: "Track page views" },
    { method: "POST", path: "/api/kpi", description: "Record business KPIs" },
    { method: "GET", path: "/api/metrics", description: "Fetch aggregated metrics" },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Configure your Analytics API Gateway</p>
        </div>

        <div className="grid gap-6 max-w-4xl">
          {/* API Endpoints */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Webhook className="h-5 w-5 text-primary" />
                <CardTitle>API Endpoints</CardTitle>
              </div>
              <CardDescription>Available endpoints for tracking analytics data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {apiEndpoints.map((endpoint) => (
                  <div key={endpoint.path} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-4">
                      <Badge variant={endpoint.method === "GET" ? "secondary" : "default"}>{endpoint.method}</Badge>
                      <code className="text-sm font-mono text-foreground">{endpoint.path}</code>
                    </div>
                    <span className="text-sm text-muted-foreground">{endpoint.description}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Usage Examples */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Key className="h-5 w-5 text-primary" />
                <CardTitle>Usage Examples</CardTitle>
              </div>
              <CardDescription>Code snippets to get started with the API</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Track Event Example */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Track Event</Label>
                <div className="relative">
                  <pre className="p-4 rounded-lg bg-muted text-sm font-mono overflow-x-auto">
                    {`fetch('/api/track', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    event_type: 'click',
    event_name: 'button_click',
    properties: { button_id: 'signup' }
  })
})`}
                  </pre>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() =>
                      copyToClipboard(
                        `fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event_type: 'click', event_name: 'button_click', properties: { button_id: 'signup' } }) })`,
                        "track",
                      )
                    }
                  >
                    {copied === "track" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Track Page View Example */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Track Page View</Label>
                <div className="relative">
                  <pre className="p-4 rounded-lg bg-muted text-sm font-mono overflow-x-auto">
                    {`fetch('/api/pageview', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    path: '/dashboard',
    referrer: 'https://google.com'
  })
})`}
                  </pre>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() =>
                      copyToClipboard(
                        `fetch('/api/pageview', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ path: '/dashboard', referrer: 'https://google.com' }) })`,
                        "pageview",
                      )
                    }
                  >
                    {copied === "pageview" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Record KPI Example */}
              <div>
                <Label className="text-sm font-medium mb-2 block">Record KPI</Label>
                <div className="relative">
                  <pre className="p-4 rounded-lg bg-muted text-sm font-mono overflow-x-auto">
                    {`fetch('/api/kpi', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    kpi_name: 'revenue',
    value: 1250.00,
    metadata: { currency: 'USD' }
  })
})`}
                  </pre>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2"
                    onClick={() =>
                      copyToClipboard(
                        `fetch('/api/kpi', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kpi_name: 'revenue', value: 1250.00, metadata: { currency: 'USD' } }) })`,
                        "kpi",
                      )
                    }
                  >
                    {copied === "kpi" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Database Info */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                <CardTitle>Database Tables</CardTitle>
              </div>
              <CardDescription>Supabase tables used for storing analytics data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {["analytics_events", "page_views", "api_calls", "business_kpis"].map((table) => (
                  <div key={table} className="p-3 rounded-lg bg-muted/50">
                    <code className="text-sm font-mono text-foreground">{table}</code>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
