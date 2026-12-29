-- =============================================================================
-- Gootota Oromoo — Migration 003: Storage Buckets & Access Policies
-- =============================================================================
-- Configures two separate Supabase Storage buckets:
--   1. contribution-uploads (PRIVATE): staging area for contributor submissions
--   2. hero-images          (PUBLIC):  approved archival portraits & media
--
-- ATTRIBUTION REQUIREMENT:
-- Every object promoted to 'hero-images' MUST have a corresponding row in
-- public.hero_images containing non-empty attribution, license_information,
-- and alt_text_en before being referenced on the public site.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Create / Update Buckets
-- -----------------------------------------------------------------------------

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'contribution-uploads',
  'contribution-uploads',
  false,
  10485760, -- 10 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'hero-images',
  'hero-images',
  true,
  5242880, -- 5 MB
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- -----------------------------------------------------------------------------
-- 2. Private Bucket Policies: contribution-uploads
--    Expected path convention: {auth.uid()}/{uuid}-{filename}
-- -----------------------------------------------------------------------------

-- Contributors may upload only into their own user-id folder.
DROP POLICY IF EXISTS "contribution_uploads_insert_own_folder" ON storage.objects;
CREATE POLICY "contribution_uploads_insert_own_folder"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'contribution-uploads'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Contributors may view only their own uploads; curators & admins may view all for review.
DROP POLICY IF EXISTS "contribution_uploads_select_own_or_staff" ON storage.objects;
CREATE POLICY "contribution_uploads_select_own_or_staff"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'contribution-uploads'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.is_curator_or_admin()
    )
  );

-- Contributors may remove only their own unapproved uploads; curators & admins may clean up reviewed files.
DROP POLICY IF EXISTS "contribution_uploads_delete_own_or_staff" ON storage.objects;
CREATE POLICY "contribution_uploads_delete_own_or_staff"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'contribution-uploads'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.is_curator_or_admin()
    )
  );

-- -----------------------------------------------------------------------------
-- 3. Public Bucket Policies: hero-images
--    Read-only to the public; writes restricted strictly to curators & admins.
-- -----------------------------------------------------------------------------

DROP POLICY IF EXISTS "hero_images_public_select" ON storage.objects;
CREATE POLICY "hero_images_public_select"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'hero-images');

DROP POLICY IF EXISTS "hero_images_staff_insert" ON storage.objects;
CREATE POLICY "hero_images_staff_insert"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'hero-images'
    AND public.is_curator_or_admin()
  );

DROP POLICY IF EXISTS "hero_images_staff_update" ON storage.objects;
CREATE POLICY "hero_images_staff_update"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'hero-images'
    AND public.is_curator_or_admin()
  )
  WITH CHECK (
    bucket_id = 'hero-images'
    AND public.is_curator_or_admin()
  );

DROP POLICY IF EXISTS "hero_images_staff_delete" ON storage.objects;
CREATE POLICY "hero_images_staff_delete"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'hero-images'
    AND public.is_curator_or_admin()
  );
