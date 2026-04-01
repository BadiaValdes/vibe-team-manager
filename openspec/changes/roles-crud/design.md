## Context

The application already has a persistent shell, a sidebar navigation system, reusable UI primitives, and a feature-oriented frontend architecture documented in `ARCHITECTURE.md`. The roles capability is already described in `openspec/specs/001-roles/spec.md`, but there is no active change package that explains how to implement it within the current codebase.

The implementation will be frontend-only and will use an in-memory mock dataset. The project already includes `zod`, `react-hook-form`, TanStack table support, reusable dialog/form primitives, and toast feedback through Sonner, so the design should reuse those assets instead of introducing new abstractions.

## Goals / Non-Goals

**Goals:**

- Implement roles management as a feature module aligned with the current project structure.
- Reuse shared primitives for table rendering, modal forms, dialogs, inputs, and feedback.
- Keep business flow out of presentation components by separating mock service/controller/state concerns from UI components.
- Support navigation, listing, filtering, pagination, create, edit, delete protection, validation, sanitization, and UX states required by `001-roles`.
- Keep the feature testable with focused unit and component tests.

**Non-Goals:**

- Backend persistence or API integration.
- Real authorization, permission matrices, or protected system roles.
- Organization-scoped roles.
- Server-driven pagination or filtering.

## Decisions

### Decision: Implement roles as a dedicated feature module under `src/features/roles`

The feature should follow the existing architecture guidance with `constants`, `controller`, `hooks`, `service`, `types`, and `ui` slices as needed. This keeps mock data behavior, validation, and table actions isolated from route files.

Alternative considered:

- Put all roles logic directly in the route component. Rejected because it would mix table behavior, form logic, and dataset rules into presentation code and make tests harder to target.

### Decision: Use in-memory mock data behind a feature service/controller boundary

The first version should expose mock role records through a service/controller layer even if the data is local. This preserves a clean seam for later backend integration and keeps the route component focused on composition.

Alternative considered:

- Store raw mock arrays directly in UI components. Rejected because future migration to backend persistence would require broader rewrites.
- Store raw mock arrays inside mock files. Approved to decouple mock data from UI components.

### Decision: Reuse shared `DataTable`, `DynamicFormDialog`, dialog, and toast primitives

The project already has generic primitives that cover the feature needs. Roles-specific behavior should be configured through columns, field definitions, and handlers rather than by building bespoke table and modal infrastructure.

Alternative considered:

- Create a custom roles table and modal from scratch. Rejected because it duplicates existing capabilities and increases maintenance cost.

### Decision: Validate and sanitize through a feature-level schema layer

The feature should define a Zod-backed validation layer that trims inputs, enforces uniqueness and max lengths, and sanitizes stored values before they reach frontend state. The UI should consume already-validated data and field-level messages.

Alternative considered:

- Perform ad hoc validation inside submit handlers. Rejected because rules become scattered and harder to test.

### Decision: Model delete protection as a role usage flag in mock data

The delete flow only needs to block removal when a role is used by team members. The simplest implementation path is to include a usage marker or derived `isInUse` flag in mock records or controller data and let the UI disable the delete action based on that state.

Alternative considered:

- Simulate a deeper relational lookup across future team-member modules. Rejected because it creates unnecessary coupling in a frontend-only phase.

## Risks / Trade-offs

- [Risk] The current generic `DataTable` may not provide all filter-header behaviors needed for per-column inputs. → Mitigation: extend the feature with lightweight roles-specific table wrappers while preserving the shared primitive for base rendering.
- [Risk] Sanitization expectations may be interpreted too broadly for a frontend-only phase. → Mitigation: document that sanitization is limited to safe rendering and cleaned client-side state, not backend security guarantees.
- [Risk] Delete protection could drift from future real usage rules. → Mitigation: keep the rule explicit as a mock-only business constraint and isolate it behind the controller/service boundary.
- [Risk] Navigation changes may affect existing sidebar active-state behavior. → Mitigation: update shared menu constants and verify behavior with targeted navigation tests.
- [Risk] Filters input could create a denial of service because of multiple backend calls. → Mitigation: debounce filter inputs.
