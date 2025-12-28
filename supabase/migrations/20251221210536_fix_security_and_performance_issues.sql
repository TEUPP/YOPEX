/*
  # Fix Security and Performance Issues

  ## Overview
  This migration addresses security and performance issues identified by Supabase's
  security advisor, including unindexed foreign keys, RLS policy optimization,
  and missing policies.

  ## Changes Made

  ### 1. Add Missing Indexes for Foreign Keys
  - Add index on admin_users.auth_user_id
  - Add index on content_pages.updated_by
  - Add index on form_abandonments.session_id
  - Add index on media_library.uploaded_by
  - Add index on offerte_communications.sent_by
  - Add index on vacancies.created_by

  ### 2. Optimize RLS Policies
  Replace auth.uid() with (SELECT auth.uid()) in all policies to prevent
  re-evaluation for each row, improving query performance at scale.

  ### 3. Add Missing RLS Policies
  Add policies for interested_leads table which has RLS enabled but no policies.

  ### 4. Fix Function Search Path
  Update update_updated_at_column function with immutable search_path.

  ## Performance Impact
  These changes will significantly improve query performance, especially for
  tables with many rows, and ensure proper security for all tables.
*/

-- =====================================================
-- 1. ADD MISSING INDEXES FOR FOREIGN KEYS
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_admin_users_auth_user_id 
  ON admin_users(auth_user_id);

CREATE INDEX IF NOT EXISTS idx_content_pages_updated_by 
  ON content_pages(updated_by);

CREATE INDEX IF NOT EXISTS idx_form_abandonments_session_id 
  ON form_abandonments(session_id);

CREATE INDEX IF NOT EXISTS idx_media_library_uploaded_by 
  ON media_library(uploaded_by);

CREATE INDEX IF NOT EXISTS idx_offerte_communications_sent_by 
  ON offerte_communications(sent_by);

CREATE INDEX IF NOT EXISTS idx_vacancies_created_by 
  ON vacancies(created_by);

-- =====================================================
-- 2. OPTIMIZE RLS POLICIES (Replace auth.uid() with SELECT)
-- =====================================================

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated admin users can read admin_users" ON admin_users;
DROP POLICY IF EXISTS "Super admins can manage admin_users" ON admin_users;
DROP POLICY IF EXISTS "Anyone can read published content_pages" ON content_pages;
DROP POLICY IF EXISTS "Admin users can manage content_pages" ON content_pages;
DROP POLICY IF EXISTS "Anyone can read visible content_sections" ON content_sections;
DROP POLICY IF EXISTS "Admin users can manage content_sections" ON content_sections;
DROP POLICY IF EXISTS "Admin users can manage media_library" ON media_library;
DROP POLICY IF EXISTS "Anyone can read published vacancies" ON vacancies;
DROP POLICY IF EXISTS "Admin users can manage vacancies" ON vacancies;
DROP POLICY IF EXISTS "Admin users can read offerte_communications" ON offerte_communications;
DROP POLICY IF EXISTS "Admin users can create offerte_communications" ON offerte_communications;

-- Recreate policies with optimized auth.uid() calls

-- admin_users policies
CREATE POLICY "Authenticated admin users can read admin_users"
  ON admin_users FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Super admins can manage admin_users"
  ON admin_users FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
      AND admin_users.role = 'super_admin'
    )
  );

-- content_pages policies
CREATE POLICY "Anyone can read published content_pages"
  ON content_pages FOR SELECT
  USING (published = true OR EXISTS (
    SELECT 1 FROM admin_users
    WHERE admin_users.auth_user_id = (SELECT auth.uid())
  ));

CREATE POLICY "Admin users can manage content_pages"
  ON content_pages FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- content_sections policies
CREATE POLICY "Anyone can read visible content_sections"
  ON content_sections FOR SELECT
  USING (visible = true OR EXISTS (
    SELECT 1 FROM admin_users
    WHERE admin_users.auth_user_id = (SELECT auth.uid())
  ));

CREATE POLICY "Admin users can manage content_sections"
  ON content_sections FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- media_library policies
CREATE POLICY "Admin users can manage media_library"
  ON media_library FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- vacancies policies
CREATE POLICY "Anyone can read published vacancies"
  ON vacancies FOR SELECT
  USING (published = true OR EXISTS (
    SELECT 1 FROM admin_users
    WHERE admin_users.auth_user_id = (SELECT auth.uid())
  ));

CREATE POLICY "Admin users can manage vacancies"
  ON vacancies FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- offerte_communications policies
CREATE POLICY "Admin users can read offerte_communications"
  ON offerte_communications FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
    )
  );

CREATE POLICY "Admin users can create offerte_communications"
  ON offerte_communications FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- =====================================================
-- 3. ADD MISSING RLS POLICIES FOR INTERESTED_LEADS
-- =====================================================

-- Allow anyone to insert their own lead
CREATE POLICY "Anyone can submit interested lead"
  ON interested_leads FOR INSERT
  WITH CHECK (true);

-- Only admins can read leads
CREATE POLICY "Admin users can read interested leads"
  ON interested_leads FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
    )
  );

-- Only admins can update leads
CREATE POLICY "Admin users can update interested leads"
  ON interested_leads FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = (SELECT auth.uid())
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- =====================================================
-- 4. FIX FUNCTION SEARCH PATH
-- =====================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;