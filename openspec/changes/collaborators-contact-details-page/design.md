## Context

The collaborators feature already supports mock CRUD, related assignments, combined filters, and a details action. The details experience now needs to move to its own page, while collaborator records also need required contact metadata and a public photo so the profile page can render a richer catalog entry.

The existing collaborator implementation already centralizes form validation, in-memory state, and relationship mapping, so the change should extend those layers rather than introducing a parallel model.

## Goals / Non-Goals

**Goals:**

- Add required `phone` and `country` fields to collaborator creation and editing.
- Persist a `photoUrl` on collaborator records for mock rendering.
- Replace the inline details interaction with a dedicated collaborator details route.
- Keep the existing CRUD, filter, and pagination behavior intact.
- Preserve deterministic tests by resetting the in-memory collaborator store between cases.

**Non-Goals:**

- Backend persistence or photo upload flows.
- Country catalogs, phone masking, or locale-aware formatting.
- Editing photos from the UI.
- Introducing team membership behavior.

## Decisions

### Decision: Store `photoUrl` directly on collaborator records

The mock collaborator record should contain a direct `photoUrl` string so both the list flow and the details page can render public mock imagery without another resolution layer.

Alternative considered:

- Derive photos from external APIs at render time. Rejected because it adds runtime dependency and makes the mock dataset less deterministic.

### Decision: Use a dedicated route for collaborator details

Collaborator details should be rendered on `/collaborators/[id]` instead of a modal or inline dialog. This makes the full profile easier to scan and supports richer information density without overloading the list screen.

Alternative considered:

- Keep a modal details view. Rejected because the user explicitly requested a new page and the growing record payload is a poor fit for modal space.

### Decision: Keep create and edit in dialogs while only details moves to a page

Create, edit, and delete should preserve the current modal behavior. Only the details action changes interaction mode.

Alternative considered:

- Move edit to a full page as well. Rejected because it is outside the requested scope and would create unnecessary UX churn.

## Risks / Trade-offs

- [Risk] Public image URLs can fail independently of the app. -> Mitigation: use stable mock URLs and keep text details fully usable without image dependency.
- [Risk] The in-memory collaborator store can leak state across tests. -> Mitigation: expose an explicit store reset helper and call it in collaborator tests.
- [Risk] Route-based details means deleted collaborators can leave stale URLs. -> Mitigation: show a not-found state on the details page when the record is missing.
