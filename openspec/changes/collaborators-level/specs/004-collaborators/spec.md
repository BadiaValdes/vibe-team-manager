## MODIFIED Requirements

### Requirement: Collaborator details can be viewed from the list

The system SHALL allow users to open a collaborator details page from the collaborators screen. The details page MUST show all collaborator data, including `name`, `description`, `age`, `email`, `phone`, `country`, `photo`, `createdAt`, `yearsOfExperience`, leveled `technologies`, `stacks`, and `roles`. The details page MUST follow the structural layout direction of `.docs/template/teman_team_details/code.html`, including a hero-style identity area and clearly separated information sections.

#### Scenario: Open collaborator details

- **WHEN** the user selects the details action for an existing collaborator
- **THEN** the system navigates to the collaborator details page
- **AND** the user can see all collaborator data

#### Scenario: Render collaborator details with template-aligned structure

- **WHEN** the collaborator details page is displayed
- **THEN** the page follows the structural layout direction of `.docs/template/teman_team_details/code.html`
- **AND** collaborator information is presented through a hero-style header plus structured detail sections below

### Requirement: Collaborators can be created and edited through modal forms

The system SHALL allow users to create collaborators through a modal form. The system SHALL allow users to edit existing collaborators through the same modal flow. The form MUST expose `name`, `description`, `age`, `email`, `phone`, `country`, `createdAt`, `yearsOfExperience`, leveled `technologies`, `stacks`, and `roles`. The form MUST be presented as a stepper-based dialog that preserves entered values while the user moves between steps. The edit flow MUST preload the selected collaborator values, including technology levels.

#### Scenario: Create a collaborator with valid data

- **WHEN** the user opens the create collaborator modal
- **AND** submits valid values for all required fields across the stepper flow
- **THEN** a new collaborator is added to the mock dataset
- **AND** the table reflects the new record

#### Scenario: Edit a collaborator with valid data

- **WHEN** the user opens the edit modal for an existing collaborator
- **AND** submits valid changes
- **THEN** the collaborator is updated in the mock dataset
- **AND** the table reflects the updated values

#### Scenario: Navigate the collaborator stepper

- **WHEN** the user moves between steps in the collaborator dialog
- **THEN** previously entered valid values are preserved
- **AND** the user cannot finish the save action while the overall form is invalid

### Requirement: Related assignments use autocomplete selection

The system SHALL allow assigning `technologies`, `stacks`, and `roles` to a collaborator through autocomplete-enabled controls in the form. Technologies MUST be represented as collaborator-specific assignments that include both the selected technology and a numeric `level` from `0` to `5`. The selectable options MUST come from the existing technologies, stacks, and roles datasets already available in the system.

#### Scenario: Search related records from the collaborator form

- **WHEN** the user types in a technologies, stacks, or roles selector
- **THEN** the UI shows matching options using autocomplete behavior

#### Scenario: Select multiple related records

- **WHEN** the user selects more than one technology, stack, or role
- **THEN** the selected records are associated to the collaborator in the mock dataset

#### Scenario: Assign a level to each selected technology

- **WHEN** the user selects one or more technologies
- **THEN** the UI requires a level for each selected technology
- **AND** the collaborator stores the technology assignments together with their levels

### Requirement: Collaborator relationships are many-to-many

The system SHALL allow one collaborator to contain multiple technologies, stacks, and roles. The system SHALL allow the same technology, stack, or role to belong to multiple collaborators. Creating or editing a collaborator MUST NOT remove or alter the underlying technologies, stacks, or roles records. Collaborator-specific technology levels MUST belong to the collaborator assignment only and MUST NOT mutate the shared technology nomenclator record.

#### Scenario: Reuse the same related records across collaborators

- **GIVEN** a technology, stack, or role already belongs to an existing collaborator
- **WHEN** the user creates or edits another collaborator using the same related records
- **THEN** the system allows the association
- **AND** the related records remain available in all collaborators that use them

#### Scenario: Keep technology level local to the collaborator assignment

- **WHEN** two collaborators use the same technology with different levels
- **THEN** each collaborator keeps its own technology level
- **AND** the shared technology record remains unchanged

### Requirement: Collaborator values are validated before submission

