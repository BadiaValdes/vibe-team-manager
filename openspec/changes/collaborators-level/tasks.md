## 1. Data model and validation

- [x] 1.1 Replace plain collaborator technology ID arrays with collaborator-specific technology assignments that include `level`.
- [x] 1.2 Update collaborator schema validation, defaults, mock data, and mapping utilities so every selected technology requires an integer level from `0` to `5`.

## 2. Collaborator form flow

- [x] 2.1 Refactor the collaborator create/edit modal into a stepper-based dialog that preserves values across steps.
- [x] 2.2 Extend the technology assignment UI so users can select technologies and set a valid level for each one.

## 3. Details page enhancements

- [x] 3.1 Redesign the collaborator details page to follow the structural direction of `.docs/template/teman_team_details/code.html` using project tokens and shared primitives.
- [x] 3.2 Add edit and share actions to the collaborator details page, including a share modal with copyable link behavior.
- [x] 3.3 Ensure details-page editing reuses the collaborator stepper dialog and refreshes the rendered collaborator data after save.

## 4. Verification

- [x] 4.1 Add or update Jest and React Testing Library coverage for technology levels, stepper validation, details-page editing, and share behavior.
- [x] 4.2 Validate the OpenSpec change artifacts after documenting the collaborator enhancement requirements.
