-- =============================================================================
-- Gootota Oromoo — Migration 002: Row Level Security (RLS) Policies
-- =============================================================================
-- Enables strict RLS on every user-accessible table and defines role-scoped
-- access policies for anon, contributor, curator, and admin roles.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Role Helper Functions (SECURITY DEFINER avoids recursive RLS on profiles)
-- -----------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles AS p
    WHERE p.id = auth.uid()
      AND p.role = 'admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_curator_or_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles AS p
    WHERE p.id = auth.uid()
      AND p.role IN ('curator', 'admin')
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.is_curator_or_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_curator_or_admin() TO authenticated;

-- Trigger functions are invoked internally by PostgreSQL triggers only;
-- disallow direct PostgREST RPC execution from client roles.
REVOKE ALL ON FUNCTION public.handle_updated_at() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.guard_profile_role_change() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.guard_contribution_updates() FROM PUBLIC, anon, authenticated;

-- -----------------------------------------------------------------------------
-- 2. Enable RLS on Every Table
-- -----------------------------------------------------------------------------

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heroes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contributions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sources ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- 3. Explicit Base Table Privileges (defense in depth with RLS)
-- -----------------------------------------------------------------------------

REVOKE ALL ON TABLE public.profiles FROM anon, authenticated;
REVOKE ALL ON TABLE public.heroes FROM anon, authenticated;
REVOKE ALL ON TABLE public.contributions FROM anon, authenticated;
REVOKE ALL ON TABLE public.hero_images FROM anon, authenticated;
REVOKE ALL ON TABLE public.sources FROM anon, authenticated;

-- Anonymous visitors: read-only on public archive tables (filtered by RLS)
GRANT SELECT ON TABLE public.heroes TO anon;
GRANT SELECT ON TABLE public.hero_images TO anon;
GRANT SELECT ON TABLE public.sources TO anon;

-- Authenticated users: fine-grained permissions enforced below by RLS + triggers
GRANT SELECT, UPDATE ON TABLE public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.heroes TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.contributions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.hero_images TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.sources TO authenticated;

-- -----------------------------------------------------------------------------
-- 4. profiles Policies
-- -----------------------------------------------------------------------------

-- Users can view their own profile; curators/admins can view profiles for review context.
DROP POLICY IF EXISTS "profiles_select_own_or_staff" ON public.profiles;
CREATE POLICY "profiles_select_own_or_staff"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (id = auth.uid() OR public.is_curator_or_admin());

-- Users can update only their own profile (role changes are blocked by trigger & WITH CHECK).
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- Only administrators may update other users' profiles or manage administrative roles.
DROP POLICY IF EXISTS "profiles_update_admin" ON public.profiles;
CREATE POLICY "profiles_update_admin"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Direct profile INSERT/DELETE from clients is intentionally disallowed.
-- Profiles are created automatically via auth.users trigger (on_auth_user_created).

-- -----------------------------------------------------------------------------
-- 5. heroes Policies
-- -----------------------------------------------------------------------------

-- Public visitors (anon) can read only published heroes.
DROP POLICY IF EXISTS "heroes_select_published_anon" ON public.heroes;
CREATE POLICY "heroes_select_published_anon"
  ON public.heroes
  FOR SELECT
  TO anon
  USING (publication_status = 'published');

-- Authenticated users can read published heroes; curators/admins can read all statuses.
DROP POLICY IF EXISTS "heroes_select_authenticated" ON public.heroes;
CREATE POLICY "heroes_select_authenticated"
  ON public.heroes
  FOR SELECT
  TO authenticated
  USING (publication_status = 'published' OR public.is_curator_or_admin());

-- Only curators and administrators can create, modify, or publish hero records.
DROP POLICY IF EXISTS "heroes_insert_staff" ON public.heroes;
CREATE POLICY "heroes_insert_staff"
  ON public.heroes
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_curator_or_admin());

DROP POLICY IF EXISTS "heroes_update_staff" ON public.heroes;
CREATE POLICY "heroes_update_staff"
  ON public.heroes
  FOR UPDATE
  TO authenticated
  USING (public.is_curator_or_admin())
  WITH CHECK (public.is_curator_or_admin());

-- Only administrators may permanently delete hero records.
DROP POLICY IF EXISTS "heroes_delete_admin" ON public.heroes;
CREATE POLICY "heroes_delete_admin"
  ON public.heroes
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- -----------------------------------------------------------------------------
-- 6. contributions Policies
-- -----------------------------------------------------------------------------

-- Contributors see only their own submissions; curators/admins see all submissions.
DROP POLICY IF EXISTS "contributions_select_own_or_staff" ON public.contributions;
CREATE POLICY "contributions_select_own_or_staff"
  ON public.contributions
  FOR SELECT
  TO authenticated
  USING (submitted_by = auth.uid() OR public.is_curator_or_admin());

-- Authenticated contributors may insert their own pending submissions only.
-- They cannot pre-approve, reject, or attach reviewer metadata.
DROP POLICY IF EXISTS "contributions_insert_own_pending" ON public.contributions;
CREATE POLICY "contributions_insert_own_pending"
  ON public.contributions
  FOR INSERT
  TO authenticated
  WITH CHECK (
    submitted_by = auth.uid()
    AND status = 'pending'
    AND reviewer_notes IS NULL
    AND reviewed_by IS NULL
    AND reviewed_at IS NULL
  );

