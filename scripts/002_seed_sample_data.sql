-- Seed sample analytics data for demonstration

-- Sample page views (last 7 days)
INSERT INTO page_views (path, referrer, user_agent, session_id, country, city, duration_ms, created_at) VALUES
  ('/', 'https://google.com', 'Mozilla/5.0', 'sess_001', 'US', 'San Francisco', 4500, NOW() - INTERVAL '6 days'),
  ('/dashboard', '/', 'Mozilla/5.0', 'sess_001', 'US', 'San Francisco', 12000, NOW() - INTERVAL '6 days'),
  ('/pricing', 'https://twitter.com', 'Mozilla/5.0', 'sess_002', 'UK', 'London', 8000, NOW() - INTERVAL '5 days'),
  ('/', 'https://linkedin.com', 'Mozilla/5.0', 'sess_003', 'DE', 'Berlin', 3200, NOW() - INTERVAL '5 days'),
  ('/docs', '/', 'Mozilla/5.0', 'sess_003', 'DE', 'Berlin', 25000, NOW() - INTERVAL '4 days'),
  ('/api-reference', '/docs', 'Mozilla/5.0', 'sess_003', 'DE', 'Berlin', 18000, NOW() - INTERVAL '4 days'),
  ('/', 'direct', 'Mozilla/5.0', 'sess_004', 'JP', 'Tokyo', 5600, NOW() - INTERVAL '3 days'),
  ('/dashboard', '/', 'Mozilla/5.0', 'sess_004', 'JP', 'Tokyo', 9800, NOW() - INTERVAL '3 days'),
  ('/settings', '/dashboard', 'Mozilla/5.0', 'sess_004', 'JP', 'Tokyo', 4200, NOW() - INTERVAL '2 days'),
  ('/', 'https://google.com', 'Mozilla/5.0', 'sess_005', 'US', 'New York', 3800, NOW() - INTERVAL '2 days'),
  ('/pricing', '/', 'Mozilla/5.0', 'sess_005', 'US', 'New York', 15000, NOW() - INTERVAL '1 day'),
  ('/', 'https://github.com', 'Mozilla/5.0', 'sess_006', 'CA', 'Toronto', 4100, NOW() - INTERVAL '1 day'),
  ('/docs', '/', 'Mozilla/5.0', 'sess_006', 'CA', 'Toronto', 22000, NOW() - INTERVAL '12 hours'),
  ('/dashboard', '/', 'Mozilla/5.0', 'sess_007', 'AU', 'Sydney', 11000, NOW() - INTERVAL '6 hours'),
  ('/', 'direct', 'Mozilla/5.0', 'sess_008', 'US', 'Los Angeles', 2900, NOW() - INTERVAL '2 hours');

-- Sample API calls (last 7 days)
INSERT INTO api_calls (endpoint, method, status_code, latency_ms, request_size, response_size, created_at) VALUES
  ('/api/users', 'GET', 200, 45, 0, 2048, NOW() - INTERVAL '6 days'),
  ('/api/users', 'POST', 201, 120, 512, 256, NOW() - INTERVAL '6 days'),
  ('/api/auth/login', 'POST', 200, 89, 128, 512, NOW() - INTERVAL '5 days'),
  ('/api/data', 'GET', 200, 156, 0, 8192, NOW() - INTERVAL '5 days'),
  ('/api/users/123', 'GET', 404, 23, 0, 64, NOW() - INTERVAL '4 days'),
  ('/api/upload', 'POST', 500, 2500, 1048576, 128, NOW() - INTERVAL '4 days'),
  ('/api/data', 'GET', 200, 178, 0, 4096, NOW() - INTERVAL '3 days'),
  ('/api/auth/refresh', 'POST', 200, 34, 256, 512, NOW() - INTERVAL '3 days'),
  ('/api/users', 'GET', 200, 52, 0, 2048, NOW() - INTERVAL '2 days'),
  ('/api/data', 'POST', 201, 234, 1024, 256, NOW() - INTERVAL '2 days'),
  ('/api/webhooks', 'POST', 200, 12, 512, 64, NOW() - INTERVAL '1 day'),
  ('/api/auth/login', 'POST', 401, 45, 128, 64, NOW() - INTERVAL '1 day'),
  ('/api/users', 'GET', 200, 38, 0, 2048, NOW() - INTERVAL '12 hours'),
  ('/api/data', 'GET', 200, 145, 0, 16384, NOW() - INTERVAL '6 hours'),
  ('/api/data', 'DELETE', 204, 67, 0, 0, NOW() - INTERVAL '2 hours');

