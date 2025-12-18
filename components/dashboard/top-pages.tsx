import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { PageView } from "@/lib/types"

interface TopPagesProps {
  pageViews: PageView[]
}

export function TopPages({ pageViews }: TopPagesProps) {
  // Group by path and count
  const pageCounts = pageViews.reduce(
    (acc, pv) => {
      acc[pv.path] = (acc[pv.path] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const sortedPages = Object.entries(pageCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)

  const maxCount = sortedPages[0]?.[1] || 1

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Pages</CardTitle>
        <CardDescription>Most visited pages</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedPages.map(([path, count]) => (
            <div key={path} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{path}</span>
                <span className="text-sm text-muted-foreground">{count} views</span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${(count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
