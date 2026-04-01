## 1. Routing and feature scaffolding

- [x] 1.1 Add the member roles route under the nomenclators area and wire the sidebar entry active state.
- [x] 1.2 Create the `src/features/roles` module structure for types, constants, controller, service, hooks, and UI concerns.
- [x] 1.3 Define the mock roles dataset and feature types, including the flag or metadata needed to block deletion when a role is in use.

## 2. Validation and business flow

- [x] 2.1 Implement the roles validation and sanitization schema for trimmed required values, uniqueness, and max-length rules.
- [x] 2.2 Implement controller or hook logic for in-memory listing, filtering, pagination, create, edit, and delete flows.
- [x] 2.3 Ensure create, edit, delete, and filter actions reset pagination to the first page.

## 3. UI implementation

- [x] 3.1 Build the roles screen using the shared table, dialog, and form primitives.
- [x] 3.2 Implement header filters, loading state, empty state, and no-results state for the roles table.
- [x] 3.3 Implement the shared create/edit modal flow and the guarded delete confirmation flow with disabled delete actions for used roles.
- [x] 3.4 Add success and error toast feedback for create, edit, delete, blocked delete attempts, and invalid submissions.

## 4. Verification and documentation

- [x] 4.1 Add Jest and React Testing Library coverage for roles validation, controller behavior, and primary CRUD interactions.
- [x] 4.2 Verify navigation highlighting and the nomenclators expanded state for the roles route.
- [x] 4.3 Update project documentation and changelog entries required by the feature implementation once coding begins.
