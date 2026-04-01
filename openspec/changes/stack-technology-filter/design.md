## Context

The stack feature already supports in-memory CRUD, a global name filter, pagination, many-to-many technology assignment, and a details view showing associated technologies. Users now need to search stacks through the technologies linked to them, not only through the stack name.

The existing stack records only store technology IDs, so technology-based filtering must resolve those IDs against the existing technologies dataset before matching. The change remains frontend-only and should preserve the current controller-driven architecture for derived state, filter resets, and pagination counts.

## Goals / Non-Goals

**Goals:**

- Add a technology-based filter to the stack listing flow.
- Keep filtering in memory and aligned with the current stack architecture.
- Reuse the existing technologies dataset as the source of searchable technology labels.
- Define deterministic behavior when name and technology filters are combined.
- Reset pagination when the technology filter changes, consistent with the current table behavior.

**Non-Goals:**

- Backend or API filtering.
- Changing stack creation or edit behavior.
- Adding technology creation or editing from the stack filter UI.
- Introducing server-side search indexing or persistence.

## Decisions

### Decision: Filter stacks by resolving associated technology IDs into technology names

The technology filter should resolve each stack's `technologyIds` through the existing relationship mapping layer and compare the filter input against associated technology names. Matching should be case-insensitive, trimmed, and use partial matching.

Alternative considered:

- Filter directly against raw technology IDs. Rejected because IDs are not user-facing and would make search behavior inconsistent with the rest of the UI.

### Decision: Keep name and technology filters as combined in-memory predicates

The stack screen should apply both filters at the same time, using AND semantics. A stack should remain visible only when it matches the current name filter and the current technology filter.

Alternative considered:

- Treat the filters as OR conditions. Rejected because it broadens the result set unexpectedly and makes the filter behavior less precise.

### Decision: Reset pagination when the technology filter changes

Changing the technology filter should reset the current page to the first page, the same way the screen already behaves for name filtering and CRUD actions.

Alternative considered:

- Preserve the current page after a technology filter change. Rejected because filter narrowing can invalidate the current page and create empty or confusing results.

### Decision: Use a searchable technology filter control in the stack screen

The stack screen should expose a dedicated filter control for technology alongside the current name filter. The control may reuse the existing input/search styling and should guide users to search by associated technology names.

Alternative considered:

- Overload the existing name filter so it also searches technologies implicitly. Rejected because it obscures the source of matches and weakens the spec's clarity.

## Risks / Trade-offs

- [Risk] Relationship resolution is now used both for rendering and filtering, which increases reliance on consistent technology mapping. -> Mitigation: keep matching logic behind the stack relationship/state layer and cover it with tests.
- [Risk] Additional filter UI can make the listing header denser. -> Mitigation: reuse the existing filter layout and keep the technology control compact and explicit.
- [Risk] Combined filters may produce more no-results states. -> Mitigation: keep the no-results wording aligned with active filters and test combined filter behavior.
