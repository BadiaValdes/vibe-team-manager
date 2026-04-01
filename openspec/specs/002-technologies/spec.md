# 002-technologies Specification

## Purpose

Define the frontend-only CRUD flow for managing technologies from the nomenclators area, including navigation, listing, filtering, pagination, modal create/edit and delete flows, validation, sanitization, and derived years-of-existence behavior backed by mock data.

## Requirements

### Requirement: Technologies screen is reachable from nomenclators navigation

The system SHALL expose the technologies screen from the sidebar under the nomenclators section. When the user navigates to the technologies screen, the `Technologies` item MUST remain visually highlighted as the active item and the `Nomencladores` section MUST remain expanded.

#### Scenario: Access technologies screen from sidebar menu

- **GIVEN** the user can see the application sidebar
- **WHEN** the user selects `Technologies` under `Nomencladores`
- **THEN** the application navigates to `/nomenclators/technologies`
- **AND** only `Technologies` remains highlighted as the active navigation item
- **AND** the `Nomencladores` section remains expanded

### Requirement: Technologies are listed in a paginated table

The system SHALL provide a technologies management screen at `/nomenclators/technologies`. The technologies screen MUST display a paginated table backed by the in-memory mock dataset with visible columns `name`, `description`, `launch date`, `years of existence`, and `actions`.

#### Scenario: List technologies in nomenclators

- **WHEN** the user opens the technologies screen
- **THEN** the system loads the mock technologies dataset
- **AND** displays a table with `name`, `description`, `launch date`, `years of existence`, and `actions`
- **AND** the table uses in-memory pagination

### Requirement: Technologies table uses a global name filter

The system SHALL provide a global filter control for `name`. Filtering MUST execute in memory over the mock dataset and MUST compare trimmed values case-insensitively using partial matching.

#### Scenario: Filter technologies globally by name

- **WHEN** the user types a value in the global `name` filter
- **THEN** the table updates using in-memory filtering
- **AND** only technologies with matching names remain visible

### Requirement: Technologies table pagination has deterministic behavior

The system SHALL paginate the technologies table using the in-memory mock dataset. The default page size MUST be 15 items. The user MUST be able to change the page size to `5`, `15`, `25`, `50`, or `100` items per page. Create, edit, delete, and global filter actions MUST reset the table to the first page.

#### Scenario: Use default page size

- **WHEN** the technologies screen loads
- **THEN** the table displays at most 15 rows on the first page by default

#### Scenario: Change page size

- **WHEN** the user selects a different page size option
- **THEN** the table updates to use the selected size
- **AND** the selected size is one of `5`, `15`, `25`, `50`, or `100`

#### Scenario: Reset page after state-changing actions

- **GIVEN** the user is viewing a page other than the first
- **WHEN** the user creates, edits, deletes, or globally filters technologies
- **THEN** the table returns to the first page

### Requirement: Technologies can be created and edited through a shared modal form

The system SHALL allow users to create technologies through a modal form. The system SHALL allow users to edit an existing technology through the same modal form used for creation. The form MUST expose `name`, `description`, and optional `launchDate` fields. The edit flow MUST preload the selected technology values.

#### Scenario: Create a technology with valid data

- **WHEN** the user opens the create technology modal
- **AND** submits valid `name`, `description`, and optional `launchDate` values
- **THEN** a new technology is added to the mock dataset
- **AND** the table reflects the new record

#### Scenario: Edit a technology with valid data

- **WHEN** the user opens the edit modal for an existing technology
- **AND** submits valid changes
- **THEN** the technology is updated in the mock dataset
- **AND** the table reflects the updated values

### Requirement: Technologies can be deleted through a confirmation modal

The system SHALL allow physical deletion from the frontend mock dataset through a confirmation modal. Deletion MUST NOT require validating whether the technology is in use in this version.

#### Scenario: Delete a technology

- **GIVEN** the user selects delete for an existing technology
- **WHEN** the confirmation modal opens
- **AND** the user confirms deletion
- **THEN** the technology is permanently removed from the mock dataset

