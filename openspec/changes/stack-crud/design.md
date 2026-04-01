## Context

The application already ships a nomenclators area, a persistent sidebar shell, and frontend-only CRUD implementations for member roles and technologies. Those features already define the local architecture pattern for route composition, controller boundaries, in-memory mock state, modal flows, deterministic pagination, and focused test coverage.

The stack capability is already defined in `openspec/specs/003-stack/spec.md`, but there is no implementation-ready change package describing how to build it in the current codebase. This feature remains frontend-only, uses mock data as the source of truth, and must reuse existing primitives such as `Surface`, `DataTable`, `DynamicFormDialog`, shared dialog components, inputs, skeletons, and Sonner feedback. It also introduces a many-to-many relationship with the existing technologies dataset, which requires a clear decision for how stack records will store technology references and how the UI will resolve those references.

## Goals / Non-Goals

**Goals:**

- Implement stack management as a dedicated feature module aligned with the current project structure.
- Reuse the existing nomenclators route pattern and shared UI primitives instead of introducing bespoke CRUD infrastructure.
- Keep relationship rules, filtering, pagination, modal orchestration, and validation outside presentation components.
- Support the requirements defined in `003-stack`: navigation, listing, global name filtering, pagination, details viewing, modal create/edit and delete, validation, sanitization, control-field hiding, many-to-many technology assignment, and UX states.
- Reuse the technologies dataset so one technology can appear in multiple stacks without duplicating technology records.
- Keep the feature easy to test through controller, service, and screen-level coverage.

**Non-Goals:**

- Backend persistence or API integration.
- Server-side filtering, pagination, or relationship resolution.
- Editing `createdAt` or `updatedAt` directly from the UI.
- Creating or editing technologies from inside the stack form.

## Decisions

### Decision: Implement stacks as a dedicated feature module under `src/features/stack`

The feature should mirror the proven roles and technologies structure with slices for `constants`, `controller`, `hooks`, `service`, `types`, `ui`, and `tests` where needed. This keeps the route file thin and preserves a clean seam for future backend integration.

Alternative considered:

- Place the stack flow directly in the route component. Rejected because it would mix navigation concerns, table behavior, modal state, validation, and relationship logic into presentation code and make tests harder to target.

### Decision: Represent stack-to-technology relationships by storing technology IDs in stack records

Stack records should store their own `id`, `name`, `description`, control fields, and an array of associated technology IDs. The UI and controller should resolve those IDs against the existing technologies mock dataset to render labels and provide autocomplete selection. This keeps the many-to-many relationship explicit without duplicating technology records inside each stack.

Alternative considered:

- Embed full technology objects directly inside stack records. Rejected because it duplicates source data and makes synchronization with the technologies dataset brittle.

### Decision: Reuse the existing technologies dataset as the source for stack assignment

The stack form should derive selectable technology options from the current technologies feature dataset or a shared mock data source aligned with it. This ensures the stack capability reflects technologies that already exist in the system and preserves the requirement that a technology can belong to multiple stacks.

Alternative considered:

- Maintain a separate stack-local technology catalog. Rejected because it would decouple stack assignment from the existing technologies capability and create conflicting sources of truth.

### Decision: Use shared modal primitives and a searchable multi-select pattern for technology assignment

Create and edit should use the existing dynamic form dialog pattern. The `technologies` field should be implemented as a searchable multi-select or autocomplete-enabled combobox experience that supports selecting at least two technologies. Delete should use a dedicated confirmation dialog component.

Alternative considered:

- Use a static checklist or plain multi-select without search. Rejected because the requirement explicitly calls for autocomplete behavior and the stack-to-technology dataset can grow over time.

### Decision: Expose stack details through a lightweight details view from the stack screen

The stack screen should provide a dedicated details action that opens a lightweight details view for the selected stack and lists its associated technologies. This keeps users on the nomenclators flow while exposing the relationship data they need without entering edit mode.

Alternative considered:

- Reuse the edit modal as the only way to inspect associated technologies. Rejected because users need a read-only details flow that does not imply modification intent.

### Decision: Centralize validation and sanitization in a feature-level form service

The feature should define a Zod-backed schema layer that trims inputs, enforces required fields, validates the alphanumeric name rule and max lengths, requires at least two associated technologies, and sanitizes stored values before they reach state. The UI should consume validated values and field-level errors instead of embedding rules in event handlers.

Alternative considered:

- Perform validation ad hoc inside component submit handlers. Rejected because the rules would be scattered across the UI and harder to test.

### Decision: Manage control fields in mock state only

`createdAt` and `updatedAt` should be set and updated inside the feature state/service layer. The UI should never expose them as visible form fields or table columns, but they should remain part of the underlying stack record shape for later persistence and auditing alignment.

Alternative considered:

- Expose control fields as read-only columns. Rejected because the spec explicitly keeps them hidden from screen and form flows.

### Decision: Use a single global name filter and deterministic local pagination in feature state

Filtering and pagination should live together in the feature state/controller, using the current project rule set: default page size `15`, selectable sizes `5`, `15`, `25`, `50`, and `100`, and reset to page one after create, edit, delete, or filter changes.

Alternative considered:

- Push filter or pagination state down into the table component. Rejected because the controller already owns CRUD side effects and should remain the single place that coordinates state resets and derived counts.

## Risks / Trade-offs

- [Risk] The stack feature depends on technologies data remaining available and aligned with the stack seed/mock model. → Mitigation: isolate technology option mapping behind a service boundary and keep stack records based on technology IDs instead of embedded objects.
- [Risk] The autocomplete multi-select experience may require extending or adapting the current shared dynamic form primitives. → Mitigation: reuse the existing searchable selection capabilities where possible and contain any needed extension inside shared form primitives rather than in stack-specific markup.
- [Risk] Many-to-many relationships can create stale references if technologies are renamed or removed later. → Mitigation: resolve IDs through a mapping layer and keep fallback-safe rendering in the stack table and form.
- [Risk] Hiding control fields may make debugging seed data updates less obvious during development. → Mitigation: keep `createdAt` and `updatedAt` explicit in feature types and tests even though they are not shown in the UI.
