"use client"

import { createClient } from "@/lib/supabase/client"
import { useEffect, useState } from "react"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useAnalytics(days = 7) {
  const { data, error, isLoading, mutate } = useSWR(
    `/api/metrics?days=${days}`,
    fetcher,
    { refreshInterval: 30000 }, // Refresh every 30 seconds
  )

  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const supabase = createClient()

    // Set up real-time subscriptions
    const channel = supabase
      .channel("analytics-realtime")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "analytics_events" }, () => mutate())
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "page_views" }, () => mutate())
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "api_calls" }, () => mutate())
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "business_kpis" }, () => mutate())
      .subscribe((status) => {
        setIsConnected(status === "SUBSCRIBED")
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [mutate])

  return {
    data,
    error,
    isLoading,
    isConnected,
    mutate,
  }
}
