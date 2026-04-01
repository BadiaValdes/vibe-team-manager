## Why

The collaborators spec now includes a collaborator description, but the implemented feature does not yet capture or display that data. The change needs to align the feature with the updated collaborator model without altering table structure or filter behavior.

## What Changes

- Add a collaborator `description` field to the collaborator data model and mock seed records.
- Expose `description` in the collaborator create and edit modal flow.
- Show the collaborator description on the dedicated details page.
- Extend specs, tests, and implementation tasks to cover the new field.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `004-collaborators`: extend collaborator records with an editable description displayed in details.

## Impact

- Affected spec: `openspec/specs/004-collaborators/spec.md`
- Affected delta spec: `openspec/changes/collaborators-description/specs/004-collaborators/spec.md`
- Affected collaborator feature code under `src/features/collaborators`
