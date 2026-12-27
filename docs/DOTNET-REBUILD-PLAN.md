# RA Transport .NET Rebuild

## Approved direction

Rebuild the application with Blazor WebAssembly and ASP.NET Core using C# and PostgreSQL. Keep the existing application and production deployment untouched while the new system is developed and reviewed.

## Repository isolation

- Work only on `local-postgres-migration`.
- Keep the existing `index.html`, Node.js prototype, React experiment, and deployed `main` branch intact during the rebuild.
- Place the new .NET solution under `src/`.
- Do not deploy or change the production Supabase project without a separate explicit approval.

## Target solution structure

```text
src/
  RATransport.sln
  RATransport.Web/             # Blazor WebAssembly UI
  RATransport.Api/             # ASP.NET Core HTTP API and composition root
  RATransport.Application/     # Use cases, DTOs, service contracts
  RATransport.Domain/          # Domain entities and business rules
  RATransport.Infrastructure/  # PostgreSQL/Npgsql persistence and repositories
tests/
  RATransport.Domain.Tests/
  RATransport.Application.Tests/
  RATransport.Api.Tests/
```

Dependency direction:
- Domain has no dependency on infrastructure or UI.
- Application depends on Domain.
- Infrastructure implements Application persistence contracts.
- API composes Application and Infrastructure and exposes HTTP endpoints.
- Blazor WebAssembly talks only to the API; it never connects directly to PostgreSQL.

## Persistence and data safety

- PostgreSQL remains the data store. Supabase-hosted PostgreSQL is the online target for the first deployment; the restored local database is for schema/data verification and isolated tests.
- Use Npgsql and explicit, reviewed mappings to the existing 25 tables.
- Do not run EF Core schema creation, automatic migrations, destructive SQL, or schema changes against the existing database.
- Start with read-only endpoints. Enable writes only after the user reviews and approves authentication, ownership, authorization, validation, and local write tests.
- Preserve existing identifiers, date semantics, relationships, and business rules. In particular, map PostgreSQL `date` values without UTC date shifts.
- Keep secrets in server-side environment configuration; never put database credentials or service-role secrets in WebAssembly.

## Security

- Authentication and authorization are server-side responsibilities.
- Preserve the existing application’s role/permission and company-owner scoping requirements, but inspect the actual schema and backup contents before implementing them.
- The backup previously excluded `app_user_roles`; do not assume local role records exist.
- Do not expose records across owners/tenants. Every repository query must apply the verified ownership scope.
- Choose a secure cookie/token strategy only after reviewing the current Supabase auth behavior and deployment topology.

## UI approval workflow

- Initially reproduce the current visual identity and layout; do not redesign the look without presenting a preview.
- Build shared layout/components and separate feature modules.
- For each module: inventory existing behavior, implement UI, present preview, receive user approval, connect API, then test.
- Finance and subcontractor settlement features are last.
- No charts unless explicitly requested.

## Delivery sequence

1. Inspect the current application, existing React experiment, database schema, constraints, and authentication/permission behavior.
2. Verify .NET SDK availability and create the solution/project skeleton.
3. Establish API health and read-only database connectivity using the local test database.
4. Implement authentication/authorization design and verify owner isolation.
5. Build Dashboard shell and navigation in Blazor; obtain visual approval.
6. Implement Employees and Tours, then Work Hours and reports.
7. Implement Fleet, then remaining operational modules.
8. Implement finance last.
9. Run integration/security tests and reconcile data before a separately approved online rollout.

## Current status

- Architecture decision approved: Blazor WebAssembly + ASP.NET Core + PostgreSQL.
- Repository branch: `local-postgres-migration`.
- This document records the approved target architecture. It does not claim that the .NET solution has been scaffolded, built, tested, or deployed.
