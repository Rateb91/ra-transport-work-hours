# Local PostgreSQL migration

This work is isolated on branch `local-postgres-migration`. The default branch and the deployed site must remain unchanged.

## Current application architecture

- The application is currently a single `index.html` file.
- The browser loads `@supabase/supabase-js` from a CDN.
- The frontend creates a Supabase client directly with a project URL and publishable key.
- Reads and writes use the Supabase query-builder API (`db.from(...)`).
- Authentication uses Supabase email/password sessions.
- Authorization additionally checks `app_user_roles` for role, permissions, and active status.
- Application rows are scoped using a fixed company-owner UUID.

## Local target architecture

Use a local-only backend between the browser and the existing local PostgreSQL database:

```
Browser (local app)
   |
   | HTTP + session cookie
   v
Local Node.js API
   |
   | parameterized SQL
   v
PostgreSQL: ra_transport_json_test
```

The PostgreSQL password must exist only in a local `.env` file and must never be committed or sent to the browser.

## Important compatibility and security requirements

1. Do not change `main`, the current GitHub Pages deployment, or the production Supabase project.
2. Do not connect the local app to the production Supabase URL.
3. Do not expose PostgreSQL credentials, JWT signing secrets, or password hashes to the browser.
4. Implement local login and server-side authorization before enabling data writes.
5. The backup intentionally excluded `app_user_roles`; local roles and permissions therefore need an explicit setup step rather than being assumed to exist.
6. Preserve the existing table names and data model wherever possible.
7. Do not run automatic schema migrations or destructive SQL against the restored database.
8. Test read-only access first; enable writes only after the user reviews and approves the local authentication and ownership design.

## Implementation sequence

- Phase 1: document and verify the restored database schema and constraints.
- Phase 2: create a local-only backend with health check and read-only database connectivity.
- Phase 3: add local authentication, session handling, and owner/role authorization.
- Phase 4: add a compatibility data API and migrate one read-only application section at a time.
- Phase 5: test writes on the local database only, section by section.
- Phase 6: review finance last, then consider deployment separately.

## Current status

Architecture inspection only. No application source files have been changed yet, no database was modified, and no credentials were added to this repository.
