/*
  # Add Consent Tracking to Interested Leads

  1. New Columns
    - `consent_given` (boolean, required, default false) - Records explicit marketing consent
    - `consent_timestamp` (timestamptz) - When consent was given
    - `consent_ip_address` (text) - IP address for audit trail
    - `marketing_consent_text` (text) - Exact consent text shown to user
    - `unsubscribed_at` (timestamptz, nullable) - When user unsubscribed
    - `unsubscribe_token` (text, unique) - Secure token for unsubscribe link
  
  2. Changes
    - All columns added with IF NOT EXISTS pattern for safety
    - Unsubscribe token has unique constraint for security
    - Index added on unsubscribe_token for fast lookups
  
  3. AVG/GDPR Compliance
    - Tracks explicit consent with timestamp and IP for legal proof
    - Enables easy unsubscribe functionality
    - Maintains audit trail for data protection authorities
*/

-- Add consent tracking columns to interested_leads table
DO $$
BEGIN
  -- Add consent_given column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'interested_leads' AND column_name = 'consent_given'
  ) THEN
    ALTER TABLE interested_leads ADD COLUMN consent_given boolean NOT NULL DEFAULT false;
  END IF;

  -- Add consent_timestamp column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'interested_leads' AND column_name = 'consent_timestamp'
  ) THEN
    ALTER TABLE interested_leads ADD COLUMN consent_timestamp timestamptz;
  END IF;

  -- Add consent_ip_address column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'interested_leads' AND column_name = 'consent_ip_address'
  ) THEN
    ALTER TABLE interested_leads ADD COLUMN consent_ip_address text;
  END IF;

  -- Add marketing_consent_text column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'interested_leads' AND column_name = 'marketing_consent_text'
  ) THEN
    ALTER TABLE interested_leads ADD COLUMN marketing_consent_text text;
  END IF;

  -- Add unsubscribed_at column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'interested_leads' AND column_name = 'unsubscribed_at'
  ) THEN
    ALTER TABLE interested_leads ADD COLUMN unsubscribed_at timestamptz;
  END IF;

  -- Add unsubscribe_token column
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'interested_leads' AND column_name = 'unsubscribe_token'
  ) THEN
    ALTER TABLE interested_leads ADD COLUMN unsubscribe_token text UNIQUE;
  END IF;
END $$;

-- Create index on unsubscribe_token for fast lookups
CREATE INDEX IF NOT EXISTS idx_interested_leads_unsubscribe_token 
  ON interested_leads(unsubscribe_token) 
  WHERE unsubscribe_token IS NOT NULL;