-- =============================================================================
-- Gootota Oromoo — Migration 001: Initial Database Schema
-- =============================================================================
-- Creates core enums, tables, relationships, integrity constraints, triggers,
-- and indexes for the bilingual Oromo historical archive.
--
-- IMPORTANT:
-- - Does NOT seed invented historical records or placeholder heroes.
-- - Does NOT store secrets or service-role keys.
-- - RLS policies are applied in Migration 002 (20261229000002_rls_policies.sql).
-- =============================================================================

-- Required for gen_random_uuid() on older PostgreSQL builds (pre-installed on Supabase)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Enum Types
-- -----------------------------------------------------------------------------

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role' AND typnamespace = 'public'::regnamespace) THEN
    CREATE TYPE public.user_role AS ENUM ('contributor', 'curator', 'admin');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'hero_category' AND typnamespace = 'public'::regnamespace) THEN
    CREATE TYPE public.hero_category AS ENUM (
      'leadership',
      'scholarship',
      'arts-literature',
      'civic-heritage'
    );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'historical_period' AND typnamespace = 'public'::regnamespace) THEN
    CREATE TYPE public.historical_period AS ENUM (
      'early-era',
      '19th-century',
      'early-20th-century',
      'late-20th-century',
      'contemporary'
    );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'publication_status' AND typnamespace = 'public'::regnamespace) THEN
    CREATE TYPE public.publication_status AS ENUM (
      'draft',
      'in_review',
      'published',
      'archived'
    );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'contribution_type' AND typnamespace = 'public'::regnamespace) THEN
    CREATE TYPE public.contribution_type AS ENUM (
      'new_hero',
      'biography_update',
      'image_submission',
      'source_submission',
      'correction'
    );
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'contribution_status' AND typnamespace = 'public'::regnamespace) THEN
    CREATE TYPE public.contribution_status AS ENUM ('pending', 'approved', 'rejected');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'source_type' AND typnamespace = 'public'::regnamespace) THEN
    CREATE TYPE public.source_type AS ENUM (
      'book',
      'journal_article',
      'archival_document',
      'oral_history',
      'newspaper',
      'institutional_record',
      'other'
    );
  END IF;
END
$$;

-- -----------------------------------------------------------------------------
-- 2. Tables
-- -----------------------------------------------------------------------------

-- 2.1 User profiles linked 1:1 with auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT '',
  role public.user_role NOT NULL DEFAULT 'contributor',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT profiles_display_name_length CHECK (char_length(display_name) <= 120)
);

COMMENT ON TABLE public.profiles IS 'Application profile and RBAC role linked to auth.users.';
COMMENT ON COLUMN public.profiles.role IS 'contributor (default), curator (editorial reviewer), or admin (full governance). Only admins may change roles.';

-- 2.2 Bilingual historical heroes archive
CREATE TABLE IF NOT EXISTS public.heroes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name_en text NOT NULL,
  name_om text,
  short_description_en text,
  short_description_om text,
  biography_en text,
  biography_om text,
  historical_period public.historical_period NOT NULL,
  dates_label text,
  category public.hero_category NOT NULL,
  publication_status public.publication_status NOT NULL DEFAULT 'draft',
  is_featured boolean NOT NULL DEFAULT false,
  created_by uuid REFERENCES public.profiles (id) ON DELETE SET NULL,
  updated_by uuid REFERENCES public.profiles (id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT heroes_slug_format CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  CONSTRAINT heroes_name_en_not_empty CHECK (btrim(name_en) <> ''),
  CONSTRAINT heroes_name_om_not_blank CHECK (name_om IS NULL OR btrim(name_om) <> '')
);

COMMENT ON TABLE public.heroes IS 'Verified bilingual historical records for Oromo heroes. Public visitors can only read rows with publication_status = ''published''.';
COMMENT ON COLUMN public.heroes.slug IS 'URL-safe lowercase identifier used by /heroes/:slug routes.';
COMMENT ON COLUMN public.heroes.dates_label IS 'Verified display era or date span (e.g. approximate century when exact dates are unknown). Null when unverified.';

