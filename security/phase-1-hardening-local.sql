-- RA Transport Phase 1: local-only security hardening draft
-- Target: ra_transport_full_restore_test (PostgreSQL 19 local restore)
-- DO NOT run this file against the Supabase production project.
-- Existing data is not changed. All statements below are privilege/policy changes.
-- Run on the local restore first, then test login, CRUD, invoices, and public route links.

BEGIN;

DO $guard$
BEGIN
  IF current_database() <> 'ra_transport_full_restore_test' THEN
    RAISE EXCEPTION
      'Safety stop: expected local database ra_transport_full_restore_test, got %',
      current_database();
  END IF;
END
$guard$;

-- 1) Remove anonymous access to application tables and sequences.
-- Keep the one SELECT path currently required by the public route pages.
REVOKE ALL PRIVILEGES ON ALL TABLES IN SCHEMA public FROM anon;
GRANT SELECT ON TABLE public.route_pharmacy_overrides TO anon;
REVOKE ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public FROM anon;

-- 2) Remove structural privileges from signed-in browser users.
-- CRUD privileges remain; RLS continues to govern rows.
REVOKE TRUNCATE, REFERENCES, TRIGGER
  ON ALL TABLES IN SCHEMA public
  FROM authenticated;

-- 3) Restrict the four policy groups currently assigned to PUBLIC.
-- Signed-in RA Transport users retain the same policy predicates.
ALTER POLICY fleet_maintenance_ra_select
  ON public.fleet_maintenance TO authenticated;
ALTER POLICY fleet_maintenance_ra_insert
  ON public.fleet_maintenance TO authenticated;
ALTER POLICY fleet_maintenance_ra_update
  ON public.fleet_maintenance TO authenticated;
ALTER POLICY fleet_maintenance_ra_delete
  ON public.fleet_maintenance TO authenticated;

ALTER POLICY fleet_maintenance_parts_ra_select
  ON public.fleet_maintenance_parts TO authenticated;
ALTER POLICY fleet_maintenance_parts_ra_insert
  ON public.fleet_maintenance_parts TO authenticated;
ALTER POLICY fleet_maintenance_parts_ra_update
  ON public.fleet_maintenance_parts TO authenticated;
ALTER POLICY fleet_maintenance_parts_ra_delete
  ON public.fleet_maintenance_parts TO authenticated;

ALTER POLICY fleet_parts_ra_select
  ON public.fleet_parts TO authenticated;
ALTER POLICY fleet_parts_ra_insert
  ON public.fleet_parts TO authenticated;
ALTER POLICY fleet_parts_ra_update
  ON public.fleet_parts TO authenticated;
ALTER POLICY fleet_parts_ra_delete
  ON public.fleet_parts TO authenticated;

ALTER POLICY recipe_pickup_dates_select
  ON public.recipe_pickup_dates TO authenticated;
ALTER POLICY recipe_pickup_dates_insert
  ON public.recipe_pickup_dates TO authenticated;
ALTER POLICY recipe_pickup_dates_delete
  ON public.recipe_pickup_dates TO authenticated;

-- 4) Harden DEFAULT PRIVILEGES for objects created by postgres in public.
-- This affects future objects only. Existing tables/functions are not changed.
-- New application objects will need explicit GRANTs alongside RLS policies.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON TABLES FROM anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON SEQUENCES FROM anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON FUNCTIONS FROM anon, authenticated, service_role;

-- PostgreSQL's global PUBLIC EXECUTE default must be revoked without IN SCHEMA.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres
  REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

COMMIT;

-- Expected effects after commit:
-- * anon: no access to public application tables except SELECT on route_pharmacy_overrides.
-- * authenticated: existing SELECT/INSERT/UPDATE/DELETE grants remain; RLS still controls rows.
-- * authenticated: no TRUNCATE/REFERENCES/TRIGGER privileges on public tables.
-- * four policy groups now target authenticated, not PUBLIC.
-- * future postgres-created public tables/sequences/functions receive no automatic API-role grants.
-- * existing RPC functions used by the app are untouched.
-- * public route_pharmacy_overrides remains temporarily readable until the Edge Function
--   is deployed, tested, and the direct anonymous SELECT grant/policy can be removed.