-- Contributors may edit only their own pending submissions (trigger blocks status/review fields).
DROP POLICY IF EXISTS "contributions_update_own_pending" ON public.contributions;
CREATE POLICY "contributions_update_own_pending"
  ON public.contributions
  FOR UPDATE
  TO authenticated
  USING (submitted_by = auth.uid() AND status = 'pending')
  WITH CHECK (
    submitted_by = auth.uid()
    AND status = 'pending'
    AND reviewer_notes IS NULL
    AND reviewed_by IS NULL
    AND reviewed_at IS NULL
  );

-- Curators and admins can review, approve, reject, and add reviewer notes.
DROP POLICY IF EXISTS "contributions_update_staff" ON public.contributions;
CREATE POLICY "contributions_update_staff"
  ON public.contributions
  FOR UPDATE
  TO authenticated
  USING (public.is_curator_or_admin())
  WITH CHECK (public.is_curator_or_admin());

-- Contributors may withdraw (delete) their own pending submission; admins may delete any.
DROP POLICY IF EXISTS "contributions_delete_own_pending_or_admin" ON public.contributions;
CREATE POLICY "contributions_delete_own_pending_or_admin"
  ON public.contributions
  FOR DELETE
  TO authenticated
  USING (
    (submitted_by = auth.uid() AND status = 'pending')
    OR public.is_admin()
  );

-- -----------------------------------------------------------------------------
-- 7. hero_images Policies
-- -----------------------------------------------------------------------------

-- Public visitors can read images only for published heroes.
DROP POLICY IF EXISTS "hero_images_select_published_anon" ON public.hero_images;
CREATE POLICY "hero_images_select_published_anon"
  ON public.hero_images
  FOR SELECT
  TO anon
  USING (
    EXISTS (
      SELECT 1
      FROM public.heroes AS h
      WHERE h.id = hero_images.hero_id
        AND h.publication_status = 'published'
    )
  );

-- Authenticated users can read images for published heroes; staff can read all.
DROP POLICY IF EXISTS "hero_images_select_authenticated" ON public.hero_images;
CREATE POLICY "hero_images_select_authenticated"
  ON public.hero_images
  FOR SELECT
  TO authenticated
  USING (
    public.is_curator_or_admin()
    OR EXISTS (
      SELECT 1
      FROM public.heroes AS h
      WHERE h.id = hero_images.hero_id
        AND h.publication_status = 'published'
    )
  );

-- Only curators and administrators can manage approved hero image metadata.
DROP POLICY IF EXISTS "hero_images_insert_staff" ON public.hero_images;
CREATE POLICY "hero_images_insert_staff"
  ON public.hero_images
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_curator_or_admin());

DROP POLICY IF EXISTS "hero_images_update_staff" ON public.hero_images;
CREATE POLICY "hero_images_update_staff"
  ON public.hero_images
  FOR UPDATE
  TO authenticated
  USING (public.is_curator_or_admin())
  WITH CHECK (public.is_curator_or_admin());

DROP POLICY IF EXISTS "hero_images_delete_staff" ON public.hero_images;
CREATE POLICY "hero_images_delete_staff"
  ON public.hero_images
  FOR DELETE
  TO authenticated
  USING (public.is_curator_or_admin());

-- -----------------------------------------------------------------------------
-- 8. sources Policies
-- -----------------------------------------------------------------------------

-- Public visitors can read sources only for published heroes.
DROP POLICY IF EXISTS "sources_select_published_anon" ON public.sources;
CREATE POLICY "sources_select_published_anon"
  ON public.sources
  FOR SELECT
  TO anon
  USING (
    EXISTS (
      SELECT 1
      FROM public.heroes AS h
      WHERE h.id = sources.hero_id
        AND h.publication_status = 'published'
    )
  );

-- Authenticated users can read sources for published heroes; staff can read all.
DROP POLICY IF EXISTS "sources_select_authenticated" ON public.sources;
CREATE POLICY "sources_select_authenticated"
  ON public.sources
  FOR SELECT
  TO authenticated
  USING (
    public.is_curator_or_admin()
    OR EXISTS (
      SELECT 1
      FROM public.heroes AS h
      WHERE h.id = sources.hero_id
        AND h.publication_status = 'published'
    )
  );

-- Only curators and administrators can manage historical source citations.
DROP POLICY IF EXISTS "sources_insert_staff" ON public.sources;
CREATE POLICY "sources_insert_staff"
  ON public.sources
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_curator_or_admin());

DROP POLICY IF EXISTS "sources_update_staff" ON public.sources;
CREATE POLICY "sources_update_staff"
  ON public.sources
  FOR UPDATE
  TO authenticated
  USING (public.is_curator_or_admin())
  WITH CHECK (public.is_curator_or_admin());

DROP POLICY IF EXISTS "sources_delete_staff" ON public.sources;
CREATE POLICY "sources_delete_staff"
  ON public.sources
  FOR DELETE
  TO authenticated
  USING (public.is_curator_or_admin());
