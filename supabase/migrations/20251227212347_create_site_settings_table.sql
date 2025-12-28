/*
  # Create Site Settings Table

  ## Overview
  This migration creates a site_settings table to store configurable website settings
  such as contact information, social media links, and other global configuration.
  This allows admin users to modify footer contact details and other site-wide settings
  without code changes.

  ## New Tables

  ### `site_settings`
  Stores key-value pairs for site-wide configuration
  - `id` (uuid, primary key) - Unique setting identifier
  - `setting_key` (text, unique) - Unique key for the setting (e.g., 'contact_info', 'social_links')
  - `setting_value` (jsonb) - JSON value containing the setting data
  - `description` (text) - Human-readable description of what this setting controls
  - `updated_at` (timestamptz) - Last update timestamp
  - `updated_by` (uuid) - Reference to admin_users who last updated

  ## Initial Data
  
  The following initial settings will be populated:
  
  1. **contact_info**: Contains address, phone, and email displayed in footer
     ```json
     {
       "address": {
         "street": "Straatnaam 123",
         "city": "1234 AB Stad"
       },
       "phone": "+31 (0)12 345 6789",
       "email": "info@logistiek.nl"
     }
     ```

  ## Security
  - RLS enabled on site_settings table
  - Public (anon) users can read settings (needed for footer display)
  - Only authenticated admin users can update settings
  - Policies check against admin_users table for authorization

  ## Indexes
  - Unique index on setting_key for fast lookups
*/

-- Create site_settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key text UNIQUE NOT NULL,
  setting_value jsonb NOT NULL DEFAULT '{}'::jsonb,
  description text DEFAULT '',
  updated_at timestamptz DEFAULT now(),
  updated_by uuid REFERENCES admin_users(id)
);

-- Create index on setting_key
CREATE INDEX IF NOT EXISTS idx_site_settings_key ON site_settings(setting_key);

-- Enable RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Anyone can read site settings (needed for public footer)
CREATE POLICY "Anyone can read site_settings"
  ON site_settings FOR SELECT
  USING (true);

-- RLS Policy: Only admin users can update site settings
CREATE POLICY "Admin users can update site_settings"
  ON site_settings FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- RLS Policy: Only super admins can insert new site settings
CREATE POLICY "Super admins can insert site_settings"
  ON site_settings FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role = 'super_admin'
    )
  );

-- RLS Policy: Only super admins can delete site settings
CREATE POLICY "Super admins can delete site_settings"
  ON site_settings FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role = 'super_admin'
    )
  );

-- Create trigger for updated_at
CREATE TRIGGER update_site_settings_updated_at
  BEFORE UPDATE ON site_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert initial contact information
INSERT INTO site_settings (setting_key, setting_value, description)
VALUES (
  'contact_info',
  jsonb_build_object(
    'address', jsonb_build_object(
      'street', 'Straatnaam 123',
      'city', '1234 AB Stad'
    ),
    'phone', '+31 (0)12 345 6789',
    'email', 'info@logistiek.nl'
  ),
  'Contact information displayed in the website footer (address, phone, email)'
)
ON CONFLICT (setting_key) DO NOTHING;