### Requirement: Technology values are validated before submission

The system SHALL validate technology form values before submission. `name` and `description` are required. `name` MUST be unique in the mock dataset. `description` MUST have a maximum length of 255 characters. `launchDate` is optional, but when provided it MUST NOT be greater than the current date. Inputs MUST be trimmed before validation, and empty values after trimming MUST be rejected.

#### Scenario: Reject empty required values

- **WHEN** the user submits a technology form with empty or whitespace-only `name` or `description`
- **THEN** the form blocks submission
- **AND** displays clear validation errors for the invalid fields

#### Scenario: Reject duplicate technology name

- **WHEN** the user submits a `name` that already exists after trimming
- **THEN** the form blocks submission
- **AND** shows a validation error explaining that the technology name must be unique

#### Scenario: Reject oversized description

- **WHEN** the user submits a `description` longer than 255 characters
- **THEN** the form blocks submission
- **AND** shows a validation error for the exceeded limit

#### Scenario: Reject future launch date

- **WHEN** the user submits a `launchDate` greater than the current date
- **THEN** the form blocks submission
- **AND** shows a validation error explaining that the date cannot be in the future

### Requirement: User-controlled input is sanitized in the frontend

The system SHALL sanitize user-controlled technology values before rendering or storing them in frontend state. This sanitization MUST be treated as frontend input cleaning and safe rendering, not as backend or SQL-injection protection.

#### Scenario: Sanitize potentially unsafe input

- **WHEN** the user enters content containing HTML tags or script-like content
- **THEN** the value is sanitized before storage in frontend state
- **AND** rendered safely without executing as code

### Requirement: Years of existence are derived in the frontend from launch date

The system SHALL treat `yearsOfExistence` as a derived frontend value calculated from `launchDate` in this version. The form MUST NOT expose `yearsOfExistence` as an editable field. When `launchDate` is empty, the table MUST display `N/A` for `yearsOfExistence`.

#### Scenario: Calculate years of existence from launch date

- **WHEN** a technology has a valid `launchDate`
- **THEN** the frontend calculates `yearsOfExistence` from that date
- **AND** the table displays the calculated value

#### Scenario: Show N/A when launch date is missing

- **WHEN** a technology has no `launchDate`
- **THEN** the `years of existence` column displays `N/A`

### Requirement: Technologies are global nomenclator records

The system SHALL treat technologies as global nomenclator entries in this version. A technology represents a programming language, framework, or tool used during the software development lifecycle.

#### Scenario: Manage technologies as global records

- **WHEN** the user creates or edits a technology
- **THEN** the resulting record is managed as a global nomenclator entry

### Requirement: Screen defines loading, empty, and no-results states

The system SHALL define a loading state for the mock-data flow, an empty state when there are no technologies, and a no-results state when the global name filter returns no matches.

#### Scenario: Display loading state

- **WHEN** the technologies dataset is being prepared for display
- **THEN** the UI shows a loading state

#### Scenario: Display empty state

- **WHEN** the technologies dataset contains no records
- **THEN** the UI shows an empty state for technologies

#### Scenario: Display no-results state

- **WHEN** the user applies a name filter that returns no matching technologies
- **THEN** the UI shows a no-results state

### Requirement: UI provides success and error feedback

The system SHALL provide clear user feedback for CRUD operations. The UI MUST display success feedback for create, edit, and delete actions, and MUST display validation feedback for invalid form submissions.

#### Scenario: Show success feedback after create

- **WHEN** the user successfully creates a technology
- **THEN** the UI displays success feedback

#### Scenario: Show success feedback after edit

- **WHEN** the user successfully edits a technology
- **THEN** the UI displays success feedback

#### Scenario: Show success feedback after delete

- **WHEN** the user successfully deletes a technology
- **THEN** the UI displays success feedback

#### Scenario: Show validation feedback for invalid form data

- **WHEN** the user submits invalid technology form data
- **THEN** the UI displays clear validation feedback
