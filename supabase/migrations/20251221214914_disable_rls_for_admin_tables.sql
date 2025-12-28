/*
  # Disable RLS for Admin Tables (Development Mode)

  ## Overview
  Temporarily disables RLS on admin-related tables to allow development
  without full authentication setup.

  ## Changes
  1. Disable RLS on:
    - vacancies
    - content_pages
    - content_sections
    - media_library
    - offerte_communications

  ## Security Note
  This is for development purposes only. In production, RLS should be
  re-enabled with proper authentication policies.
*/

-- Disable RLS on admin tables for development
ALTER TABLE vacancies DISABLE ROW LEVEL SECURITY;
ALTER TABLE content_pages DISABLE ROW LEVEL SECURITY;
ALTER TABLE content_sections DISABLE ROW LEVEL SECURITY;
ALTER TABLE media_library DISABLE ROW LEVEL SECURITY;
ALTER TABLE offerte_communications DISABLE ROW LEVEL SECURITY;