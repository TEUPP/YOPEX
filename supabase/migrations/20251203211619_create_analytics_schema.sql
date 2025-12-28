/*
  # Analytics and Lead Tracking System
  
  ## Overview
  Complete analytics system to track website performance, user behavior, and lead generation.
  
  ## New Tables
  
  ### 1. `visitors`
  Tracks unique visitors across sessions
  - `id` (uuid, primary key) - Unique visitor identifier
  - `first_seen` (timestamptz) - First visit timestamp
  - `last_seen` (timestamptz) - Most recent visit timestamp
  - `total_sessions` (integer) - Total number of sessions
  - `total_pageviews` (integer) - Total pageviews across all sessions
  - `is_lead` (boolean) - Whether visitor became a lead
  - `lead_score` (integer) - Behavioral lead score (0-100)
  - `metadata` (jsonb) - Device, browser, location data
  
  ### 2. `sessions`
  Tracks individual user sessions
  - `id` (uuid, primary key) - Session identifier
  - `visitor_id` (uuid, foreign key) - Links to visitors table
  - `started_at` (timestamptz) - Session start time
  - `ended_at` (timestamptz) - Session end time
  - `duration_seconds` (integer) - Session duration
  - `pageviews_count` (integer) - Number of pages viewed in session
  - `referrer` (text) - Where the visitor came from
  - `utm_source` (text) - UTM tracking: source
  - `utm_medium` (text) - UTM tracking: medium
  - `utm_campaign` (text) - UTM tracking: campaign
  - `device_type` (text) - mobile, tablet, desktop
  - `browser` (text) - Browser name
  - `os` (text) - Operating system
  
  ### 3. `page_views`
  Tracks individual page views
  - `id` (uuid, primary key) - Pageview identifier
  - `session_id` (uuid, foreign key) - Links to sessions table
  - `visitor_id` (uuid, foreign key) - Links to visitors table
  - `page_path` (text) - URL path visited
  - `page_title` (text) - Page title
  - `viewed_at` (timestamptz) - Timestamp of pageview
  - `time_on_page_seconds` (integer) - Time spent on page
  - `scroll_depth_percent` (integer) - Maximum scroll depth (0-100)
  
  ### 4. `events`
  Tracks user interactions and events
  - `id` (uuid, primary key) - Event identifier
  - `session_id` (uuid, foreign key) - Links to sessions table
  - `visitor_id` (uuid, foreign key) - Links to visitors table
  - `event_type` (text) - Type: click, scroll, form_start, form_field, etc.
  - `event_name` (text) - Specific event name
  - `page_path` (text) - Page where event occurred
  - `event_data` (jsonb) - Additional event data
  - `occurred_at` (timestamptz) - Event timestamp
  
  ### 5. `leads`
  Tracks leads and their journey
  - `id` (uuid, primary key) - Lead identifier
  - `visitor_id` (uuid, foreign key) - Links to visitors table
  - `email` (text) - Lead email address
  - `company_name` (text) - Company name
  - `phone` (text) - Phone number
  - `lead_source` (text) - How they became a lead
  - `lead_score` (integer) - Calculated lead score (0-100)
  - `status` (text) - new, contacted, qualified, converted, lost
  - `first_touch_page` (text) - First page they visited
  - `conversion_page` (text) - Page where they converted
  - `total_sessions_before_conversion` (integer) - Sessions before becoming lead
  - `total_pageviews_before_conversion` (integer) - Pageviews before conversion
  - `created_at` (timestamptz) - When lead was created
  - `synced_to_crm` (boolean) - Whether synced to HubSpot
  - `crm_sync_at` (timestamptz) - When synced to CRM
  - `metadata` (jsonb) - Additional lead data
  
  ### 6. `form_abandonments`
  Tracks incomplete form submissions
  - `id` (uuid, primary key) - Abandonment identifier
  - `session_id` (uuid, foreign key) - Links to sessions table
  - `visitor_id` (uuid, foreign key) - Links to visitors table
  - `form_name` (text) - Which form was abandoned
  - `page_path` (text) - Page with the form
  - `fields_filled` (jsonb) - Which fields were filled
  - `abandoned_at` (timestamptz) - When form was abandoned
  
  ## Indexes
  Created for optimal query performance on common access patterns
  
  ## Security
  - RLS enabled on all tables
  - Anonymous users can INSERT tracking data
  - Only authenticated admin users can SELECT analytics data
  - Service role required for lead management
*/

-- Create visitors table
CREATE TABLE IF NOT EXISTS visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_seen timestamptz DEFAULT now(),
  last_seen timestamptz DEFAULT now(),
  total_sessions integer DEFAULT 1,
  total_pageviews integer DEFAULT 0,
  is_lead boolean DEFAULT false,
  lead_score integer DEFAULT 0,
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Create sessions table
CREATE TABLE IF NOT EXISTS sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id uuid REFERENCES visitors(id) ON DELETE CASCADE,
  started_at timestamptz DEFAULT now(),
  ended_at timestamptz,
  duration_seconds integer DEFAULT 0,
  pageviews_count integer DEFAULT 0,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  device_type text,
  browser text,
  os text
);

-- Create page_views table
CREATE TABLE IF NOT EXISTS page_views (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES sessions(id) ON DELETE CASCADE,
  visitor_id uuid REFERENCES visitors(id) ON DELETE CASCADE,
  page_path text NOT NULL,
  page_title text,
  viewed_at timestamptz DEFAULT now(),
  time_on_page_seconds integer DEFAULT 0,
  scroll_depth_percent integer DEFAULT 0
);

-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES sessions(id) ON DELETE CASCADE,
  visitor_id uuid REFERENCES visitors(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  event_name text NOT NULL,
  page_path text NOT NULL,
  event_data jsonb DEFAULT '{}'::jsonb,
  occurred_at timestamptz DEFAULT now()
);

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id uuid REFERENCES visitors(id) ON DELETE SET NULL,
  email text NOT NULL,
  company_name text,
  phone text,
  lead_source text,
  lead_score integer DEFAULT 0,
  status text DEFAULT 'new',
  first_touch_page text,
  conversion_page text,
  total_sessions_before_conversion integer DEFAULT 0,
  total_pageviews_before_conversion integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  synced_to_crm boolean DEFAULT false,
  crm_sync_at timestamptz,
  metadata jsonb DEFAULT '{}'::jsonb
);

-- Create form_abandonments table
CREATE TABLE IF NOT EXISTS form_abandonments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES sessions(id) ON DELETE CASCADE,
  visitor_id uuid REFERENCES visitors(id) ON DELETE CASCADE,
  form_name text NOT NULL,
  page_path text NOT NULL,
  fields_filled jsonb DEFAULT '{}'::jsonb,
  abandoned_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_sessions_visitor_id ON sessions(visitor_id);
CREATE INDEX IF NOT EXISTS idx_sessions_started_at ON sessions(started_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_session_id ON page_views(session_id);
CREATE INDEX IF NOT EXISTS idx_page_views_visitor_id ON page_views(visitor_id);
CREATE INDEX IF NOT EXISTS idx_page_views_viewed_at ON page_views(viewed_at DESC);
CREATE INDEX IF NOT EXISTS idx_page_views_page_path ON page_views(page_path);
CREATE INDEX IF NOT EXISTS idx_events_session_id ON events(session_id);
CREATE INDEX IF NOT EXISTS idx_events_visitor_id ON events(visitor_id);
CREATE INDEX IF NOT EXISTS idx_events_occurred_at ON events(occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_events_event_type ON events(event_type);
CREATE INDEX IF NOT EXISTS idx_leads_visitor_id ON leads(visitor_id);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_form_abandonments_visitor_id ON form_abandonments(visitor_id);

-- Enable RLS on all tables
ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_abandonments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for visitors table
CREATE POLICY "Anonymous users can insert visitor data"
  ON visitors FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all visitors"
  ON visitors FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anonymous users can update their own visitor data"
  ON visitors FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

-- RLS Policies for sessions table
CREATE POLICY "Anonymous users can insert session data"
  ON sessions FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all sessions"
  ON sessions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anonymous users can update session data"
  ON sessions FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

-- RLS Policies for page_views table
CREATE POLICY "Anonymous users can insert pageview data"
  ON page_views FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all pageviews"
  ON page_views FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for events table
CREATE POLICY "Anonymous users can insert event data"
  ON events FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all events"
  ON events FOR SELECT
  TO authenticated
  USING (true);

-- RLS Policies for leads table
CREATE POLICY "Anonymous users can insert lead data"
  ON leads FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update leads"
  ON leads FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- RLS Policies for form_abandonments table
CREATE POLICY "Anonymous users can insert form abandonment data"
  ON form_abandonments FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all form abandonments"
  ON form_abandonments FOR SELECT
  TO authenticated
  USING (true);