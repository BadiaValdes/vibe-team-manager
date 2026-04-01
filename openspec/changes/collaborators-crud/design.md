## Context

The application already ships a persistent sidebar shell and frontend-only CRUD modules for roles, technologies, and stacks. Those modules establish the current architecture pattern: thin route files, dedicated feature modules under `src/features`, in-memory mock state, modal CRUD flows, deterministic pagination, and focused Jest coverage.

The collaborators capability introduces a higher-level record type that references roles, technologies, and stacks together. This feature remains frontend-only, relies on mock data, and must expose direct sidebar navigation instead of the nomenclators grouping. It also requires richer filtering than the current modules because users must search collaborators by direct properties and by related entities, plus a details flow that reveals all collaborator data without entering edit mode.

## Goals / Non-Goals

**Goals:**

- Implement collaborator management as a dedicated feature module aligned with the existing codebase structure.
- Reuse current roles, technologies, and stacks datasets as the source of related assignments.
- Support modal create/edit and delete flows, details viewing, combined filters, and deterministic pagination.
- Centralize validation, sanitization, relationship resolution, and filter matching outside presentation components.
- Keep the collaborator minimum age configurable through a frontend environment variable.
- Make the feature easy to test through service, controller, and screen-level coverage.

**Non-Goals:**

- Backend persistence or API integration.
- Team membership assignment beyond the collaborator catalog itself.
- Inline creation of roles, technologies, or stacks from the collaborator form.
- Server-side filtering, pagination, or relationship resolution.

## Decisions

### Decision: Implement collaborators as a dedicated feature module under `src/features/collaborators`

The collaborator flow should mirror the proven structure used by roles, technologies, and stack with slices for `constants`, `controller`, `hooks`, `service`, `types`, `ui`, and `tests`. This keeps the route thin and leaves a clean seam for future backend integration.

Alternative considered:

- Place collaborator state directly in the route component. Rejected because it would mix UI, filter logic, relationship resolution, and modal orchestration in one place.

### Decision: Store related records by ID arrays inside collaborator records

Collaborator records should store their own primitive fields plus `technologyIds`, `stackIds`, and `roleIds`. The feature should resolve those IDs against the existing datasets to render labels, support details, and evaluate filters.

Alternative considered:

- Embed full related objects inside collaborators. Rejected because it duplicates source data and makes synchronization brittle.

### Decision: Use three combined in-memory filters with AND semantics

The collaborators list should apply three filters together:
- one input for `name` or `email`
- one input for related `stack` or `technology`
- one input for related `role`

All filters should compare trimmed values case-insensitively using partial matching and should only keep collaborators that satisfy every active filter.

Alternative considered:

- A single mega-filter for every field. Rejected because it obscures what the user is filtering and weakens UI clarity.

### Decision: Reuse autocomplete-style assignment controls for technologies, stacks, and roles

The collaborator form should use searchable multi-select controls for all three related datasets, matching the current stack assignment pattern. This keeps the experience consistent and scalable as reference datasets grow.

Alternative considered:

- Static checklists or native multiselects. Rejected because the requirement explicitly calls for autocomplete-enabled selection and the datasets are intended to expand.

### Decision: Manage collaborator validation in a feature-level form service with env-backed minimum age

The feature should define Zod-backed validation that trims values, validates name length, email format, date limits, non-negative experience, required assignments, and minimum age. The minimum age should come from a frontend environment variable with a safe fallback to the expected initial value.

Alternative considered:

- Hardcode age `18` directly in the form schema. Rejected because the requirement explicitly asks for configurability through environment variables.

### Decision: Expose all collaborator fields in a dedicated details dialog

The list should provide a details action that opens a read-only dialog showing all collaborator fields, including related technologies, stacks, and roles. This lets users inspect a collaborator completely without implying edit intent.

Alternative considered:

- Use edit as the only way to inspect all fields. Rejected because read-only inspection is a distinct user flow and was explicitly requested.

## Risks / Trade-offs

- [Risk] The collaborator feature depends on consistency across three existing datasets. -> Mitigation: isolate relationship mapping and filter matching behind dedicated services instead of scattering it through UI code.
- [Risk] Environment-backed minimum age can drift if the variable is missing or malformed. -> Mitigation: use a safe default fallback and cover the parsing logic with tests.
- [Risk] Combined filters may produce frequent no-results states. -> Mitigation: keep no-results messaging explicit and test individual and combined filter behavior.
- [Risk] The collaborator form is denser than other CRUD forms because it combines several related selectors. -> Mitigation: reuse searchable assignment patterns and keep validation feedback immediate with disabled submit when invalid.
