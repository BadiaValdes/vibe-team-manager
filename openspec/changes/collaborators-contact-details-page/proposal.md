## Why

The collaborators feature currently lacks required contact fields and still treats details as an inline view pattern. The updated behavior needs collaborators to capture `phone` and `country`, seed records with public mock photos, and expose details through a dedicated page that can display the full collaborator profile.

## What Changes

- Add required `phone` and `country` fields to the collaborator form and data model.
- Seed collaborators with public photo URLs suitable for frontend mock data.
- Replace inline collaborator details viewing with a dedicated details page route.
- Extend the collaborators specification, tests, and implementation tasks to cover the new contact and details behavior.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `004-collaborators`: require contact fields, public mock photos, and route-based collaborator details pages.

## Impact

- Affected spec: `openspec/specs/004-collaborators/spec.md`
- Affected delta spec: `openspec/changes/collaborators-contact-details-page/specs/004-collaborators/spec.md`
- Affected collaborator feature code under `src/features/collaborators`
- Affected App Router route under `src/app/collaborators/[id]`