The system SHALL validate collaborator form values before submission. `name`, `email`, `phone`, `country`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles` are required. `description` MAY be empty, but when provided it MUST be sanitized before storage and rendering. `name` MUST have a maximum length of 100 characters. `email` MUST follow a standard email format. `createdAt` MUST NOT be greater than the current date. `yearsOfExperience` MUST be greater than or equal to `0`. `age` MUST be greater than or equal to the configured minimum age. `technologies`, `stacks`, and `roles` MUST each contain at least one associated record. Each selected technology MUST include a numeric integer `level` greater than or equal to `0` and less than or equal to `5`. Inputs MUST be trimmed before validation, and empty values after trimming MUST be rejected.

The collaborator minimum age MUST be configurable through a frontend environment variable so it can be changed without rewriting the validation rules. The initial expected value for this variable is `18`.

#### Scenario: Reject empty required values

- **WHEN** the user submits a collaborator form with empty or whitespace-only required fields
- **THEN** the form blocks submission
- **AND** displays clear validation errors for the invalid fields

#### Scenario: Reject invalid collaborator name

- **WHEN** the user submits a collaborator form with a `name` longer than 100 characters
- **THEN** the form blocks submission
- **AND** shows a validation error for the invalid name

#### Scenario: Reject invalid email

- **WHEN** the user submits a collaborator form with an invalid `email`
- **THEN** the form blocks submission
- **AND** shows a validation error for the invalid email

#### Scenario: Reject future created dates

- **WHEN** the user submits a collaborator form with a `createdAt` value greater than the current date
- **THEN** the form blocks submission
- **AND** shows a validation error for the invalid date

#### Scenario: Reject invalid age or experience values

- **WHEN** the user submits a collaborator form with an `age` below the configured minimum age or `yearsOfExperience` below `0`
- **THEN** the form blocks submission
- **AND** shows validation errors for the invalid values

#### Scenario: Reject missing related assignments

- **WHEN** the user submits a collaborator form without at least one selected technology, stack, or role
- **THEN** the form blocks submission
- **AND** shows validation errors explaining the missing assignments

#### Scenario: Reject invalid technology level

- **WHEN** the user submits a collaborator form with a selected technology level lower than `0` or greater than `5`
- **THEN** the form blocks submission
- **AND** shows a validation error for the invalid level

#### Scenario: Disable submit when form is invalid

- **WHEN** the collaborator form contains validation problems
- **THEN** the create or edit submit button remains disabled

### Requirement: UI provides success and validation feedback

The system SHALL provide clear user feedback for collaborator actions. The UI MUST display success feedback for create and edit actions, MUST display validation feedback for invalid form submissions, and MUST provide success feedback when the collaborator share link is copied.

#### Scenario: Show success feedback after create

- **WHEN** the user successfully creates a collaborator
- **THEN** the UI displays success feedback

#### Scenario: Show success feedback after edit

- **WHEN** the user successfully edits a collaborator
- **THEN** the UI displays success feedback

#### Scenario: Show validation feedback for invalid form data

- **WHEN** the user submits invalid collaborator form data
- **THEN** the UI displays clear validation feedback

#### Scenario: Show success feedback after copying share link

- **WHEN** the user copies the collaborator details link from the share modal
- **THEN** the UI displays success feedback

## ADDED Requirements

### Requirement: Collaborator can be edited from the details page

The system SHALL allow editing the collaborator directly from the collaborator details page. The details page MUST expose an edit action that opens the collaborator stepper dialog preloaded with the current collaborator values, including technology levels.

#### Scenario: Open edit flow from collaborator details

- **GIVEN** an existing collaborator details page
- **WHEN** the user selects the edit action
- **THEN** the collaborator stepper dialog opens
- **AND** the dialog is prefilled with the current collaborator values

#### Scenario: Reflect details-page edits after save

- **WHEN** the user saves valid collaborator changes from the details-page edit flow
- **THEN** the collaborator record is updated in the mock dataset
- **AND** the details page reflects the updated collaborator information

### Requirement: Collaborator profile can be shared

The system SHALL allow users to share a collaborator profile from the collaborator details page. The share action MUST open a modal that displays the collaborator details URL and provides a copy action.

#### Scenario: Open share collaborator modal

- **GIVEN** an existing collaborator details page
- **WHEN** the user selects the share action
- **THEN** the system opens a share modal
- **AND** the modal displays the collaborator profile link

#### Scenario: Copy collaborator profile link

- **WHEN** the user selects the copy action in the share modal
- **THEN** the collaborator profile link is copied
- **AND** the UI provides success feedback
