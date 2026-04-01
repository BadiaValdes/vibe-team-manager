## Why

The workspace already manages roles, technologies, and stacks, but it still lacks the collaborator catalog that ties those reference records into actual people entries. This change is needed now to complete the core frontend workspace management flow with a mock-data collaborator CRUD that supports filtering, details, and reusable many-to-many assignments.

## What Changes

- Implement an OpenSpec change for frontend collaborator CRUD using mock data.
- Define the route, direct sidebar navigation entry, in-memory dataset flow, combined filters, pagination rules, modal create/edit and delete flows, and collaborator details viewing.
- Formalize collaborator validation, including environment-configurable minimum age, future-date protection, required related assignments, and sanitized frontend storage.
- Define the many-to-many relationship model between collaborators and existing roles, technologies, and stacks.
- Break implementation into concrete tasks covering routing, mock data, validation, relationship mapping, UI composition, autocomplete selectors, and tests.

## Capabilities

### New Capabilities

- `004-collaborators`: frontend collaborator CRUD with mock data, combined filters, details view, modal flows, and many-to-many assignments to roles, technologies, and stacks.

### Modified Capabilities

- None.

## Impact

- New spec-backed change under `openspec/changes/collaborators-crud`
- New frontend route and sidebar entry for collaborators
- New feature module under `src/features` for collaborator types, state, validation, mock data, controller logic, and UI
- Reuse of existing technologies, stacks, and roles datasets for autocomplete assignment and filter matching
- Tests for collaborator CRUD, details view, combined filters, and navigation behavior
