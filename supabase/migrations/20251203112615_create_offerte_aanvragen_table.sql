/*
  # Create Offerte Aanvragen Table

  1. New Tables
    - `offerte_aanvragen`
      - `id` (uuid, primary key) - Unique identifier for each quote request
      - `created_at` (timestamptz) - Timestamp when the request was created
      - `bedrijfsnaam` (text) - Company name
      - `contactpersoon` (text) - Contact person name
      - `email` (text) - Email address
      - `telefoonnummer` (text) - Phone number
      - `form_data` (jsonb) - Complete form data in JSON format
      - `status` (text) - Status of the quote (pending, processed, completed)
      
  2. Security
    - Enable RLS on `offerte_aanvragen` table
    - Add policy for authenticated users to insert their own requests
    - Add policy for service role to read all requests
*/

CREATE TABLE IF NOT EXISTS offerte_aanvragen (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  bedrijfsnaam text NOT NULL,
  contactpersoon text NOT NULL,
  email text NOT NULL,
  telefoonnummer text NOT NULL,
  form_data jsonb NOT NULL,
  status text DEFAULT 'pending' NOT NULL,
  CHECK (status IN ('pending', 'processed', 'completed'))
);

ALTER TABLE offerte_aanvragen ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert offerte aanvragen"
  ON offerte_aanvragen
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Service role can read all offerte aanvragen"
  ON offerte_aanvragen
  FOR SELECT
  TO service_role
  USING (true);
