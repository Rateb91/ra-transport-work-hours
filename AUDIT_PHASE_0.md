# RA Transport — Phase 0 Safety Audit
Date: 2026-12-05

## Scope
- Production Supabase project: `mdxmozjfsoxpwyddrdpe` (region eu-central-2, PostgreSQL 17.11, ACTIVE_HEALTHY).
- GitHub repository: `Rateb91/ra-transport-work-hours`
- Source snapshot: `main` branch, index.html blob SHA `86dc30cd76d2f90ba53bf8f5adcbcfb5f030ce3e`.
- This audit branch was created from main: `audit/phase-0-safety-2026-12-05`.
- No production schema, records, policies, or application code were modified in this phase.

## Database inventory
- 25 public tables were found.
- RLS is enabled on all 25 public tables.
- Current row counts (inventory snapshot): employees 4; work_shifts 134; tours 9; fleet_vehicles 7; fleet_vehicle_tours 21; zipmend_invoices 1; subcontractors 2; subcontractor_invoices 4; subcontractor_invoice_lines 31; subcontractor_tour_rates 1; subcontractor_tour_day_rates 77; subcontractor_monthly_diesel_rates 78; subcontractor_monthly_special_payments 1; subcontractor_monthly_adjustments 23; activity_logs 163; subcontractor_invoice_profiles 2; subcontractor_self_billing_documents 4; subcontractor_price_history 0; route_pharmacy_overrides 5; app_user_roles 1; fleet_maintenance 0; fleet_parts 4; fleet_maintenance_parts 0; special_trips 3; recipe_pickup_dates 2.
- Migration history was enumerated; latest observed migration: `20261204210703_add_recipe_pickup_dates`.

## Confirmed backup gap
The current frontend `backupTables()` exports only 20 tables. It omits:
- `activity_logs`
- `app_user_roles`
- `route_pharmacy_overrides`
- `subcontractor_price_history`
- `recipe_pickup_dates`

Therefore the existing in-app export must not be described as a complete system backup. The restore routine also iterates only that same 20-table allowlist.

## Confirmed destructive relationships
- Deleting an employee cascades to `work_shifts` (historical hours).
- Deleting a vehicle cascades to `fleet_maintenance` and `fleet_vehicle_tours`.
- Deleting a subcontractor cascades to several historical/rate/payment tables, including tour rates, day rates, diesel rates, monthly adjustments, special payments, and invoice profiles.
- Deleting an auth user cascades to numerous business tables. Account deletion must be treated as a full data-destruction operation.
- Some related records are protected with RESTRICT or SET NULL; the complete FK inventory was queried separately during the audit.

## Supabase advisor findings
- SECURITY DEFINER functions `capture_activity_log()` and `fleet_adjust_part_stock()` are executable by anon and authenticated according to the current linter.
- `is_ra_super_admin()` and `ra_has_permission(text,text)` are executable by authenticated.
- Leaked-password protection is disabled.
- 12 foreign keys are reported without covering indexes.
- 8 indexes are reported unused; do not drop them without workload/plan review.
- `app_user_roles` has overlapping permissive SELECT policies.
- A public/anon SELECT policy on `route_pharmacy_overrides` uses `true`; this appears tied to public tour-link behavior and must be redesigned without breaking public route pages.

## Critical limitation / next required safety gate
No verified restorable production data dump has been created in this phase. The Supabase MCP tools available here can inspect SQL/schema and migration state, but do not expose a native downloadable physical backup/restore operation. The in-app export is incomplete as noted above. Before any production DDL or data repair, obtain a complete Supabase backup (Dashboard backup/PITR or a verified pg_dump including data and schema) and test restore in an isolated environment.

## Next steps (no production writes yet)
1. Obtain and verify complete DB backup + isolated restore.
2. Review exact definitions and grants of SECURITY DEFINER functions.
3. Review public route-link data contract and narrow anonymous access safely.
4. Implement archival/soft-delete behavior for employees, vehicles, subcontractors.
5. Repair and test backup/restore coverage before other data changes.
