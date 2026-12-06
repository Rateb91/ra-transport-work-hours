# RA Transport — Phase 1 Hardening Draft

Status: draft only; not applied to production.

Branch: `security/phase-1-hardening-draft-2026-12-06`

## Files
- `security/phase-1-hardening-local.sql`: guarded SQL for the local restore database only.

## Why this is staged
The current frontend uses authenticated direct table CRUD across the 25 public tables and calls two RPC functions:
- `create_subcontractor_invoice_atomic(jsonb, jsonb)`
- `create_subcontractor_self_billing_document(uuid, text, text, date)`

The draft intentionally leaves existing function grants and the two RPCs unchanged. It removes anonymous access from application tables while preserving the temporary anonymous SELECT path on `route_pharmacy_overrides`, because the public route pages still need it until the Edge Function replacement is deployed and verified.

## Local-only safety
The SQL aborts unless the current database is exactly `ra_transport_full_restore_test`. It must be run only against the local PostgreSQL restore, never against Supabase production.

## Changes in the draft
1. Revoke all direct table and sequence privileges from `anon`.
2. Re-grant only SELECT on `route_pharmacy_overrides` to `anon` temporarily.
3. Revoke `TRUNCATE`, `REFERENCES`, and `TRIGGER` from `authenticated` on all public tables, preserving CRUD.
4. Change the fleet and recipe-pickup RLS policy targets from `PUBLIC` to `authenticated`, retaining their predicates.
5. Revoke default grants for future `postgres`-created tables, sequences, and functions in `public`; revoke global default function EXECUTE from `PUBLIC`.
6. Do not alter existing RPC or trigger-function grants in this pass.

## Before any production rollout
- Run this only on the local restore and verify login, all CRUD workflows, both invoice RPCs, fleet maintenance/parts, recipe pickup dates, and public route pages.
- Deploy and test the public-route Edge Function for 92121 and 92113 before removing anonymous access to `route_pharmacy_overrides`.
- Check function execution grants and any functions created by roles other than `postgres`.
- Review Supabase advisors after applying to a staging project.
- Production changes require a fresh backup and the user's explicit approval.
- The production `supabase_admin` default ACLs are platform-managed and must not be modified; this draft only changes `postgres` defaults.

## Documentation references
- Supabase Securing your API: https://supabase.com/docs/guides/api/securing-your-api
- Supabase KB on `supabase_admin` default privileges: https://supabase.com/kb/troubleshooting/cant-change-the-default-privileges-of-supabase_admin-in-the-public-schema-448af9
