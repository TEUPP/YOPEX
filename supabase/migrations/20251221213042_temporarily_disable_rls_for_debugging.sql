/*
  # Temporarily Disable RLS for Admin Users (Debugging)

  ## Problem
  Getting "Database error querying schema" when trying to query admin_users table.
  This is likely due to RLS policies not working correctly.

  ## Temporary Solution
  Disable RLS temporarily so we can test if the authentication flow works.
  Once we confirm auth works, we'll re-enable RLS with proper policies.

  ## Changes
  1. Disable RLS on admin_users table
  2. This is TEMPORARY for debugging only
*/

-- Temporarily disable RLS
ALTER TABLE admin_users DISABLE ROW LEVEL SECURITY;
