## Context

The application already ships a nomenclators area, a persistent sidebar shell, and an in-memory CRUD implementation for member roles under `src/features/roles`. That existing feature provides the strongest local pattern for route composition, controller boundaries, mock-state handling, modal flows, pagination, and focused tests.

The technologies capability is already defined in `openspec/specs/002-technologies/spec.md`, but there is no implementation-ready change package describing how to build it in the current codebase. This feature remains frontend-only, uses mock data as the source of truth, and should reuse existing primitives such as `Surface`, `DataTable`, `DynamicFormDialog`, shared dialog components, inputs, skeletons, and Sonner feedback.

## Goals / Non-Goals

**Goals:**

- Implement technologies management as a dedicated feature module aligned with the current project structure.
- Reuse the existing nomenclators route pattern and shared UI primitives instead of introducing bespoke CRUD infrastructure.
- Keep dataset rules, derived values, filtering, pagination, and modal orchestration outside presentation components.
- Support the requirements defined in `002-technologies`: navigation, listing, global name filtering, pagination, modal create/edit, confirmation delete, validation, sanitization, years-of-existence derivation, and UX states.
- Keep the feature easy to test through controller, service, and screen-level coverage.

**Non-Goals:**

- Backend persistence or API integration.
- Server-side filtering, pagination, or derived-field calculation.
- Relationship checks to determine whether a technology is in use.
- Editing `yearsOfExistence` directly as a stored user input.

## Decisions

### Decision: Implement technologies as a dedicated feature module under `src/features/technologies`

The feature should mirror the proven roles structure with slices for `constants`, `controller`, `hooks`, `service`, `types`, `ui`, and `tests` where needed. This keeps the route file thin and preserves a clean seam for future backend integration.

Alternative considered:

- Place the technologies flow directly in the route component. Rejected because it would mix navigation concerns, table behavior, modal state, and validation logic into presentation code and make tests harder to target.

### Decision: Reuse the existing roles CRUD architecture as the baseline implementation pattern

The technologies route should follow the same composition used by `src/app/nomenclators/member-roles/page.tsx` and `src/features/roles/ui/roles-screen.tsx`: route delegates to a screen component, the screen consumes a controller hook, and the controller coordinates state, dialogs, feedback, and form schema wiring.

Alternative considered:

- Build technologies around a new generic CRUD abstraction. Rejected because the repository already has one concrete feature pattern that is simpler, better proven locally, and faster to extend.

### Decision: Store technologies in in-memory mock state with frontend-derived `yearsOfExistence`

Technology records should store `id`, `name`, `description`, and optional `launchDate` in mock state. `yearsOfExistence` should be derived in the frontend from `launchDate` wherever the table or view model needs it, rather than being manually editable or persisted as authoritative input.

Alternative considered:

- Persist `yearsOfExistence` directly in mock records. Rejected because it can drift from `launchDate` and creates unnecessary synchronization logic for create and edit flows.

### Decision: Use shared modal primitives for create/edit and delete confirmation

Create and edit should use the existing dynamic form dialog pattern, while delete should use a dedicated confirmation dialog component. This matches the current UX language already used by roles and keeps action flows consistent inside nomenclators.

Alternative considered:

- Use inline row editing or separate full-page forms. Rejected because the current product pattern for CRUD in nomenclators is modal-driven and a separate flow would create unnecessary UX inconsistency.

### Decision: Centralize validation and sanitization in a feature-level form service

The feature should define a Zod-backed schema layer that trims inputs, enforces required fields, validates uniqueness, rejects future `launchDate` values, enforces the `description` max length, and sanitizes stored values before they reach state. The UI should consume validated values and field-level errors instead of embedding rules in event handlers.

Alternative considered:

- Perform validation ad hoc inside component submit handlers. Rejected because the rules would be scattered across the UI and harder to test.

### Decision: Use a single global name filter and deterministic local pagination in feature state

Filtering and pagination should live together in the feature state/controller, using the current project rule set: default page size `15`, selectable sizes `5`, `15`, `25`, `50`, and `100`, and reset to page one after create, edit, delete, or filter changes.

Alternative considered:

- Push filter or pagination state down into the table component. Rejected because the controller already owns CRUD side effects and should remain the single place that coordinates state resets and derived counts.

## Risks / Trade-offs

- [Risk] Deriving `yearsOfExistence` in the frontend can create subtle off-by-one behavior around current date comparisons. → Mitigation: keep the calculation logic isolated in a small utility/service with targeted tests for empty, same-year, and anniversary-boundary cases.
- [Risk] Reusing the roles implementation too literally could leak role-specific naming or assumptions into the technologies feature. → Mitigation: treat roles as a structural reference only and define separate technologies types, copy, tests, and constants.
- [Risk] Modal forms can hide validation or confirmation state if copy and field defaults are not explicit. → Mitigation: preload edit values through the controller, keep submit labels context-specific, and add screen tests for both create and edit flows.
- [Risk] Local sanitization may be misread as a security boundary. → Mitigation: keep the requirement explicit that this is frontend safe-rendering and cleaned client-state behavior only.
