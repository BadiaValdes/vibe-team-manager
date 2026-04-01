# Changelog

## 2026-03-19

- Reworked `AGENTS.md` to make the project instructions clearer, more explicit, and easier for an AI coding agent to follow.
- Added `React Hook Form` to the declared tech stack in `AGENTS.md`.

## 2026-03-20

- Added the frontend user CRUD feature plan and implementation-ready architecture documentation for `src/features/user`.
- Implemented the main collaborator management screen with modal create/edit flows, delete confirmation, and combined table filters.
- Added centralized user validation helpers, frontend suspicious-input checks, and Jest test setup for feature coverage.

## 2026-03-23

- Activated the OpenSpec change `user-crud` with proposal, design, delta spec, and executable tasks.
- Implemented the `src/features/user` frontend module with local CRUD state, validation, filtering, create/edit modal flow, and deletion confirmation.
- Added Jest and React Testing Library coverage for validation helpers, filter logic, and primary user management interactions.
- Redesigned the main collaborator management screen with a more editorial dashboard layout, stronger visual hierarchy, grouped filters, and richer roster presentation while preserving the existing CRUD flow.

## 2026-03-24

- Added the project base application shell with a persistent navigation rail, framed header, and responsive content layout for App Router pages.
- Added regression coverage for the shared shell component and documented the structural UI change in the changelog.
- Reworked the global look and feel using the `.docs/template` visual language, including new typography, atmospheric surface tokens, an editorial shell, and a redesigned overview plus roles management experience.

## 2026-03-25

- Added reusable project UI primitives for editorial surfaces, section headers, metric cards, action cards, list rows, avatar stacks, and compact chart blocks.
- Refactored the overview dashboard to consume the new shared components instead of duplicating layout and presentation markup.
- Added regression coverage for the new shared UI primitives.
- Added a generic `DataTable` component backed by TanStack `ColumnDef`, including automatic header and cell rendering plus an empty state contract.
- Added Storybook to the project, wired it to the global application styles, and documented `DataTable` usage with interactive examples.

## 2026-03-26

- Added a reusable `DynamicForm` primitive that builds `react-hook-form` UIs from `FieldConfig[]`, including conditional visibility, dynamic disabled rules, formatting hooks, and Zod-based validation.
- Added Storybook documentation and focused behavior tests for the dynamic form primitive, covering validation, conditional fields, and async combobox loading.
- Added a reusable `DynamicFormDialog` wrapper that renders the dynamic form inside a modal with `Cancel` and `Submit` actions, keeping submit disabled until the full schema is valid.

## 2026-03-27

- Rewrote `openspec/specs/001-roles/spec.md` into a proposal-style OpenSpec specification with explicit requirements and scenarios for navigation, filtering, pagination, modal CRUD flows, validation, sanitization, and guarded deletion.
- Implemented the `roles-crud` OpenSpec change with a new `member-roles` nomenclators route, a dedicated `src/features/roles` frontend module, in-memory CRUD flows, validation and sanitization rules, guarded deletion, and Jest coverage for navigation and role management behavior.
- Removed the member roles table header filters and simplified the roles screen copy and empty-state behavior to match the updated `001-roles` spec.
- Updated the member roles screen to remove assigned-members badges, add a global name filter, and support selectable page sizes of `5`, `15`, `25`, `50`, and `100`.
- Added `.docs/DESIGN.md` as the project design guide to document the visual system, component usage rules, and consistency principles for future UI work.
- Extended `.docs/DESIGN.md` with pagination guidance, including the rule that pagination items must stay in the same row.
- Aligned the member roles pagination layout with `.docs/DESIGN.md` by keeping the summary, page-size selector, and navigation controls in a single visual row.
- Fixed the shared dialog footer layout so footer actions remain inside the dialog content surface, and documented that rule in `.docs/DESIGN.md`.
- Expanded `.docs/DESIGN.md` with the actual light and dark theme color palette used by the app from `src/app/globals.css`.
- Enhanced the global sidebar menu with a stronger glassmorphism treatment, including layered translucency, blur, and glass-style active and hover states.
- Implemented the `technologies-crud` OpenSpec change with a new `/nomenclators/technologies` route, a dedicated `src/features/technologies` frontend module, in-memory CRUD flows, modal create/edit and delete experiences, and Jest coverage for technologies and navigation behavior.
- Added frontend-only launch date validation and `yearsOfExistence` derivation for technologies, including `N/A` fallback behavior when the launch date is missing.
- Extended the shared `DynamicForm` primitive with `date` field support so feature dialogs can collect structured dates without bespoke form infrastructure.
- Simplified the roles and technologies screens by removing the local content header block and keeping only the create action above each table.
- Implemented the `stack-crud` OpenSpec change with a new `/nomenclators/stack` route, a dedicated `src/features/stack` frontend module, in-memory CRUD flows, autocomplete technology assignment, stack details viewing, and Jest coverage for navigation and stack behavior.
- Extended the stack screen with a second in-memory filter for associated technologies, including combined name-plus-technology matching and pagination reset behavior.
- Added a shared `1500 ms` debounce to the list filters used in roles, technologies, and stack screens.
- Implemented the `collaborators-crud` OpenSpec change with a direct sidebar entry, mock-data CRUD flow, combined filters, details view, environment-configurable minimum age validation, and related assignments to roles, technologies, and stacks.
- Extended collaborators with required `phone` and `country` fields, public mock profile photos, and a dedicated details page route instead of the previous inline details flow.
- Extended collaborators with an optional profile description editable from the modal form and visible on the dedicated details page.
- Implemented the `collaborators-level` enhancement with leveled technology assignments, a stepper-based collaborator dialog, template-aligned details redesign, inline details-page editing, and a share-profile modal.
- Refined the collaborator details visual layout with a smaller portrait, tighter corner radii, icon-led contact and summary sections, boxed stack cards with descriptions, and boxed technology cards that now focus on name plus mastery bar.
- Applied the same tighter-radius and icon-led visual treatment to the roles management screen, including the primary filter area, table semantics, and supporting pagination controls.
