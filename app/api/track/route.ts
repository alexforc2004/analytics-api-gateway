import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { event_name, event_data, session_id } = body

    if (!event_name) {
      return NextResponse.json({ error: "event_name is required" }, { status: 400 })
    }

    const supabase = await createClient()

    const ip_address = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip")
    const user_agent = request.headers.get("user-agent")

    const { data, error } = await supabase
      .from("analytics_events")
      .insert({
        event_name,
        event_data: event_data || {},
        session_id,
        ip_address,
        user_agent,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }
}
