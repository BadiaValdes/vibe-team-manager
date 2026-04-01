## Context

The collaborators feature already provides mock CRUD, a dedicated details page, contact fields, descriptions, and related assignments to technologies, stacks, and roles. That implementation currently stores technologies as a plain list of IDs and renders details in a compact profile page that does not follow the richer structural template now requested by the product.

This enhancement introduces a stronger collaborator profile model: each technology relationship now carries a proficiency level, the details page becomes a more editorial destination aligned with `.docs/template/teman_team_details/code.html`, editing is triggered from details, and sharing needs to expose a copyable URL. The flow remains frontend-only and must continue working with mock state.

## Goals / Non-Goals

**Goals:**

- Redesign the collaborator details page to follow the requested template structure while preserving project tokens and shared primitives.
- Represent collaborator technologies as leveled assignments with inclusive values from `0` to `5`.
- Edit collaborator data, including technology levels, from the details page.
- Replace the collaborator form modal with a stepper-based flow for create and edit.
- Add a share modal that exposes and copies the collaborator URL.

**Non-Goals:**

- Changing collaborator listing, filtering, pagination, or deletion behavior.
- Adding backend persistence, deep links for external sharing, or access control.
- Introducing new technology entities beyond the existing nomenclator records.
- Supporting half-step or descriptive proficiency scales beyond the numeric `0` to `5` range.

## Decisions

### Decision: Model collaborator technologies as assignment records instead of plain ID arrays

The collaborator form and state should evolve from `technologyIds: string[]` to a richer assignment shape containing the technology reference plus `level`. This makes validation, rendering, and editing explicit and avoids parallel arrays or derived side tables.

Alternative considered:

- Keep `technologyIds` and store levels in a separate map keyed by technology ID. Rejected because it creates split state and makes form synchronization more fragile.

### Decision: Reuse the details page as the main high-context editing entry point

The details page should expose the edit action directly and open the same stepper dialog used by the rest of the feature. This preserves a single editing flow while meeting the requirement to edit from details.

Alternative considered:

- Build a separate details-only inline editor. Rejected because it duplicates validation and state logic unnecessarily.

### Decision: Use a stepper modal for collaborator create and edit

The collaborator modal should group the flow into sequential steps such as profile information, assignments, and review or summary. This keeps the growing record easier to manage without moving create and edit to full pages.

Alternative considered:

- Keep a single long modal and only restyle it. Rejected because the requirement explicitly calls for a stepper to improve flow management.

### Decision: Treat share as a modal utility on top of the details URL

The share feature should open a lightweight modal that exposes the current collaborator URL and offers a copy action. This is enough for the current frontend-only scope and does not require invite or recipient flows.

Alternative considered:

- Add native share only through browser APIs. Rejected because support is inconsistent and the requirement explicitly asks to show the link in a modal for copying.

### Decision: Mirror the template structurally, not literally

The collaborator details page should borrow the layout pattern from `.docs/template/teman_team_details/code.html` such as breadcrumb, hero, summary cards, and lower detail sections, but it should still use the project's existing components, tokens, and interaction patterns.

Alternative considered:

- Reproduce the template markup verbatim. Rejected because it would conflict with current shared primitives and increase maintenance cost.

## Risks / Trade-offs

- [Risk] The technology model change touches forms, mock data, state, details rendering, and tests. -> Mitigation: centralize the new assignment mapping and validation helpers before updating UI.
- [Risk] The stepper can make editing slower if step boundaries are poorly chosen. -> Mitigation: keep steps minimal and preserve entered values across navigation.
- [Risk] The richer details page may drift from the existing design system if the template is copied too closely. -> Mitigation: treat the template as a structural reference only and keep shared tokens and primitives.
- [Risk] Share flow may fail in some browsers if clipboard APIs are unavailable. -> Mitigation: show the raw URL in the modal so it can still be manually copied.
