"use client"

import { cn } from "@/lib/utils"

interface LiveIndicatorProps {
  isConnected: boolean
}

export function LiveIndicator({ isConnected }: LiveIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn("relative flex h-2 w-2", isConnected ? "animate-pulse" : "")}>
        <span
          className={cn(
            "absolute inline-flex h-full w-full rounded-full opacity-75",
            isConnected ? "animate-ping bg-emerald-500" : "bg-muted-foreground",
          )}
        />
        <span
          className={cn(
            "relative inline-flex h-2 w-2 rounded-full",
            isConnected ? "bg-emerald-500" : "bg-muted-foreground",
          )}
        />
      </span>
      <span className="text-xs text-muted-foreground">{isConnected ? "Live" : "Connecting..."}</span>
    </div>
  )
}
