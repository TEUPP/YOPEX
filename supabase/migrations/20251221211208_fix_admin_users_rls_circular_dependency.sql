/*
  # Fix Admin Users RLS Circular Dependency

  ## Problem
  The existing RLS policy on admin_users creates a circular dependency:
  - Users need to query admin_users to check if they're an admin
  - But the policy requires them to already exist in admin_users to query it
  
  ## Solution
  Replace the circular policy with a simpler one that allows authenticated users
  to read their own admin_users record based on auth_user_id match.
  
  ## Changes
  1. Drop the existing circular SELECT policy
  2. Create new SELECT policy that allows users to read their own record
  3. Keep the super_admin policy for full management
*/

-- Drop the existing circular policy
DROP POLICY IF EXISTS "Authenticated admin users can read admin_users" ON admin_users;

-- Create new policy that allows authenticated users to read their own admin record
CREATE POLICY "Users can read own admin profile"
  ON admin_users FOR SELECT
  TO authenticated
  USING (auth_user_id = auth.uid());

-- Also allow super admins to read all admin users (keep existing policy or recreate)
DROP POLICY IF EXISTS "Super admins can manage admin_users" ON admin_users;

CREATE POLICY "Super admins can view all admin users"
  ON admin_users FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role = 'super_admin'
    )
  );

CREATE POLICY "Super admins can insert admin users"
  ON admin_users FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role = 'super_admin'
    )
  );

CREATE POLICY "Super admins can update admin users"
  ON admin_users FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role = 'super_admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role = 'super_admin'
    )
  );

CREATE POLICY "Super admins can delete admin users"
  ON admin_users FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role = 'super_admin'
    )
  );
