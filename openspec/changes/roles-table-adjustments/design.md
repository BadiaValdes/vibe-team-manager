## Context

The member roles feature already exists as an in-memory CRUD flow under `src/features/roles`, with a dedicated table, controller hook, local state hook, and focused test coverage. The new change does not alter the data model, but it does adjust three user-facing interaction patterns: row presentation, filtering, and pagination controls.

## Goals / Non-Goals

**Goals:**
- Remove assigned-members badges from role rows without affecting delete protection rules.
- Replace header filtering with a simpler global filter by role name.
- Add selectable page-size behavior with the approved options `5`, `15`, `25`, `50`, `100`.
- Keep the roles flow frontend-only and consistent with existing CRUD tests.

**Non-Goals:**
- Changing the role data shape or removing `isInUse` / `memberCount` from mock data.
- Adding backend integration or server-side filtering/pagination.
- Expanding filtering beyond the global `name` filter.

## Decisions

- Keep delete protection data even after removing the badge.
  Rationale: the UI no longer shows the assigned-members count, but deletion still depends on whether a role is in use. Preserving the current mock fields avoids unnecessary churn in guards and tests.

- Implement filtering as a single screen-level control instead of per-column header inputs.
  Rationale: this matches the revised UX requirement and simplifies the table header rendering. Alternatives considered: leaving hidden table-driven filter state in place, or keeping a toolbar with multiple filters. Both were rejected because they preserve unnecessary complexity.

- Make page size a controlled piece of roles state with reset-to-first-page behavior.
  Rationale: page size affects pagination math in the same place as current page and global filtering. Alternatives considered: keeping the current fixed page size or storing page size only in the view. Both make pagination behavior harder to reason about and test consistently.

## Risks / Trade-offs

- [Risk] Removing the badge may also remove useful status context from the table.
  → Mitigation: keep the delete-disabled behavior and allow future iterations to surface usage context elsewhere if needed.

- [Risk] Adding page-size selection can invalidate assumptions in current tests and UI copy.
  → Mitigation: update controller and screen tests alongside the implementation and keep the allowed options explicit.

- [Risk] Global filtering and page size resets can create UX surprises if not documented in the interface.
  → Mitigation: keep the pagination summary and filter affordance explicit in the screen copy.