-- 2.3 Community contributions pending editorial review
CREATE TABLE IF NOT EXISTS public.contributions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submitted_by uuid REFERENCES public.profiles (id) ON DELETE SET NULL,
  hero_id uuid REFERENCES public.heroes (id) ON DELETE SET NULL,
  contribution_type public.contribution_type NOT NULL,
  proposed_information jsonb NOT NULL,
  status public.contribution_status NOT NULL DEFAULT 'pending',
  reviewer_notes text,
  reviewed_by uuid REFERENCES public.profiles (id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT contributions_proposed_info_is_object CHECK (jsonb_typeof(proposed_information) = 'object'),
  CONSTRAINT contributions_hero_required_for_updates CHECK (
    contribution_type = 'new_hero' OR hero_id IS NOT NULL
  ),
  CONSTRAINT contributions_review_metadata_consistency CHECK (
    (status = 'pending' AND reviewed_at IS NULL)
    OR (status IN ('approved', 'rejected'))
  )
);

COMMENT ON TABLE public.contributions IS 'User-submitted archive proposals and corrections. Contributors cannot approve or publish records.';
COMMENT ON COLUMN public.contributions.proposed_information IS 'Structured JSON payload containing proposed fields, supporting source references, and image attribution notes.';

-- 2.4 Approved hero images with mandatory attribution and license metadata
CREATE TABLE IF NOT EXISTS public.hero_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hero_id uuid NOT NULL REFERENCES public.heroes (id) ON DELETE CASCADE,
  storage_path text NOT NULL UNIQUE,
  attribution text NOT NULL,
  license_information text NOT NULL,
  alt_text_en text NOT NULL,
  alt_text_om text,
  is_primary boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT hero_images_storage_path_safe CHECK (
    btrim(storage_path) <> ''
    AND storage_path NOT LIKE '/%'
    AND storage_path NOT LIKE '%..%'
  ),
  CONSTRAINT hero_images_attribution_required CHECK (btrim(attribution) <> ''),
  CONSTRAINT hero_images_license_required CHECK (btrim(license_information) <> ''),
  CONSTRAINT hero_images_alt_text_en_required CHECK (btrim(alt_text_en) <> '')
);

COMMENT ON TABLE public.hero_images IS 'Public hero image metadata linked to objects in the public ''hero-images'' Storage bucket. Attribution and license information are mandatory.';

-- 2.5 Historical sources and citations
CREATE TABLE IF NOT EXISTS public.sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hero_id uuid NOT NULL REFERENCES public.heroes (id) ON DELETE CASCADE,
  title text NOT NULL,
  author text,
  publication_year integer,
  source_url text,
  source_type public.source_type NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT sources_title_not_empty CHECK (btrim(title) <> ''),
  CONSTRAINT sources_publication_year_range CHECK (
    publication_year IS NULL OR (publication_year BETWEEN 1000 AND 2100)
  ),
  CONSTRAINT sources_url_scheme CHECK (
    source_url IS NULL OR source_url ~* '^https?://'
  )
);

COMMENT ON TABLE public.sources IS 'Traceable historical citations supporting hero records.';

-- -----------------------------------------------------------------------------
-- 3. Indexes
-- -----------------------------------------------------------------------------

-- heroes directory lookups and filtering
CREATE INDEX IF NOT EXISTS idx_heroes_publication_status
  ON public.heroes (publication_status);

CREATE INDEX IF NOT EXISTS idx_heroes_published_category_period
  ON public.heroes (category, historical_period)
  WHERE publication_status = 'published';

CREATE INDEX IF NOT EXISTS idx_heroes_published_featured
  ON public.heroes (updated_at DESC)
  WHERE publication_status = 'published' AND is_featured = true;

-- contributions review queue and contributor history
CREATE INDEX IF NOT EXISTS idx_contributions_submitted_by
  ON public.contributions (submitted_by);

CREATE INDEX IF NOT EXISTS idx_contributions_hero_id
  ON public.contributions (hero_id);

CREATE INDEX IF NOT EXISTS idx_contributions_status_created_at
  ON public.contributions (status, created_at DESC);

-- hero_images ordering and single-primary enforcement
CREATE INDEX IF NOT EXISTS idx_hero_images_hero_id_order
  ON public.hero_images (hero_id, display_order);

CREATE UNIQUE INDEX IF NOT EXISTS idx_hero_images_one_primary_per_hero
  ON public.hero_images (hero_id)
  WHERE is_primary = true;

