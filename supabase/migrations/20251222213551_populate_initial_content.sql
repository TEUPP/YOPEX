/*
  # Populate Initial Website Content

  ## Overview
  This migration populates the content_pages and content_sections tables with
  the existing website content, making it editable through the admin panel.

  ## Pages Created
  1. Home page - Main landing page with hero and services
  2. About Us - Company information and values
  3. Why YOPEX - Reasons to choose YOPEX
  4. How We Work - Process explanation
  5. Contact - Contact information and form
  6. Vacancies - Job openings page

  ## Content Sections
  Each page has multiple sections (hero, content, cta, etc.) stored as JSONB
  for flexibility in structure while maintaining translations.

  ## Note
  This migration uses IF NOT EXISTS patterns to avoid conflicts if content
  already exists in the database.
*/

-- Insert home page
INSERT INTO content_pages (page_key, title_nl, title_en, meta_description_nl, meta_description_en, published)
VALUES (
  'home',
  'YOPEX - Uw Logistieke Partner',
  'YOPEX - Your Logistics Partner',
  'YOPEX biedt hoogwaardige logistieke oplossingen voor al uw transport- en opslagbehoeften.',
  'YOPEX offers high-quality logistics solutions for all your transport and storage needs.',
  true
)
ON CONFLICT (page_key) DO NOTHING;

-- Insert about us page
INSERT INTO content_pages (page_key, title_nl, title_en, meta_description_nl, meta_description_en, published)
VALUES (
  'over-ons',
  'Over YOPEX - Wie Wij Zijn',
  'About YOPEX - Who We Are',
  'Leer meer over YOPEX, onze missie, visie en waarden. Uw betrouwbare partner in logistiek.',
  'Learn more about YOPEX, our mission, vision and values. Your reliable partner in logistics.',
  true
)
ON CONFLICT (page_key) DO NOTHING;

-- Insert why yopex page
INSERT INTO content_pages (page_key, title_nl, title_en, meta_description_nl, meta_description_en, published)
VALUES (
  'waarom-yopex',
  'Waarom YOPEX - Uw Voordelen',
  'Why YOPEX - Your Benefits',
  'Ontdek waarom bedrijven kiezen voor YOPEX als hun logistieke partner.',
  'Discover why companies choose YOPEX as their logistics partner.',
  true
)
ON CONFLICT (page_key) DO NOTHING;

-- Insert how we work page
INSERT INTO content_pages (page_key, title_nl, title_en, meta_description_nl, meta_description_en, published)
VALUES (
  'hoe-werken-wij',
  'Hoe Werken Wij - Ons Proces',
  'How We Work - Our Process',
  'Ontdek hoe YOPEX werkt en wat wij voor u kunnen betekenen.',
  'Discover how YOPEX works and what we can do for you.',
  true
)
ON CONFLICT (page_key) DO NOTHING;

-- Insert contact page
INSERT INTO content_pages (page_key, title_nl, title_en, meta_description_nl, meta_description_en, published)
VALUES (
  'contact',
  'Contact - Neem Contact Op',
  'Contact - Get In Touch',
  'Neem contact op met YOPEX voor al uw logistieke vragen.',
  'Contact YOPEX for all your logistics questions.',
  true
)
ON CONFLICT (page_key) DO NOTHING;

-- Insert vacancies page
INSERT INTO content_pages (page_key, title_nl, title_en, meta_description_nl, meta_description_en, published)
VALUES (
  'vacatures',
  'Werken bij YOPEX',
  'Work at YOPEX',
  'Bekijk onze actuele vacatures en word onderdeel van het YOPEX team.',
  'View our current vacancies and become part of the YOPEX team.',
  true
)
ON CONFLICT (page_key) DO NOTHING;

-- Home page sections
DO $$
DECLARE
  v_page_id uuid;
BEGIN
  SELECT id INTO v_page_id FROM content_pages WHERE page_key = 'home';

  -- Hero section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'hero',
    1,
    '{"title": "Logistieke Oplossingen op Maat", "subtitle": "Van opslag tot wereldwijde verzending, wij regelen het voor u", "cta_text": "Meer informatie", "cta_link": "/over-ons"}'::jsonb,
    '{"title": "Tailored Logistics Solutions", "subtitle": "From storage to worldwide shipping, we arrange it for you", "cta_text": "More information", "cta_link": "/over-ons"}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;

  -- Services section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'services',
    2,
    '{"title": "Onze Diensten", "subtitle": "Wij bieden een compleet pakket aan logistieke diensten"}'::jsonb,
    '{"title": "Our Services", "subtitle": "We offer a complete package of logistics services"}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;

  -- CTA section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'cta',
    3,
    '{"title": "Vragen over onze diensten?", "button_contact": "Neem contact op", "button_quote": "Vraag een offerte aan"}'::jsonb,
    '{"title": "Questions about our services?", "button_contact": "Contact us", "button_quote": "Request a quote"}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;
END $$;

