# 003-stack Specification

## Purpose

Define the frontend-only CRUD flow for managing technology stacks from the nomenclators area, using mock data and covering navigation, listing, filtering, pagination, detail viewing, modal create/edit and delete flows, validation, sanitization, and many-to-many assignment between stacks and existing technologies.

## Requirements

### Requirement: Stack screen is reachable from nomenclators navigation

The system SHALL expose the stack screen from the sidebar under the nomenclators section. When the user navigates to the stack screen, the `Stack` item MUST remain visually highlighted as the active item and the `Nomencladores` section MUST remain expanded.

#### Scenario: Access stack screen from sidebar menu

- **GIVEN** the user can see the application sidebar
- **WHEN** the user selects `Stack` under `Nomencladores`
- **THEN** the application navigates to `/nomenclators/stack`
- **AND** only `Stack` remains highlighted as the active navigation item
- **AND** the `Nomencladores` section remains expanded

### Requirement: Stacks are listed in a paginated table

The system SHALL provide a stack management screen at `/nomenclators/stack`. The stack screen MUST display a paginated table backed by the in-memory mock dataset with visible columns `name`, `description`, `technologies`, and `actions`.

#### Scenario: List stacks in nomenclators

- **WHEN** the user opens the stack screen
- **THEN** the system loads the mock stacks dataset
- **AND** displays a table with `name`, `description`, `technologies`, and `actions`
- **AND** the table uses in-memory pagination

### Requirement: Stack details can be viewed from the stack screen

The system SHALL allow users to open a stack details view from the stack screen. The details view MUST show the stack `name`, `description`, and the technologies associated with that stack.

#### Scenario: Open stack details

- **WHEN** the user selects the details action for an existing stack
- **THEN** the system opens the stack details view
- **AND** the user can see the stack `name`, `description`, and associated technologies

#### Scenario: Show all associated technologies in stack details

- **GIVEN** a stack has multiple associated technologies
- **WHEN** the user opens the stack details view
- **THEN** the UI lists all technologies associated with that stack

### Requirement: Stack table uses global filters for name and technology

The system SHALL provide a global filter control for `name` and a filter control for associated `technology`. Filtering MUST execute in memory over the mock dataset. The `name` filter MUST compare trimmed values case-insensitively using partial matching. The `technology` filter MUST compare against the names of associated technologies case-insensitively using partial matching. When both filters are applied, the result set MUST satisfy both filters.

#### Scenario: Filter stacks globally by name

- **WHEN** the user types a value in the global `name` filter
- **THEN** the table updates using in-memory filtering
- **AND** only stacks with matching names remain visible

#### Scenario: Filter stacks by associated technology

- **WHEN** the user searches for a technology used by one or more stacks
- **THEN** the table updates using in-memory filtering
- **AND** only stacks associated with matching technologies remain visible

#### Scenario: Combine name and technology filters

- **WHEN** the user applies both a stack `name` filter and a `technology` filter
- **THEN** the table shows only stacks that satisfy both filters

### Requirement: Stack table pagination has deterministic behavior

The system SHALL paginate the stack table using the in-memory mock dataset. The default page size MUST be 15 items. The user MUST be able to change the page size to `5`, `15`, `25`, `50`, or `100` items per page. Create, edit, delete, and filter actions MUST reset the table to the first page.

#### Scenario: Use default page size

- **WHEN** the stack screen loads
- **THEN** the table displays at most 15 rows on the first page by default

#### Scenario: Change page size

- **WHEN** the user selects a different page size option
- **THEN** the table updates to use the selected size
- **AND** the selected size is one of `5`, `15`, `25`, `50`, or `100`

#### Scenario: Reset page after state-changing actions

- **GIVEN** the user is viewing a page other than the first
- **WHEN** the user creates, edits, deletes, or changes the name or technology filters
- **THEN** the table returns to the first page

### Requirement: Stacks can be created and edited through a shared modal form

The system SHALL allow users to create stacks through a modal form. The system SHALL allow users to edit an existing stack through the same modal form used for creation. The form MUST expose `name`, `description`, and `technologies` fields. The edit flow MUST preload the selected stack values.

#### Scenario: Create a stack with valid data

- **WHEN** the user opens the create stack modal
- **AND** submits valid `name`, `description`, and `technologies` values
- **THEN** a new stack is added to the mock dataset
- **AND** the table reflects the new record

#### Scenario: Edit a stack with valid data

- **WHEN** the user opens the edit modal for an existing stack
- **AND** submits valid changes
- **THEN** the stack is updated in the mock dataset
- **AND** the table reflects the updated values

### Requirement: Technology assignment uses autocomplete selection

The system SHALL allow assigning technologies to a stack through an autocomplete-enabled select control in the form. The selectable technologies MUST come from the existing technologies dataset already available in the system.

#### Scenario: Search technologies from the stack form

- **WHEN** the user types in the technologies selector
- **THEN** the UI shows matching technology options using autocomplete behavior

#### Scenario: Select multiple technologies for one stack

- **WHEN** the user selects more than one technology from the autocomplete control
- **THEN** the selected technologies are associated to the stack in the mock dataset

### Requirement: Stack and technology relationships are many-to-many

The system SHALL allow one stack to contain multiple technologies. The system SHALL allow one technology to belong to multiple stacks. Creating, editing, or deleting a stack MUST NOT remove or alter the underlying technology records.

#### Scenario: Reuse one technology across stacks

- **GIVEN** one technology already belongs to an existing stack
- **WHEN** the user creates or edits another stack using the same technology
- **THEN** the system allows the association
- **AND** the technology remains available in both stacks

### Requirement: Stacks can be deleted through a confirmation modal

The system SHALL allow physical deletion from the frontend mock dataset through a confirmation modal.

#### Scenario: Delete a stack

- **GIVEN** the user selects delete for an existing stack
- **WHEN** the confirmation modal opens
- **AND** the user confirms deletion
- **THEN** the stack is permanently removed from the mock dataset

### Requirement: Stack values are validated before submission

The system SHALL validate stack form values before submission. `name` and `description` are required. `name` MUST be alphanumeric and MUST have a maximum length of 50 characters. `description` MUST have a maximum length of 255 characters. `technologies` MUST contain at least 2 associated technologies. Inputs MUST be trimmed before validation, and empty values after trimming MUST be rejected.

#### Scenario: Reject empty required values

- **WHEN** the user submits a stack form with empty or whitespace-only `name` or `description`
- **THEN** the form blocks submission
- **AND** displays clear validation errors for the invalid fields

#### Scenario: Reject invalid stack name

- **WHEN** the user submits a stack form with a `name` longer than 50 characters or containing characters outside the allowed alphanumeric format
- **THEN** the form blocks submission
- **AND** shows a validation error for the invalid name

#### Scenario: Reject oversized description

- **WHEN** the user submits a `description` longer than 255 characters
- **THEN** the form blocks submission
- **AND** shows a validation error for the exceeded limit

#### Scenario: Reject insufficient associated technologies

- **WHEN** the user submits a stack form with fewer than 2 selected technologies
- **THEN** the form blocks submission
- **AND** shows a validation error explaining that at least 2 technologies are required

#### Scenario: Disable submit when form is invalid

- **WHEN** the stack form contains validation problems
- **THEN** the create or edit submit button remains disabled

### Requirement: Control fields are system-managed

The system SHALL manage `createdAt` and `updatedAt` as control fields in the mock dataset. These fields MUST NOT be shown in the table and MUST NOT be exposed in create or edit forms.

#### Scenario: Hide control fields from the user

- **WHEN** the user views the stack screen or opens the stack form
- **THEN** `createdAt` and `updatedAt` are not displayed as visible table columns or editable form fields

### Requirement: User-controlled input is sanitized in the frontend

The system SHALL sanitize user-controlled stack values before rendering or storing them in frontend state. This sanitization MUST be treated as frontend input cleaning and safe rendering, not as backend or SQL-injection protection.

#### Scenario: Sanitize potentially unsafe input

- **WHEN** the user enters content containing HTML tags or script-like content
- **THEN** the value is sanitized before storage in frontend state
- **AND** rendered safely without executing as code

### Requirement: Stack seed data uses common technology stack examples

The initial mock dataset SHALL include at least common stack examples used in web development, such as `MERN`, `MEAN`, `LAMP`, `JAMstack`, and `FullStack Web`.

#### Scenario: Load stack mock data

- **WHEN** the stack screen loads the mock dataset
- **THEN** the dataset includes seeded stack examples with associated technologies

### Requirement: Stacks are global nomenclator records

The system SHALL treat stacks as global nomenclator entries in this version. A stack represents a reusable grouping of existing technologies used to describe solution architectures or product delivery setups.

#### Scenario: Manage stacks as global records

- **WHEN** the user creates or edits a stack
- **THEN** the resulting record is managed as a global nomenclator entry

### Requirement: Screen defines loading, empty, and no-results states

The system SHALL define a loading state for the mock-data flow, an empty state when there are no stacks, and a no-results state when the active name and technology filters return no matches.

#### Scenario: Display loading state

- **WHEN** the stacks dataset is being prepared for display
- **THEN** the UI shows a loading state

#### Scenario: Display empty state

- **WHEN** the stacks dataset contains no records
- **THEN** the UI shows an empty state for stacks

#### Scenario: Display no-results state

- **WHEN** the user applies a name filter that returns no matching stacks
- **THEN** the UI shows a no-results state

### Requirement: UI provides success and error feedback

The system SHALL provide clear user feedback for CRUD operations. The UI MUST display success feedback for create, edit, and delete actions, and MUST display validation feedback for invalid form submissions.

#### Scenario: Show success feedback after create

- **WHEN** the user successfully creates a stack
- **THEN** the UI displays success feedback

#### Scenario: Show success feedback after edit

- **WHEN** the user successfully edits a stack
- **THEN** the UI displays success feedback

#### Scenario: Show success feedback after delete

- **WHEN** the user successfully deletes a stack
- **THEN** the UI displays success feedback

#### Scenario: Show validation feedback for invalid form data

- **WHEN** the user submits invalid stack form data
- **THEN** the UI displays clear validation feedback
