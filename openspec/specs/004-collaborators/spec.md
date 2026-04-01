# 004-Collaborators Specification

## Purpose

Define the frontend-only CRUD flow for managing collaborators in the workspace, using mock data and covering direct sidebar navigation, listing, combined filtering, pagination, modal create/edit and delete flows, a dedicated details page, collaborator descriptions, validation, sanitization, public mock photos, and many-to-many assignment of technologies, stacks, and roles.

## Requirements

### Requirement: Collaborators screen is reachable from direct sidebar navigation

The system SHALL expose the collaborators screen as a direct sidebar entry named `Collaborators`, without nesting under another section. When the user navigates to the collaborators screen, the `Collaborators` item MUST remain visually highlighted as the active item.

#### Scenario: Access collaborators screen from sidebar menu

- **GIVEN** the user can see the application sidebar
- **WHEN** the user selects `Collaborators`
- **THEN** the application navigates to the collaborators route
- **AND** only `Collaborators` remains highlighted as the active navigation item

### Requirement: Collaborators are listed in a paginated table

The system SHALL provide a collaborators management screen. The screen MUST display a paginated table backed by the in-memory mock dataset with visible columns `name`, `email`, `yearsOfExperience`, `roles`, `createdAt`, and `actions`.

#### Scenario: List collaborators

- **WHEN** the user opens the collaborators screen
- **THEN** the system loads the mock collaborators dataset
- **AND** displays a table with `name`, `email`, `yearsOfExperience`, `roles`, `createdAt`, and `actions`
- **AND** the table uses in-memory pagination

### Requirement: Collaborator details can be viewed from the list

The system SHALL allow users to open a collaborator details page from the collaborators screen. The details page MUST show all collaborator data, including `name`, `description`, `age`, `email`, `phone`, `country`, `photo`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles`.

#### Scenario: Open collaborator details

- **WHEN** the user selects the details action for an existing collaborator
- **THEN** the system navigates to the collaborator details page
- **AND** the user can see all collaborator data

### Requirement: Collaborators table uses combined filters

The system SHALL provide three filters for the collaborators list. The first filter MUST search both `name` and `email` in the same input. The second filter MUST search associated `stack` and `technology` names in the same input. The third filter MUST search associated `role` names. Filtering MUST execute in memory over the mock dataset, compare trimmed values case-insensitively using partial matching, and apply all active filters using AND semantics.

#### Scenario: Filter collaborators by name or email

- **WHEN** the user types a value in the `name or email` filter
- **THEN** the table updates using in-memory filtering
- **AND** only collaborators with matching names or emails remain visible

#### Scenario: Filter collaborators by stack or technology

- **WHEN** the user types a value in the `stack or technology` filter
- **THEN** the table updates using in-memory filtering
- **AND** only collaborators associated with matching stacks or technologies remain visible

#### Scenario: Filter collaborators by role

- **WHEN** the user types a value in the `role` filter
- **THEN** the table updates using in-memory filtering
- **AND** only collaborators associated with matching roles remain visible

#### Scenario: Combine collaborators filters

- **WHEN** the user applies two or more filters at the same time
- **THEN** the table shows only collaborators that satisfy all active filters

### Requirement: Collaborators table pagination has deterministic behavior

The system SHALL paginate the collaborators table using the in-memory mock dataset. The default page size MUST be 15 items. The user MUST be able to change the page size to `5`, `15`, `25`, `50`, or `100` items per page. Create, edit, delete, and filter actions MUST reset the table to the first page.

#### Scenario: Use default page size

- **WHEN** the collaborators screen loads
- **THEN** the table displays at most 15 rows on the first page by default

#### Scenario: Change page size

- **WHEN** the user selects a different page size option
- **THEN** the table updates to use the selected size
- **AND** the selected size is one of `5`, `15`, `25`, `50`, or `100`

#### Scenario: Reset page after state-changing actions

- **GIVEN** the user is viewing a page other than the first
- **WHEN** the user creates, edits, deletes, or changes any active filter
- **THEN** the table returns to the first page

### Requirement: Collaborators can be created and edited through modal forms

The system SHALL allow users to create collaborators through a modal form. The system SHALL allow users to edit existing collaborators through the same modal flow. The form MUST expose `name`, `description`, `age`, `email`, `phone`, `country`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles`. The edit flow MUST preload the selected collaborator values.

#### Scenario: Create a collaborator with valid data

- **WHEN** the user opens the create collaborator modal
- **AND** submits valid values for all required fields
- **THEN** a new collaborator is added to the mock dataset
- **AND** the table reflects the new record

#### Scenario: Edit a collaborator with valid data

- **WHEN** the user opens the edit modal for an existing collaborator
- **AND** submits valid changes
- **THEN** the collaborator is updated in the mock dataset
- **AND** the table reflects the updated values

### Requirement: Related assignments use autocomplete selection

The system SHALL allow assigning `technologies`, `stacks`, and `roles` to a collaborator through autocomplete-enabled select controls in the form. The selectable options MUST come from the existing technologies, stacks, and roles datasets already available in the system.

#### Scenario: Search related records from the collaborator form

- **WHEN** the user types in a technologies, stacks, or roles selector
- **THEN** the UI shows matching options using autocomplete behavior

#### Scenario: Select multiple related records

