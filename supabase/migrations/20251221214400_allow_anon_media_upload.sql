/*
  # Allow Anonymous Media Upload (Development Mode)

  ## Overview
  Updates storage policies to allow anonymous users to upload, update, and delete media files.
  This is needed while authentication is bypassed in development mode.

  ## Changes
  1. Update storage policies to allow anon role
  2. Maintain public read access for serving media

  ## Security Note
  This is for development purposes. In production, you should re-enable proper authentication
  and restrict these policies to authenticated users only.
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated users can upload media" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update media" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete media" ON storage.objects;
DROP POLICY IF EXISTS "Public can view media" ON storage.objects;

-- Allow anyone to upload files (development mode)
CREATE POLICY "Anyone can upload media"
ON storage.objects
FOR INSERT
TO public
WITH CHECK (bucket_id = 'media');

-- Allow anyone to update files (development mode)
CREATE POLICY "Anyone can update media"
ON storage.objects
FOR UPDATE
TO public
USING (bucket_id = 'media');

-- Allow anyone to delete files (development mode)
CREATE POLICY "Anyone can delete media"
ON storage.objects
FOR DELETE
TO public
USING (bucket_id = 'media');

-- Allow public read access to all files in the media bucket
CREATE POLICY "Public can view media"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'media');