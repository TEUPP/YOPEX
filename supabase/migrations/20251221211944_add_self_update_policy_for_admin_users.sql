/*
  # Add Self-Update Policy for Admin Users

  ## Problem
  After login, the app tries to update the last_login field, but the UPDATE policies
  all have circular dependencies that prevent users from updating their own record.

  ## Solution
  Add a simple policy that allows authenticated users to update their own admin_users
  record (specifically for updating last_login and other self-managed fields).

  ## Changes
  1. Add policy allowing users to update their own admin record
*/

-- Allow authenticated users to update their own admin record
CREATE POLICY "Users can update own admin profile"
  ON admin_users FOR UPDATE
  TO authenticated
  USING (auth_user_id = auth.uid())
  WITH CHECK (auth_user_id = auth.uid());
