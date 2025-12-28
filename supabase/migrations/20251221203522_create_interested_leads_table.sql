/*
  # Create Interested Leads Table

  1. New Tables
    - `interested_leads`
      - `id` (uuid, primary key)
      - `email` (text, unique, required)
      - `first_name` (text, required)
      - `created_at` (timestamptz, default now())
      - `status` (text, default 'pending') - To track follow-up status
      - `source` (text, default 'homepage') - Track where the signup came from
  
  2. Security
    - Enable RLS on `interested_leads` table
    - No public read/write policies (only backend can write via edge function)
*/

CREATE TABLE IF NOT EXISTS interested_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  first_name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  status text DEFAULT 'pending',
  source text DEFAULT 'homepage'
);

ALTER TABLE interested_leads ENABLE ROW LEVEL SECURITY;

-- Only service role can access this table (no public policies)
-- Edge functions will use service role to insert records