-- sources lookup by hero
CREATE INDEX IF NOT EXISTS idx_sources_hero_id
  ON public.sources (hero_id);

-- -----------------------------------------------------------------------------
-- 4. Triggers & Utility Functions
-- -----------------------------------------------------------------------------

-- 4.1 Keep updated_at current on every row update
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_heroes_updated_at ON public.heroes;
CREATE TRIGGER trg_heroes_updated_at
  BEFORE UPDATE ON public.heroes
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_contributions_updated_at ON public.contributions;
CREATE TRIGGER trg_contributions_updated_at
  BEFORE UPDATE ON public.contributions
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- 4.2 Automatically create a contributor profile when a new auth user signs up.
--     Always assigns 'contributor' regardless of client-supplied metadata.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  initial_name text;
BEGIN
  initial_name := left(
    btrim(coalesce(NEW.raw_user_meta_data ->> 'display_name', '')),
    120
  );

  INSERT INTO public.profiles (id, display_name, role)
  VALUES (NEW.id, initial_name, 'contributor')
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- 4.3 Prevent non-admins from changing profile role or id (defense in depth alongside RLS).
--     Allows SQL Editor / postgres / service_role sessions (where auth.uid() IS NULL) to bootstrap admins.
CREATE OR REPLACE FUNCTION public.guard_profile_role_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  caller_role public.user_role;
BEGIN
  IF NEW.id IS DISTINCT FROM OLD.id THEN
    RAISE EXCEPTION 'Profile id cannot be modified.';
  END IF;

  IF NEW.role IS DISTINCT FROM OLD.role THEN
    IF auth.uid() IS NULL THEN
      -- Trusted administrative SQL session (e.g. Supabase SQL Editor or service_role)
      RETURN NEW;
    END IF;

    SELECT p.role INTO caller_role
    FROM public.profiles AS p
    WHERE p.id = auth.uid();

    IF caller_role IS DISTINCT FROM 'admin' THEN
      RAISE EXCEPTION 'Only administrators may change user roles.';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_profiles_guard_role_change ON public.profiles;
CREATE TRIGGER trg_profiles_guard_role_change
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_profile_role_change();

-- 4.4 Enforce contribution workflow integrity (defense in depth alongside RLS).
CREATE OR REPLACE FUNCTION public.guard_contribution_updates()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  caller_role public.user_role;
BEGIN
  -- Trusted administrative SQL session
  IF auth.uid() IS NULL THEN
    RETURN NEW;
  END IF;

  IF NEW.submitted_by IS DISTINCT FROM OLD.submitted_by THEN
    RAISE EXCEPTION 'Contribution submitter cannot be changed.';
  END IF;

  SELECT p.role INTO caller_role
  FROM public.profiles AS p
  WHERE p.id = auth.uid();

  IF caller_role IN ('curator', 'admin') THEN
    -- Automatically stamp reviewer metadata when status transitions out of pending
    IF NEW.status IS DISTINCT FROM OLD.status AND NEW.status IN ('approved', 'rejected') THEN
      NEW.reviewed_by := auth.uid();
      NEW.reviewed_at := now();
    ELSIF NEW.status = 'pending' AND OLD.status IS DISTINCT FROM 'pending' THEN
      NEW.reviewed_by := NULL;
      NEW.reviewed_at := NULL;
    END IF;
    RETURN NEW;
  END IF;

  -- Contributors may never alter review fields or status
  IF NEW.status IS DISTINCT FROM OLD.status
     OR NEW.reviewer_notes IS DISTINCT FROM OLD.reviewer_notes
     OR NEW.reviewed_by IS DISTINCT FROM OLD.reviewed_by
     OR NEW.reviewed_at IS DISTINCT FROM OLD.reviewed_at THEN
    RAISE EXCEPTION 'Contributors cannot modify contribution status or review metadata.';
  END IF;

  IF OLD.status IS DISTINCT FROM 'pending' THEN
    RAISE EXCEPTION 'Only pending contributions may be edited by their submitter.';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_contributions_guard_updates ON public.contributions;
CREATE TRIGGER trg_contributions_guard_updates
  BEFORE UPDATE ON public.contributions
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_contribution_updates();
