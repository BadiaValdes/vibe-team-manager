## Why

The project already defines the `001-roles` capability at spec level, but it still lacks an implementation-oriented change package that turns those requirements into an executable plan. This change is needed now to align the roles feature with the current application shell, shared UI primitives, and feature architecture before coding begins.

## What Changes

- Create an implementation-ready OpenSpec change for frontend member roles CRUD under nomenclators.
- Formalize the expected route, navigation behavior, in-memory dataset flow, modal create/edit experience, guarded delete flow, validation, sanitization, pagination, and feedback states.
- Define the technical design for implementing the feature with the current Next.js App Router structure, shared `DataTable`, shared dialog/form primitives, and feature-oriented architecture.
- Break the implementation into concrete tasks covering routing, state management, validation, UI composition, mock data, and tests.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `001-roles`: refine the member roles capability into an implementation-ready frontend CRUD specification tied to the current nomenclators navigation, shared primitives, and mock-data workflow.

## Impact

- Affected routes under `src/app/(root)` for the nomenclators member roles page.
- New frontend feature module under `src/features` for roles data, validation, mock state, and UI composition.
- Shared navigation constants and possibly shared UI composition around table, dialogs, and toasts.
- Jest and React Testing Library coverage for the new roles flow.
