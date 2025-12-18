import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const searchParams = request.nextUrl.searchParams
    const days = Number.parseInt(searchParams.get("days") || "7")

    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)
    const startDateStr = startDate.toISOString()

    // Fetch all data in parallel
    const [
      { data: apiCalls, error: apiError },
      { data: pageViews, error: pageError },
      { data: events, error: eventError },
      { data: kpis, error: kpiError },
    ] = await Promise.all([
      supabase.from("api_calls").select("*").gte("created_at", startDateStr).order("created_at", { ascending: false }),
      supabase.from("page_views").select("*").gte("created_at", startDateStr).order("created_at", { ascending: false }),
      supabase
        .from("analytics_events")
        .select("*")
        .gte("created_at", startDateStr)
        .order("created_at", { ascending: false }),
      supabase
        .from("business_kpis")
        .select("*")
        .gte("recorded_at", startDateStr)
        .order("recorded_at", { ascending: false }),
    ])

    if (apiError || pageError || eventError || kpiError) {
      return NextResponse.json({ error: "Failed to fetch metrics" }, { status: 500 })
    }

    // Calculate summary metrics
    const totalRequests = apiCalls?.length || 0
    const totalPageViews = pageViews?.length || 0
    const totalEvents = events?.length || 0

    const avgLatency = apiCalls?.length
      ? Math.round(apiCalls.reduce((sum, call) => sum + call.latency_ms, 0) / apiCalls.length)
      : 0

    const errorCount = apiCalls?.filter((call) => call.status_code >= 400).length || 0
    const errorRate = totalRequests > 0 ? (errorCount / totalRequests) * 100 : 0
    const successRate = 100 - errorRate

    const dataTransfer = apiCalls?.reduce((sum, call) => sum + (call.response_size || 0), 0) || 0

    // Status code distribution
    const statusCodes: Record<string, number> = {}
    apiCalls?.forEach((call) => {
      const codeGroup = `${Math.floor(call.status_code / 100)}XX`
      statusCodes[codeGroup] = (statusCodes[codeGroup] || 0) + 1
    })

    const statusDistribution = Object.entries(statusCodes).map(([code, count]) => ({
      code,
      count,
      percentage: totalRequests > 0 ? Math.round((count / totalRequests) * 100) : 0,
    }))

    return NextResponse.json({
      summary: {
        totalRequests,
        totalPageViews,
        totalEvents,
        avgLatency,
        errorRate: Math.round(errorRate * 10) / 10,
        successRate: Math.round(successRate * 10) / 10,
        dataTransfer,
      },
      statusDistribution,
      apiCalls,
      pageViews,
      events,
      kpis,
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch metrics" }, { status: 500 })
  }
}
