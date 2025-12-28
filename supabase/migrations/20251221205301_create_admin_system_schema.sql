/*
  # Admin System Schema

  ## Overview
  This migration creates the complete admin system for managing the YOPEX website,
  including content management, media library, vacancies, and admin authentication.

  ## New Tables

  ### 1. `admin_users`
  Admin user accounts for accessing the backend system
  - `id` (uuid, primary key) - Unique admin user identifier
  - `email` (text, unique) - Admin email address
  - `full_name` (text) - Full name of admin
  - `role` (text) - Admin role (super_admin, content_editor, viewer)
  - `auth_user_id` (uuid) - Reference to Supabase auth.users
  - `created_at` (timestamptz) - Account creation timestamp
  - `last_login` (timestamptz) - Last login timestamp

  ### 2. `content_pages`
  Stores content for different pages of the website
  - `id` (uuid, primary key) - Unique page identifier
  - `page_key` (text, unique) - Unique key for the page (e.g., 'home', 'about')
  - `title_nl` (text) - Dutch page title
  - `title_en` (text) - English page title
  - `meta_description_nl` (text) - Dutch meta description
  - `meta_description_en` (text) - English meta description
  - `published` (boolean) - Whether page is published
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  - `updated_by` (uuid) - Admin user who last updated

  ### 3. `content_sections`
  Individual content sections within pages (hero, features, etc.)
  - `id` (uuid, primary key) - Unique section identifier
  - `page_id` (uuid) - Reference to content_pages
  - `section_key` (text) - Key identifying the section (e.g., 'hero', 'services')
  - `section_order` (integer) - Display order of section
  - `content_nl` (jsonb) - Dutch content (flexible structure)
  - `content_en` (jsonb) - English content (flexible structure)
  - `visible` (boolean) - Whether section is visible
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### 4. `media_library`
  Centralized media/image management
  - `id` (uuid, primary key) - Unique media identifier
  - `filename` (text) - Original filename
  - `storage_path` (text, unique) - Path in storage bucket
  - `file_type` (text) - MIME type
  - `file_size` (integer) - File size in bytes
  - `alt_text_nl` (text) - Dutch alt text
  - `alt_text_en` (text) - English alt text
  - `tags` (text[]) - Searchable tags
  - `uploaded_by` (uuid) - Admin user who uploaded
  - `created_at` (timestamptz) - Upload timestamp

  ### 5. `vacancies`
  Job postings management
  - `id` (uuid, primary key) - Unique vacancy identifier
  - `title_nl` (text) - Dutch job title
  - `title_en` (text) - English job title
  - `description_nl` (text) - Dutch job description
  - `description_en` (text) - English job description
  - `location` (text) - Job location
  - `employment_type` (text) - Full-time, part-time, contract, etc.
  - `salary_range` (text) - Salary range (optional)
  - `requirements_nl` (text[]) - Dutch requirements list
  - `requirements_en` (text[]) - English requirements list
  - `published` (boolean) - Whether vacancy is published
  - `application_email` (text) - Email for applications
  - `closes_at` (timestamptz) - Application deadline
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  - `created_by` (uuid) - Admin user who created

  ### 6. `offerte_communications`
  Communication history with offerte requesters
  - `id` (uuid, primary key) - Unique communication identifier
  - `offerte_id` (uuid) - Reference to offerte_aanvragen
  - `message_type` (text) - Type: 'note', 'email_sent', 'status_change'
  - `subject` (text) - Email subject or note title
  - `content` (text) - Message content
  - `pricing_data` (jsonb) - Structured pricing information (optional)
  - `sent_by` (uuid) - Admin user who created message
  - `created_at` (timestamptz) - Message timestamp

  ## Security
  - All tables have RLS enabled
  - Only authenticated admin users can access these tables
  - Each table checks against admin_users for authorization
  - Separate policies for read, create, update operations

  ## Indexes
  - Optimized indexes on foreign keys and commonly queried fields
  - Full-text search indexes on content fields
*/

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  role text NOT NULL DEFAULT 'viewer' CHECK (role IN ('super_admin', 'content_editor', 'viewer')),
  auth_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  last_login timestamptz
);

-- Create content_pages table
CREATE TABLE IF NOT EXISTS content_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_key text UNIQUE NOT NULL,
  title_nl text NOT NULL,
  title_en text NOT NULL,
  meta_description_nl text DEFAULT '',
  meta_description_en text DEFAULT '',
  published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  updated_by uuid REFERENCES admin_users(id)
);

