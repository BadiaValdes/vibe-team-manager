## Why

The current member roles experience still exposes row badges for assigned members, lacks a simple global name filter, and fixes pagination behavior too tightly for the updated workflow. The roles screen now needs to align with the refined UX decisions captured for `001-roles`.

## What Changes

- Remove the assigned-members badge from member role rows in the roles table.
- Replace header-based table filtering with a single global filter by role name.
- Extend pagination so users can choose how many rows to view per page with the allowed sizes `5`, `15`, `25`, `50`, and `100`.
- Update the roles UX copy, state handling, and tests to reflect the revised filtering and pagination behavior.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `001-roles`: change the roles table presentation, replace header filters with a global name filter, and expand pagination behavior with selectable page sizes.

## Impact

- Affected spec: `openspec/specs/001-roles/spec.md`
- Affected frontend area: `src/features/roles`
- Affected tests: roles screen and controller coverage for filtering, table rendering, and pagination behavior
