import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { formatDistanceToNow } from "date-fns"
import type { AnalyticsEvent } from "@/lib/types"

interface EventFeedProps {
  events: AnalyticsEvent[]
}

const eventIcons: Record<string, string> = {
  button_click: "🖱️",
  form_submit: "📝",
  video_play: "▶️",
  download: "📥",
  scroll_depth: "📜",
  feature_used: "⚡",
  error: "❌",
}

export function EventFeed({ events }: EventFeedProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Event Feed</CardTitle>
        <CardDescription>Recent user interactions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {events.slice(0, 10).map((event) => (
            <div key={event.id} className="flex items-start gap-3 border-b border-border pb-3 last:border-0 last:pb-0">
              <span className="text-lg">{eventIcons[event.event_name] || "📊"}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{event.event_name.replace(/_/g, " ")}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {event.city && event.country ? `${event.city}, ${event.country}` : "Unknown location"}
                </p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {formatDistanceToNow(new Date(event.created_at), { addSuffix: true })}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
