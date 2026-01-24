-- Storage policies for file uploads
-- Note: You must create these buckets in Supabase Dashboard → Storage first:
-- 1. company-assets (public, RLS enabled)
-- 2. user-assets (public, RLS enabled)

-- Company assets policies
CREATE POLICY "Users can upload company logos"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'company-assets'
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Public can view company logos"
ON storage.objects FOR SELECT
USING (bucket_id = 'company-assets');

CREATE POLICY "Admins can update company logos"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'company-assets'
  AND auth.role() = 'authenticated'
);

CREATE POLICY "Admins can delete company logos"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'company-assets'
  AND auth.role() = 'authenticated'
);

-- User assets policies
CREATE POLICY "Users can upload their own avatars"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'user-assets'
  AND auth.role() = 'authenticated'
  -- Allow uploads to avatars/ folder
  AND (storage.foldername(name))[1] = 'avatars'
);

CREATE POLICY "Public can view user avatars"
ON storage.objects FOR SELECT
USING (bucket_id = 'user-assets');

CREATE POLICY "Users can update their own avatars"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'user-assets'
  AND auth.role() = 'authenticated'
  AND (storage.foldername(name))[1] = 'avatars'
);

CREATE POLICY "Users can delete their own avatars"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'user-assets'
  AND auth.role() = 'authenticated'
  AND (storage.foldername(name))[1] = 'avatars'
);
