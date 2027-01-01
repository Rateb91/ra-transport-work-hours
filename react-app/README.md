# RA Transport – React migration

This is an isolated React + Vite application inside the preview branch.

## Commands
- `npm install`
- `npm run dev`
- `npm run build`

## Migration safety
- The original application at the repository root is retained unchanged.
- This React shell is currently a UI scaffold; it does not yet replace legacy Supabase operations.
- Existing Supabase schema, authentication, business rules and records must be preserved while migrating each feature.
- Migrate and verify Dashboard, Disposition, Fuhrpark and Administration first. Keep Finanzen last.
- Do not merge this branch into `main` until the user has tested and approved the completed migration.
