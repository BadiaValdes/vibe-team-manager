## Why

The project already defines the `003-stack` capability at spec level, but it still lacks an implementation-ready OpenSpec change that turns those requirements into an executable delivery plan. This change is needed now to align stack CRUD management with the current nomenclators navigation, shared UI primitives, technologies dataset, mock-data workflow, and frontend validation rules before coding begins.

## What Changes

- Create an implementation-ready OpenSpec change for frontend stack CRUD under nomenclators.
- Formalize the expected route, navigation behavior, in-memory dataset flow, global name filtering, deterministic pagination, stack details viewing, modal create/edit flow, confirmation delete flow, validation, sanitization, and feedback states for stack management.
- Define the technical design for implementing many-to-many stack and technology assignment using the existing technologies dataset and an autocomplete-enabled selection control.
- Break the implementation into concrete tasks covering routing, mock data, relationship modeling, validation, UI composition, autocomplete selection, and tests.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `003-stack`: refine the stack capability into an implementation-ready frontend CRUD specification tied to the current nomenclators navigation, shared primitives, modal flows, autocomplete technology assignment, and mock-data behavior.

## Impact

- Affected spec: `openspec/specs/003-stack/spec.md`
- Affected routes under `src/app` for the stack page inside nomenclators
- New frontend feature module under `src/features` for stack data, validation, mock state, and UI composition
- Integration with the existing technologies dataset to support many-to-many associations in the stack form
- Shared navigation constants and shared UI primitives around table, dialogs, dynamic form controls, and feedback
- Jest and React Testing Library coverage for the stack flow
