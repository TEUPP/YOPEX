/*
  # Add Opening Hours Setting

  1. New Data
    - Insert `opening_hours` setting into `site_settings` table
    - Contains opening hours for each day of the week
    - Structure: day -> { open: time, close: time, closed: boolean }
  
  2. Data Structure
    - monday through sunday with open/close times
    - closed flag to indicate if business is closed on that day
    - Default hours: Monday-Friday 09:00-17:00, Weekend closed
  
  3. Purpose
    - Allow admin to manage opening hours from SiteSettings page
    - Display opening hours on Contact page only
*/

INSERT INTO site_settings (setting_key, setting_value, description)
VALUES (
  'opening_hours',
  '{
    "monday": {"open": "09:00", "close": "17:00", "closed": false},
    "tuesday": {"open": "09:00", "close": "17:00", "closed": false},
    "wednesday": {"open": "09:00", "close": "17:00", "closed": false},
    "thursday": {"open": "09:00", "close": "17:00", "closed": false},
    "friday": {"open": "09:00", "close": "17:00", "closed": false},
    "saturday": {"open": "09:00", "close": "17:00", "closed": true},
    "sunday": {"open": "09:00", "close": "17:00", "closed": true}
  }'::jsonb,
  'Opening hours for each day of the week, displayed on the Contact page'
)
ON CONFLICT (setting_key) DO NOTHING;