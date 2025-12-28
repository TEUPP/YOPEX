/*
  # Fix Site Settings Insert Policy

  1. Changes
    - Drop the old INSERT policy that only allowed super_admins
    - Create new INSERT policy that allows both super_admins and content_editors
    - This enables UPSERT operations for content editors
  
  2. Security
    - Maintains RLS security by still checking admin role
    - Aligns INSERT permissions with UPDATE permissions
    - Only authenticated admin users can insert settings
*/

-- Drop the old restrictive policy
DROP POLICY IF EXISTS "Super admins can insert site_settings" ON site_settings;

-- Create new INSERT policy that allows content_editors too
CREATE POLICY "Admin users can insert site_settings"
  ON site_settings FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );