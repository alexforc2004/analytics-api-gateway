"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { useAnalytics } from "@/hooks/use-analytics"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, MousePointer, Eye, Download } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

const eventTypeIcons: Record<string, typeof MousePointer> = {
  click: MousePointer,
  view: Eye,
  download: Download,
  default: FileText,
}

export default function EventsPage() {
  const { data, isLoading } = useAnalytics()

  const events = data?.events || []

  // Group events by type
  const eventsByType = events.reduce((acc: Record<string, number>, event: { event_type: string }) => {
    acc[event.event_type] = (acc[event.event_type] || 0) + 1
    return acc
  }, {})

  const eventTypes = Object.entries(eventsByType).sort(([, a], [, b]) => (b as number) - (a as number))

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Events</h1>
          <p className="text-muted-foreground mt-1">Track custom events and user interactions</p>
        </div>

        {/* Event Type Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {eventTypes.slice(0, 4).map(([type, count]) => {
            const Icon = eventTypeIcons[type] || eventTypeIcons.default
            return (
              <Card key={type}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground capitalize">{type}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{(count as number).toLocaleString()}</div>
                </CardContent>
              </Card>
            )
          })}
          {eventTypes.length === 0 && (
            <Card className="col-span-4">
              <CardContent className="flex items-center justify-center h-24 text-muted-foreground">
                No events recorded yet
              </CardContent>
            </Card>
          )}
        </div>

        {/* Event Stream */}
        <Card>
          <CardHeader>
            <CardTitle>Event Stream</CardTitle>
            <CardDescription>Real-time event feed</CardDescription>
          </CardHeader>
          <CardContent>
            {events.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No events have been tracked yet</p>
                <p className="text-sm mt-2">Use the /api/track endpoint to start recording events</p>
              </div>
            ) : (
              <div className="space-y-4">
                {events.slice(0, 20).map(
                  (event: {
                    id: string
                    event_type: string
                    event_name: string
                    properties: Record<string, unknown> | null
                    created_at: string
                  }) => {
                    const Icon = eventTypeIcons[event.event_type] || eventTypeIcons.default
                    return (
                      <div key={event.id} className="flex items-start gap-4 border-b border-border pb-4 last:border-0">
                        <div className="rounded-full bg-muted p-2">
                          <Icon className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-foreground">{event.event_name}</span>
                            <Badge variant="secondary" className="text-xs capitalize">
                              {event.event_type}
                            </Badge>
                          </div>
                          {event.properties && Object.keys(event.properties).length > 0 && (
                            <div className="mt-1 text-xs text-muted-foreground font-mono">
                              {JSON.stringify(event.properties)}
                            </div>
                          )}
                          <span className="text-xs text-muted-foreground mt-1 block">
                            {formatDistanceToNow(new Date(event.created_at), { addSuffix: true })}
                          </span>
                        </div>
                      </div>
                    )
                  },
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
