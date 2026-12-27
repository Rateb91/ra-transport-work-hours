# RA Transport – Modular Rebuild Plan

## Project decisions

- Rebuild the application with React + Vite and a modular Node.js + Express backend.
- Preserve the current application's visual identity and layout initially. UI improvements are proposed as previews and require explicit user approval before implementation.
- Keep the application available online.
- Keep Supabase PostgreSQL as the initial hosted database. Access it through the new backend rather than calling Supabase directly from browser code.
- Use the restored local PostgreSQL database only for development, schema/data comparison, and integration testing until parity is proven.
- Do not modify the production database, the `main` branch, or the current live deployment during the rebuild.
- Finance remains the final business module to migrate.
- No production cutover until functional, data-integrity, authorization, and security tests pass.

## Current application module inventory

The existing `index.html` contains these user-facing areas:

1. Dashboard: daily/monthly summaries, driver/tour/vehicle counts, invoice overview, recipe pickup reminders, activity preview, backup import/export.
2. Work hours: multi-date entry, employee selection, tour selection, total hours, special-ride association, notes, daily totals.
3. Tours: tour number and default-hours management.
4. Employees/drivers: employee records and subcontractor association.
5. Tour links and pharmacies: tour selection, pharmacy records, address overrides, search and status.
6. Monthly report: month/employee filters, hours/days/tours summaries, export and print.
7. Vehicle-tour assignments: fleet vehicles and assigned tours.
8. Workshop and inventory: maintenance records, parts inventory, stock/minimum/location/cost, maintenance parts.
9. Special trips: trip date/number/amount/owner/company filter and totals.
10. Zipmend: invoice entry/editing, VAT/net/gross calculations, payment status, print.
11. Finance: subcontractor profiles, self-billing profiles, tour rates/day rates, price history, monthly billing, invoice lines, adjustments, diesel rates, special payments, deductions/surcharges, reports and self-billing documents.
12. Users and permissions: account administration, role/permission management and active status.

The current application also uses Supabase Auth, the `app_user_roles` table, activity logging, and the `insert_route_pharmacy_and_shift` RPC. These must be mapped and replaced or integrated deliberately; they must not be silently dropped.

## Target repository structure

```text
frontend/
  src/
    app/                 # bootstrap, routing, providers
    core/                # API client, auth state, shared configuration
    components/          # reusable UI components
    modules/
      dashboard/
      work-hours/
      tours/
      employees/
      pharmacies/
      reports/
      fleet/
      workshop/
      special-trips/
      zipmend/
      finance/
      administration/
    styles/
backend/
  src/
    config/
    middleware/
    modules/
      auth/
      users/
      dashboard/
      work-hours/
      tours/
      employees/
      pharmacies/
      reports/
      fleet/
      workshop/
      special-trips/
      zipmend/
      finance/
      activity/
    shared/
      errors/
      validation/
      database/
database/
  migrations/
  seeds/
tests/
  unit/
  integration/
  authorization/
docs/
```

## Backend module convention

Each backend feature module should separate:
- routes: HTTP endpoint definitions
- controller: request/response handling
- service: business rules and orchestration
- repository: SQL/database access
- validation: request and domain validation

Database access must remain server-side. The browser must not receive database credentials or privileged service keys.

## Delivery sequence

### Phase 0 – Discovery and baseline
- Inventory all existing screens, forms, actions, calculations, permissions, RPC calls, and database dependencies.
- Capture the existing layout and responsive behavior as the visual baseline.
- Map every existing table and column used by the app.
- Compare local restored data with the hosted database without changing production data.

### Phase 1 – Foundation
- Create the React + Vite frontend structure.
- Create the modular Express backend structure.
- Configure environment handling, database access, structured errors, logging, and automated tests.
- Design authentication, session handling, authorization, and per-user data isolation.
- Keep the existing app operational while the new app is developed separately.

### Phase 2 – UI shell and approval
- Recreate the current header, navigation, sidebar, content layout, colors, typography, and responsive behavior in React.
- Present a runnable preview for user review.
- Do not treat visual changes as approved until the user explicitly approves them.

### Phase 3 – Operational modules
- Employees and tours.
- Work hours and daily operations.
- Monthly reports and exports.
- Pharmacies and route links.
- Fleet, workshop, and inventory.
- Special trips and Zipmend.

Each module is implemented and tested independently, with user review at the agreed checkpoints.

### Phase 4 – Finance
- Subcontractor profiles and pricing.
- Price history and day rates.
- Monthly billing, invoice lines, adjustments, diesel rates, special payments, deductions, and self-billing.
- Financial reports and document generation.
- Finance is intentionally scheduled after operational modules.

### Phase 5 – Cutover readiness
- Full regression testing against the current app.
- Data reconciliation and backup/restore test.
- Authentication and authorization tests.
- Production deployment to a separate preview/staging URL.
- User acceptance before any production switch.

## Non-negotiable safeguards

- No changes to `main` or the live deployment during development.
- No destructive schema or data changes without a reviewed migration and explicit approval.
- No production write operations during discovery.
- Never expose Supabase service-role credentials to the frontend.
- All user-scoped reads and writes must be authorized on the backend; do not trust a client-supplied user ID.
- Preserve old tour links and existing records unless an explicit migration plan proves otherwise.
- Every module must have tests for its key business rules and authorization boundaries.
