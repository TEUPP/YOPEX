import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface AdminUser {
  id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'content_editor' | 'viewer';
  auth_user_id: string;
  created_at: string;
  last_login: string | null;
}

export interface ContentPage {
  id: string;
  page_key: string;
  title_nl: string;
  title_en: string;
  meta_description_nl: string;
  meta_description_en: string;
  published: boolean;
  created_at: string;
  updated_at: string;
  updated_by: string | null;
}

export interface ContentSection {
  id: string;
  page_id: string;
  section_key: string;
  section_order: number;
  content_nl: Record<string, any>;
  content_en: Record<string, any>;
  visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface MediaItem {
  id: string;
  filename: string;
  storage_path: string;
  file_type: string;
  file_size: number;
  alt_text_nl: string;
  alt_text_en: string;
  tags: string[];
  uploaded_by: string | null;
  created_at: string;
}

export interface Vacancy {
  id: string;
  title_nl: string;
  title_en: string;
  description_nl: string;
  description_en: string;
  location: string;
  employment_type: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship';
  salary_range: string;
  requirements_nl: string[];
  requirements_en: string[];
  published: boolean;
  application_email: string;
  closes_at: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
}

export interface OfferteCommunication {
  id: string;
  offerte_id: string;
  message_type: 'note' | 'email_sent' | 'status_change' | 'price_quote';
  subject: string;
  content: string;
  pricing_data: Record<string, any> | null;
  sent_by: string | null;
  created_at: string;
}
