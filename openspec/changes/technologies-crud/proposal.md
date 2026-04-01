## Why

The project already defines the `002-technologies` capability at spec level, but it still lacks an implementation-ready OpenSpec change that turns those requirements into an executable delivery plan. This change is needed now to align the technologies CRUD flow with the current nomenclators navigation, shared UI primitives, mock-data workflow, and frontend validation rules before coding begins.

## What Changes

- Create an implementation-ready OpenSpec change for frontend technologies CRUD under nomenclators.
- Formalize the expected route, navigation behavior, in-memory dataset flow, global name filtering, deterministic pagination, modal create/edit flow, confirmation delete flow, validation, sanitization, derived years-of-existence behavior, and feedback states.
- Define the technical design for implementing the feature with the current Next.js App Router structure, shared table and dialog primitives, and feature-oriented architecture.
- Break the implementation into concrete tasks covering routing, mock data, state management, validation, UI composition, derived value handling, and tests.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `002-technologies`: refine the technologies capability into an implementation-ready frontend CRUD specification tied to the current nomenclators navigation, shared primitives, modal flows, and mock-data behavior.

## Impact

- Affected spec: `openspec/specs/002-technologies/spec.md`
- Affected routes under `src/app` for the technologies page inside nomenclators
- New frontend feature module under `src/features` for technologies data, validation, mock state, and UI composition
- Shared navigation constants and shared UI primitives around table, dialogs, and feedback
- Jest and React Testing Library coverage for the technologies flow