-- About us page sections
DO $$
DECLARE
  v_page_id uuid;
BEGIN
  SELECT id INTO v_page_id FROM content_pages WHERE page_key = 'over-ons';

  -- Hero section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'hero',
    1,
    '{"title": "Over YOPEX", "subtitle": "Uw betrouwbare partner in logistieke oplossingen"}'::jsonb,
    '{"title": "About YOPEX", "subtitle": "Your reliable partner in logistics solutions"}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;

  -- Mission section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'mission',
    2,
    '{"title": "Onze Missie", "content": "Bij YOPEX streven we ernaar om de beste logistieke partner te zijn voor bedrijven van elke omvang. Wij combineren innovatieve technologie met persoonlijke service om efficiënte en betrouwbare oplossingen te bieden."}'::jsonb,
    '{"title": "Our Mission", "content": "At YOPEX we strive to be the best logistics partner for businesses of any size. We combine innovative technology with personal service to provide efficient and reliable solutions."}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;

  -- Vision section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'vision',
    3,
    '{"title": "Onze Visie", "content": "We zien een toekomst waarin logistiek naadloos, duurzaam en volledig geïntegreerd is in de supply chain van onze klanten. Door continue verbetering en innovatie willen we de standaard zetten in de logistieke sector."}'::jsonb,
    '{"title": "Our Vision", "content": "We envision a future where logistics is seamless, sustainable and fully integrated into our clients supply chains. Through continuous improvement and innovation, we aim to set the standard in the logistics sector."}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;

  -- Values section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'values',
    4,
    '{"title": "Onze Waarden", "values": [{"name": "Betrouwbaarheid", "description": "We staan voor onze afspraken en leveren consistent hoogwaardige service"}, {"name": "Flexibiliteit", "description": "We passen ons aan uw specifieke behoeften en veranderende omstandigheden aan"}, {"name": "Innovatie", "description": "We omarmen nieuwe technologieën en werkwijzen om steeds beter te worden"}, {"name": "Partnership", "description": "We bouwen langdurige relaties op basis van vertrouwen en samenwerking"}]}'::jsonb,
    '{"title": "Our Values", "values": [{"name": "Reliability", "description": "We stand by our commitments and consistently deliver high-quality service"}, {"name": "Flexibility", "description": "We adapt to your specific needs and changing circumstances"}, {"name": "Innovation", "description": "We embrace new technologies and methods to continuously improve"}, {"name": "Partnership", "description": "We build long-term relationships based on trust and collaboration"}]}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;
END $$;

-- Contact page sections
DO $$
DECLARE
  v_page_id uuid;
BEGIN
  SELECT id INTO v_page_id FROM content_pages WHERE page_key = 'contact';

  -- Hero section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'hero',
    1,
    '{"title": "Neem Contact Op", "subtitle": "Wij helpen u graag verder met al uw logistieke vragen"}'::jsonb,
    '{"title": "Get In Touch", "subtitle": "We are happy to help you with all your logistics questions"}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;

  -- Contact info section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'contact_info',
    2,
    '{"address_title": "Adres", "address_line1": "Straatnaam 123", "address_line2": "1234 AB Stad", "phone_title": "Telefoon", "phone": "+31 (0)12 345 6789", "email_title": "Email", "email": "info@yopex.eu"}'::jsonb,
    '{"address_title": "Address", "address_line1": "Street Name 123", "address_line2": "1234 AB City", "phone_title": "Phone", "phone": "+31 (0)12 345 6789", "email_title": "Email", "email": "info@yopex.eu"}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;
END $$;

-- Vacancies page sections
DO $$
DECLARE
  v_page_id uuid;
BEGIN
  SELECT id INTO v_page_id FROM content_pages WHERE page_key = 'vacatures';

  -- Hero section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'hero',
    1,
    '{"title": "Werken bij YOPEX", "subtitle": "Sluit je aan bij ons team van logistieke professionals en groei mee met YOPEX"}'::jsonb,
    '{"title": "Work at YOPEX", "subtitle": "Join our team of logistics professionals and grow with YOPEX"}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;

  -- CTA section
  INSERT INTO content_sections (page_id, section_key, section_order, content_nl, content_en, visible)
  VALUES (
    v_page_id,
    'open_application',
    2,
    '{"title": "Geen geschikte vacature gevonden?", "content": "Stuur ons een open sollicitatie. We zijn altijd op zoek naar getalenteerde mensen om ons team te versterken.", "button_text": "Open sollicitatie", "email": "careers@yopex.eu"}'::jsonb,
    '{"title": "No suitable vacancy found?", "content": "Send us an open application. We are always looking for talented people to strengthen our team.", "button_text": "Open application", "email": "careers@yopex.eu"}'::jsonb,
    true
  )
  ON CONFLICT (page_id, section_key) DO NOTHING;
END $$;

-- Create index for faster page lookups
CREATE INDEX IF NOT EXISTS idx_content_pages_page_key ON content_pages(page_key);
