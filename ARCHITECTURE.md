# RA Transport – modular structure

This branch is a safe refactor preview based on `main`.

## Current separation
- `index.html`: application shell and page markup.
- `assets/css/app.css`: shared application styles extracted from the original document.
- `assets/css/features/pharmacy.css`: pharmacy and tour-specific styles extracted separately.
- `assets/js/app.js`: existing application runtime extracted without changing its logic or Supabase integration.
- `assets/ra-transport-logo.svg`: existing brand asset.

## Refactoring rules
- Keep Supabase schema, authentication, existing IDs, permissions, and business logic unchanged while moving code.
- Move each feature's styles into `assets/css/features/`.
- Extract JavaScript feature modules incrementally only after mapping shared state and dependencies; avoid changing behavior during extraction.
- Split page markup into reusable components after the runtime has an explicit component-mount contract.
- Keep finance as the final feature migration and test every section against the original.

## Feature areas
Dashboard, Disposition (Arbeitszeiten, Tourenliste, Fahrer, Touren & Apotheken, Monatsbericht), Fuhrpark (Fahrzeuge & Touren, Werkstatt & Lager), Abrechnung (Sonderfahrten, Zipmend, Finanzen), Verwaltung (Benutzer & Rechte).
