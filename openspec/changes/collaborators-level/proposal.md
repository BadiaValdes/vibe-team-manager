## Why

The collaborators feature currently supports a functional details page and CRUD flow, but it does not capture proficiency per technology, the details layout is simpler than the design direction now expected by the product, and collaboration actions such as sharing or editing directly from details are missing. The feature needs a richer profile model and a stronger details experience now that collaborators are becoming a more central workspace record.

## What Changes

- Redesign the collaborator details page so it follows the structural direction of `.docs/template/teman_team_details/code.html`.
- Change collaborator technology assignments so each selected technology carries a required proficiency level from `0` to `5`.
- Allow collaborator editing directly from the details page while reusing the existing collaborator edit flow.
- Replace the current single-step collaborator create/edit modal with a stepper-based modal flow.
- Add a share-profile capability that opens a modal with the collaborator details link and a copy action.
- Keep collaborator listing, filtering, and deletion behavior out of scope for this change.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `004-collaborators`: extend collaborator details, editing, and technology assignment requirements with technology levels, a redesigned details layout, a share flow, and a stepper-based edit/create experience.

## Impact

- Affected spec: `openspec/specs/004-collaborators/spec.md`
- Affected delta spec: `openspec/changes/collaborators-level/specs/004-collaborators/spec.md`
- Affected collaborator feature code under `src/features/collaborators`
- Affected collaborator details route under `src/app/collaborators/[id]`
- Affected collaborator form model and mock data shape for technology assignments
