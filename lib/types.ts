export interface AnalyticsEvent {
  id: string
  event_name: string
  event_data: Record<string, unknown>
  session_id: string | null
  user_agent: string | null
  ip_address: string | null
  country: string | null
  city: string | null
  created_at: string
}

export interface PageView {
  id: string
  path: string
  referrer: string | null
  user_agent: string | null
  session_id: string | null
  ip_address: string | null
  country: string | null
  city: string | null
  duration_ms: number | null
  created_at: string
}

export interface ApiCall {
  id: string
  endpoint: string
  method: string
  status_code: number
  latency_ms: number
  request_size: number | null
  response_size: number | null
  error_message: string | null
  ip_address: string | null
  created_at: string
}

export interface BusinessKpi {
  id: string
  kpi_name: string
  kpi_value: number
  kpi_unit: string | null
  metadata: Record<string, unknown>
  recorded_at: string
}

export interface DashboardMetrics {
  totalRequests: number
  totalPageViews: number
  totalEvents: number
  avgLatency: number
  errorRate: number
  successRate: number
  dataTransfer: number
}

export interface TimeSeriesData {
  date: string
  value: number
}

export interface StatusCodeDistribution {
  code: string
  count: number
  percentage: number
}
