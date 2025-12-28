/*
  # Enable Realtime for Site Settings Table

  ## Overview
  This migration enables Supabase Realtime for the site_settings table.
  This allows the frontend to subscribe to changes and automatically update
  the footer contact information when settings are modified in the admin panel.

  ## Changes
  - Enable realtime publication for site_settings table
  - This allows clients to listen for INSERT, UPDATE, DELETE operations

  ## Impact
  After this migration, any changes to site_settings will be immediately
  broadcast to all connected clients, enabling live updates without page refresh.
*/

-- Enable realtime for site_settings table
ALTER PUBLICATION supabase_realtime ADD TABLE site_settings;