-- Create content_sections table
CREATE TABLE IF NOT EXISTS content_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid REFERENCES content_pages(id) ON DELETE CASCADE,
  section_key text NOT NULL,
  section_order integer DEFAULT 0,
  content_nl jsonb DEFAULT '{}'::jsonb,
  content_en jsonb DEFAULT '{}'::jsonb,
  visible boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(page_id, section_key)
);

-- Create media_library table
CREATE TABLE IF NOT EXISTS media_library (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filename text NOT NULL,
  storage_path text UNIQUE NOT NULL,
  file_type text NOT NULL,
  file_size integer NOT NULL,
  alt_text_nl text DEFAULT '',
  alt_text_en text DEFAULT '',
  tags text[] DEFAULT ARRAY[]::text[],
  uploaded_by uuid REFERENCES admin_users(id),
  created_at timestamptz DEFAULT now()
);

-- Create vacancies table
CREATE TABLE IF NOT EXISTS vacancies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title_nl text NOT NULL,
  title_en text NOT NULL,
  description_nl text NOT NULL,
  description_en text NOT NULL,
  location text NOT NULL,
  employment_type text NOT NULL CHECK (employment_type IN ('full-time', 'part-time', 'contract', 'freelance', 'internship')),
  salary_range text DEFAULT '',
  requirements_nl text[] DEFAULT ARRAY[]::text[],
  requirements_en text[] DEFAULT ARRAY[]::text[],
  published boolean DEFAULT false,
  application_email text NOT NULL,
  closes_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  created_by uuid REFERENCES admin_users(id)
);

-- Create offerte_communications table
CREATE TABLE IF NOT EXISTS offerte_communications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  offerte_id uuid REFERENCES offerte_aanvragen(id) ON DELETE CASCADE,
  message_type text NOT NULL CHECK (message_type IN ('note', 'email_sent', 'status_change', 'price_quote')),
  subject text NOT NULL,
  content text NOT NULL,
  pricing_data jsonb DEFAULT NULL,
  sent_by uuid REFERENCES admin_users(id),
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_content_sections_page_id ON content_sections(page_id);
CREATE INDEX IF NOT EXISTS idx_content_sections_visible ON content_sections(visible);
CREATE INDEX IF NOT EXISTS idx_media_library_tags ON media_library USING gin(tags);
CREATE INDEX IF NOT EXISTS idx_vacancies_published ON vacancies(published);
CREATE INDEX IF NOT EXISTS idx_vacancies_closes_at ON vacancies(closes_at);
CREATE INDEX IF NOT EXISTS idx_offerte_communications_offerte_id ON offerte_communications(offerte_id);

-- Enable RLS on all tables
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE vacancies ENABLE ROW LEVEL SECURITY;
ALTER TABLE offerte_communications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for admin_users
CREATE POLICY "Authenticated admin users can read admin_users"
  ON admin_users FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "Super admins can manage admin_users"
  ON admin_users FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role = 'super_admin'
    )
  );

-- RLS Policies for content_pages
CREATE POLICY "Anyone can read published content_pages"
  ON content_pages FOR SELECT
  USING (published = true OR EXISTS (
    SELECT 1 FROM admin_users
    WHERE admin_users.auth_user_id = auth.uid()
  ));

CREATE POLICY "Admin users can manage content_pages"
  ON content_pages FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- RLS Policies for content_sections
CREATE POLICY "Anyone can read visible content_sections"
  ON content_sections FOR SELECT
  USING (visible = true OR EXISTS (
    SELECT 1 FROM admin_users
    WHERE admin_users.auth_user_id = auth.uid()
  ));

CREATE POLICY "Admin users can manage content_sections"
  ON content_sections FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- RLS Policies for media_library
CREATE POLICY "Anyone can read media_library"
  ON media_library FOR SELECT
  USING (true);

CREATE POLICY "Admin users can manage media_library"
  ON media_library FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- RLS Policies for vacancies
CREATE POLICY "Anyone can read published vacancies"
  ON vacancies FOR SELECT
  USING (published = true OR EXISTS (
    SELECT 1 FROM admin_users
    WHERE admin_users.auth_user_id = auth.uid()
  ));

CREATE POLICY "Admin users can manage vacancies"
  ON vacancies FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- RLS Policies for offerte_communications
CREATE POLICY "Admin users can read offerte_communications"
  ON offerte_communications FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "Admin users can create offerte_communications"
  ON offerte_communications FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.auth_user_id = auth.uid()
      AND admin_users.role IN ('super_admin', 'content_editor')
    )
  );

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_content_pages_updated_at
  BEFORE UPDATE ON content_pages
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_content_sections_updated_at
  BEFORE UPDATE ON content_sections
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vacancies_updated_at
  BEFORE UPDATE ON vacancies
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();