- **WHEN** the user selects more than one technology, stack, or role
- **THEN** the selected records are associated to the collaborator in the mock dataset

### Requirement: Collaborator relationships are many-to-many

The system SHALL allow one collaborator to contain multiple technologies, stacks, and roles. The system SHALL allow the same technology, stack, or role to belong to multiple collaborators. Creating, editing, or deleting a collaborator MUST NOT remove or alter the underlying technologies, stacks, or roles records.

#### Scenario: Reuse the same related records across collaborators

- **GIVEN** a technology, stack, or role already belongs to an existing collaborator
- **WHEN** the user creates or edits another collaborator using the same related records
- **THEN** the system allows the association
- **AND** the related records remain available in all collaborators that use them

### Requirement: Collaborators can be deleted through a confirmation modal

The system SHALL allow physical deletion from the frontend mock dataset through a confirmation modal.

#### Scenario: Delete a collaborator

- **GIVEN** the user selects delete for an existing collaborator
- **WHEN** the confirmation modal opens
- **AND** the user confirms deletion
- **THEN** the collaborator is permanently removed from the mock dataset
- **AND** the table reflects the deletion

### Requirement: Collaborator values are validated before submission

The system SHALL validate collaborator form values before submission. `name`, `email`, `phone`, `country`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles` are required. `description` MAY be empty, but when provided it MUST be sanitized before storage and rendering. `name` MUST have a maximum length of 100 characters. `email` MUST follow a standard email format. `createdAt` MUST NOT be greater than the current date. `yearsOfExperience` MUST be greater than or equal to `0`. `age` MUST be greater than or equal to the configured minimum age. `technologies`, `stacks`, and `roles` MUST each contain at least one associated record. Inputs MUST be trimmed before validation, and empty values after trimming MUST be rejected.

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

#### Scenario: Disable submit when form is invalid

- **WHEN** the collaborator form contains validation problems
- **THEN** the create or edit submit button remains disabled

### Requirement: User-controlled input is sanitized in the frontend

The system SHALL sanitize user-controlled collaborator values before rendering or storing them in frontend state. This sanitization MUST be treated as frontend input cleaning and safe rendering, not as backend or SQL-injection protection.

#### Scenario: Sanitize potentially unsafe input

- **WHEN** the user enters content containing HTML tags or script-like content
- **THEN** the value is sanitized before storage in frontend state
- **AND** rendered safely without executing as code

### Requirement: Collaborator seed data uses plausible workspace examples

The initial mock dataset SHALL include plausible collaborator records with varied descriptions, ages, experience values, technologies, stacks, roles, phone numbers, countries, and public photo URLs.

#### Scenario: Load collaborator mock data

- **WHEN** the collaborators screen loads the mock dataset
- **THEN** the dataset includes seeded collaborators with associated technologies, stacks, and roles

### Requirement: Collaborators are global workspace records

The system SHALL treat collaborators as global workspace records in this version. A collaborator represents a reusable people catalog entry and is not yet scoped to a specific team.

#### Scenario: Manage collaborators as global records

- **WHEN** the user creates or edits a collaborator
- **THEN** the resulting record is managed as a global workspace entry

### Requirement: Screen defines loading, empty, and no-results states

The system SHALL define a loading state for the mock-data flow, an empty state when there are no collaborators, and a no-results state when the active filters return no matches. The no-results message in the table MUST say `No existen datos a mostrar.`

#### Scenario: Display loading state

- **WHEN** the collaborators dataset is being prepared for display
- **THEN** the UI shows a loading state

#### Scenario: Display empty state

- **WHEN** the collaborators dataset contains no records
- **THEN** the UI shows an empty state for collaborators

#### Scenario: Display no-results state

- **WHEN** the user applies filters that return no matching collaborators
- **THEN** the UI shows the message `No existen datos a mostrar.`

### Requirement: UI provides success and validation feedback

The system SHALL provide clear user feedback for CRUD operations. The UI MUST display success feedback for create, edit, and delete actions, and MUST display validation feedback for invalid form submissions.

#### Scenario: Show success feedback after create

- **WHEN** the user successfully creates a collaborator
- **THEN** the UI displays success feedback

#### Scenario: Show success feedback after edit

- **WHEN** the user successfully edits a collaborator
- **THEN** the UI displays success feedback

#### Scenario: Show success feedback after delete

- **WHEN** the user successfully deletes a collaborator
- **THEN** the UI displays success feedback

#### Scenario: Show validation feedback for invalid form data

- **WHEN** the user submits invalid collaborator form data
- **THEN** the UI displays clear validation feedback

### Requirement: Collaborators acceptance criteria are covered by the feature behavior

The system SHALL satisfy the acceptance criteria for collaborators through the implemented frontend flow and automated verification.

#### Scenario: Reflect CRUD changes in the table

- **WHEN** the user creates, edits, or deletes a collaborator
- **THEN** the resulting changes are reflected in the table

#### Scenario: Support details viewing for all data

- **WHEN** the user selects the collaborator details action
- **THEN** the UI shows all collaborator data in the details view

#### Scenario: Support unit-testable behavior

- **WHEN** the collaborator feature is implemented
- **THEN** the feature behavior is covered by unit tests aligned with the CRUD and filtering flows