-- Sample analytics events (last 7 days)
INSERT INTO analytics_events (event_name, event_data, session_id, country, city, created_at) VALUES
  ('button_click', '{"button_id": "cta_hero", "page": "/"}', 'sess_001', 'US', 'San Francisco', NOW() - INTERVAL '6 days'),
  ('form_submit', '{"form_id": "signup", "success": true}', 'sess_001', 'US', 'San Francisco', NOW() - INTERVAL '6 days'),
  ('video_play', '{"video_id": "demo_1", "duration": 120}', 'sess_002', 'UK', 'London', NOW() - INTERVAL '5 days'),
  ('button_click', '{"button_id": "pricing_pro", "page": "/pricing"}', 'sess_002', 'UK', 'London', NOW() - INTERVAL '5 days'),
  ('download', '{"file": "whitepaper.pdf", "size": 2048000}', 'sess_003', 'DE', 'Berlin', NOW() - INTERVAL '4 days'),
  ('scroll_depth', '{"depth": 75, "page": "/docs"}', 'sess_003', 'DE', 'Berlin', NOW() - INTERVAL '4 days'),
  ('button_click', '{"button_id": "start_trial", "page": "/pricing"}', 'sess_004', 'JP', 'Tokyo', NOW() - INTERVAL '3 days'),
  ('form_submit', '{"form_id": "contact", "success": true}', 'sess_005', 'US', 'New York', NOW() - INTERVAL '2 days'),
  ('video_play', '{"video_id": "tutorial_1", "duration": 300}', 'sess_006', 'CA', 'Toronto', NOW() - INTERVAL '1 day'),
  ('button_click', '{"button_id": "docs_search", "page": "/docs"}', 'sess_006', 'CA', 'Toronto', NOW() - INTERVAL '12 hours'),
  ('feature_used', '{"feature": "export_csv"}', 'sess_007', 'AU', 'Sydney', NOW() - INTERVAL '6 hours'),
  ('error', '{"code": "NETWORK_ERROR", "page": "/dashboard"}', 'sess_008', 'US', 'Los Angeles', NOW() - INTERVAL '2 hours');

-- Sample business KPIs (last 7 days)
INSERT INTO business_kpis (kpi_name, kpi_value, kpi_unit, metadata, recorded_at) VALUES
  ('revenue', 12500.00, 'USD', '{"source": "stripe"}', NOW() - INTERVAL '6 days'),
  ('active_users', 1250, 'count', '{}', NOW() - INTERVAL '6 days'),
  ('conversion_rate', 3.2, 'percent', '{"funnel": "trial_to_paid"}', NOW() - INTERVAL '6 days'),
  ('revenue', 14200.00, 'USD', '{"source": "stripe"}', NOW() - INTERVAL '5 days'),
  ('active_users', 1380, 'count', '{}', NOW() - INTERVAL '5 days'),
  ('conversion_rate', 3.5, 'percent', '{"funnel": "trial_to_paid"}', NOW() - INTERVAL '5 days'),
  ('revenue', 13800.00, 'USD', '{"source": "stripe"}', NOW() - INTERVAL '4 days'),
  ('active_users', 1420, 'count', '{}', NOW() - INTERVAL '4 days'),
  ('conversion_rate', 3.8, 'percent', '{"funnel": "trial_to_paid"}', NOW() - INTERVAL '4 days'),
  ('revenue', 15600.00, 'USD', '{"source": "stripe"}', NOW() - INTERVAL '3 days'),
  ('active_users', 1510, 'count', '{}', NOW() - INTERVAL '3 days'),
  ('conversion_rate', 4.1, 'percent', '{"funnel": "trial_to_paid"}', NOW() - INTERVAL '3 days'),
  ('revenue', 16200.00, 'USD', '{"source": "stripe"}', NOW() - INTERVAL '2 days'),
  ('active_users', 1620, 'count', '{}', NOW() - INTERVAL '2 days'),
  ('conversion_rate', 4.0, 'percent', '{"funnel": "trial_to_paid"}', NOW() - INTERVAL '2 days'),
  ('revenue', 17800.00, 'USD', '{"source": "stripe"}', NOW() - INTERVAL '1 day'),
  ('active_users', 1750, 'count', '{}', NOW() - INTERVAL '1 day'),
  ('conversion_rate', 4.3, 'percent', '{"funnel": "trial_to_paid"}', NOW() - INTERVAL '1 day'),
  ('revenue', 18500.00, 'USD', '{"source": "stripe"}', NOW() - INTERVAL '6 hours'),
  ('active_users', 1820, 'count', '{}', NOW() - INTERVAL '6 hours'),
  ('conversion_rate', 4.5, 'percent', '{"funnel": "trial_to_paid"}', NOW() - INTERVAL '6 hours');
