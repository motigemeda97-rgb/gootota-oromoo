# Gootota Oromoo — Supabase Database Architecture

This directory contains version-controlled PostgreSQL migrations, Row Level Security (RLS) policies, and Storage bucket configurations for **Gootota Oromoo**.

> **Important:** No historical seed data is included. Only verified, attributed historical records should ever be inserted into production tables.

## Migrations Overview

Apply the migrations strictly in numerical order:

1. [`migrations/20261229000001_initial_schema.sql`](./migrations/20261229000001_initial_schema.sql)
   - Creates enums: `user_role`, `hero_category`, `historical_period`, `publication_status`, `contribution_type`, `contribution_status`, `source_type`
   - Creates tables: `profiles`, `heroes`, `contributions`, `hero_images`, `sources`
   - Adds integrity constraints (URL-safe slugs, non-empty attribution/license, valid publication years, `http(s)` URL checks, safe storage paths, `jsonb` object validation)
   - Adds indexes for directory filtering, review queues, single primary image per hero, and foreign-key lookups
   - Adds triggers:
     - `handle_updated_at()` on `heroes` and `contributions`
     - `handle_new_user()` on `auth.users` (always assigns `role = 'contributor'`)
     - `guard_profile_role_change()` (blocks non-admin role self-escalation and `id` mutation)
     - `guard_contribution_updates()` (blocks contributors from modifying review status/notes and auto-stamps `reviewed_by`/`reviewed_at` for curators/admins)

2. [`migrations/20261229000002_rls_policies.sql`](./migrations/20261229000002_rls_policies.sql)
   - Defines `SECURITY DEFINER` role helpers (`public.is_admin()`, `public.is_curator_or_admin()`) with locked `search_path = ''` to avoid recursive RLS
   - Revokes direct RPC execution on internal trigger functions from client roles
   - Enables RLS on **all 5 tables**
   - Restricts anonymous visitors (`anon`) to **read-only** access on `heroes` where `publication_status = 'published'`, plus their linked `hero_images` and `sources`
   - Allows contributors to create, edit, and delete only their own **pending** `contributions`
   - Allows curators and administrators to review submissions and manage `heroes`, `hero_images`, and `sources`
   - Restricts profile role management and permanent hero deletion strictly to `admin`

3. [`migrations/20261229000003_storage_buckets.sql`](./migrations/20261229000003_storage_buckets.sql)
   - **`contribution-uploads`** (private, 10 MB limit, `jpeg`/`png`/`webp`/`pdf`): contributors upload/read/delete only inside `{auth.uid()}/`; curators/admins can read all and delete processed/rejected files.
   - **`hero-images`** (public read, 5 MB limit, `jpeg`/`png`/`webp`): readable publicly; writable/deletable only by curators and admins.

## Image Attribution & Copyright Policy

- Unreviewed or pending images MUST be uploaded to the private **`contribution-uploads`** bucket using the path pattern `{auth.uid()}/{uuid}-{filename}`.
- Images may only be copied/uploaded to the public **`hero-images`** bucket **after** editorial approval and verification of usage rights.
- Every object in **`hero-images`** MUST have a corresponding row in `public.hero_images` with non-empty:
  - `attribution` (photographer, archive, or collection credit)
  - `license_information` (permission, public domain status, or license terms)
  - `alt_text_en` (and `alt_text_om` whenever reviewed)
- Never place copyrighted, unattributed, or draft imagery in the public `hero-images` bucket.

## Security Rules for Environment Variables

Copy `../.env.example` to `../.env.local` and supply only:

```env
VITE_SUPABASE_URL=https://<your-project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<your-anon-publishable-key>
```

- **NEVER** put `SUPABASE_SERVICE_ROLE_KEY`, JWT secrets, or database passwords in `.env.local` or any frontend file. Anything prefixed with `VITE_` is exposed in browser bundles.

## Manual Supabase Dashboard Steps Remaining

1. **Create a Supabase Project**
   - Create a project in [Supabase Dashboard](https://supabase.com/dashboard) and choose your region.
2. **Apply Migrations**
   - **Option A (Supabase CLI):**
     ```bash
     supabase login
     supabase link --project-ref <your-project-ref>
     supabase db push
     ```
   - **Option B (Dashboard SQL Editor):**
     Open **SQL Editor** and run each migration file in exact order:
     1. `20261229000001_initial_schema.sql`
     2. `20261229000002_rls_policies.sql`
     3. `20261229000003_storage_buckets.sql`
3. **Configure Authentication**
   - In **Authentication → Providers**, enable Email sign-in (disable anonymous sign-ins).
   - Set **Site URL** and allowed **Redirect URLs** for local development (`http://localhost:5173`) and your future production domain.
   - Require email confirmation before granting contributor access.
4. **Verify Storage Buckets**
   - In **Storage**, confirm:
     - `contribution-uploads` is marked **Private** (10 MB limit)
     - `hero-images` is marked **Public** (5 MB limit)
   - Confirm policies appear under each bucket matching Migration 003.
5. **Bootstrap the First Administrator**
   - Sign up your admin account normally through Supabase Auth (or invite via Dashboard **Authentication → Users**). It will automatically receive `role = 'contributor'`.
   - Because self-promotion is blocked by RLS and `guard_profile_role_change()`, promote that account **once** from the trusted Dashboard **SQL Editor**:
     ```sql
     UPDATE public.profiles
     SET role = 'admin'
     WHERE id = '<your-auth-user-uuid>';
     ```
6. **Verify Security Advisors**
   - Open **Database → Advisors → Security Advisor** in the Supabase Dashboard and confirm there are no warnings for missing RLS, mutable `search_path`, or exposed tables.
7. **Connect Frontend Environment**
   - Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `gootota-oromoo/.env.local`.
   - Restart `npm run dev` so Vite picks up the variables.
   - Notice: existing placeholder records remain active until Phase 5 explicitly wires `src/services/heroService.js` into the UI.
