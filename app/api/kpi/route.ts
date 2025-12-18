import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { kpi_name, kpi_value, kpi_unit, metadata } = body

    if (!kpi_name || kpi_value === undefined) {
      return NextResponse.json({ error: "kpi_name and kpi_value are required" }, { status: 400 })
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from("business_kpis")
      .insert({
        kpi_name,
        kpi_value,
        kpi_unit,
        metadata: metadata || {},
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
