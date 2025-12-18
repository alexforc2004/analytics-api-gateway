-- Analytics API Gateway Database Schema
-- Creates tables for tracking events, page views, API calls, and business KPIs

-- Table for generic analytics events (clicks, interactions, custom events)
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name TEXT NOT NULL,
  event_data JSONB DEFAULT '{}',
  session_id TEXT,
  user_agent TEXT,
  ip_address TEXT,
  country TEXT,
  city TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for page view tracking
CREATE TABLE IF NOT EXISTS page_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  path TEXT NOT NULL,
  referrer TEXT,
  user_agent TEXT,
  session_id TEXT,
  ip_address TEXT,
  country TEXT,
  city TEXT,
  duration_ms INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for API call metrics
CREATE TABLE IF NOT EXISTS api_calls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  endpoint TEXT NOT NULL,
  method TEXT NOT NULL,
  status_code INTEGER NOT NULL,
  latency_ms INTEGER NOT NULL,
  request_size INTEGER,
  response_size INTEGER,
  error_message TEXT,
  ip_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for business KPI snapshots
CREATE TABLE IF NOT EXISTS business_kpis (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kpi_name TEXT NOT NULL,
  kpi_value NUMERIC NOT NULL,
  kpi_unit TEXT,
  metadata JSONB DEFAULT '{}',
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at ON analytics_events(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_events_event_name ON analytics_events(event_name);
CREATE INDEX IF NOT EXISTS idx_page_views_created_at ON page_views(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_path ON page_views(path);
CREATE INDEX IF NOT EXISTS idx_api_calls_created_at ON api_calls(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_api_calls_endpoint ON api_calls(endpoint);
CREATE INDEX IF NOT EXISTS idx_api_calls_status_code ON api_calls(status_code);
CREATE INDEX IF NOT EXISTS idx_business_kpis_recorded_at ON business_kpis(recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_business_kpis_name ON business_kpis(kpi_name);

-- Enable Row Level Security (public read for analytics, service role for writes)
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_calls ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_kpis ENABLE ROW LEVEL SECURITY;

-- Allow anonymous reads for dashboard display
CREATE POLICY "Allow anonymous read for analytics_events" ON analytics_events FOR SELECT USING (true);
CREATE POLICY "Allow anonymous read for page_views" ON page_views FOR SELECT USING (true);
CREATE POLICY "Allow anonymous read for api_calls" ON api_calls FOR SELECT USING (true);
CREATE POLICY "Allow anonymous read for business_kpis" ON business_kpis FOR SELECT USING (true);

-- Allow anonymous inserts for tracking (in production, you'd want API key validation)
CREATE POLICY "Allow anonymous insert for analytics_events" ON analytics_events FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous insert for page_views" ON page_views FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous insert for api_calls" ON api_calls FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow anonymous insert for business_kpis" ON business_kpis FOR INSERT WITH CHECK (true);

-- Enable realtime for live dashboard updates
ALTER PUBLICATION supabase_realtime ADD TABLE analytics_events;
ALTER PUBLICATION supabase_realtime ADD TABLE page_views;
ALTER PUBLICATION supabase_realtime ADD TABLE api_calls;
ALTER PUBLICATION supabase_realtime ADD TABLE business_kpis;
