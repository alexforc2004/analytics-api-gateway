import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "./status-badge"
import { formatDistanceToNow } from "date-fns"
import type { ApiCall } from "@/lib/types"

interface RecentActivityProps {
  apiCalls: ApiCall[]
}

export function RecentActivity({ apiCalls }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent API Calls</CardTitle>
        <CardDescription>Latest requests to your API</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {apiCalls.slice(0, 8).map((call) => (
            <div
              key={call.id}
              className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-muted-foreground w-12">{call.method}</span>
                <span className="text-sm font-medium text-foreground truncate max-w-[200px]">{call.endpoint}</span>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge status={call.status_code} />
                <span className="text-xs text-muted-foreground w-16 text-right">{call.latency_ms}ms</span>
                <span className="text-xs text-muted-foreground w-20 text-right">
                  {formatDistanceToNow(new Date(call.created_at), { addSuffix: true })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
