# 001-roles Specification

## Purpose

Define the frontend-only CRUD flow for managing global member roles from the nomenclators area, using mock data and covering navigation, listing, filtering, pagination, validation, sanitization, modal create/edit flows, and guarded deletion behavior.

## Requirements

### Requirement: Roles screen is reachable from nomenclators navigation

The system SHALL expose the member roles screen from the sidebar under the nomenclators section. When the user navigates to the roles screen, the `Member Roles` item MUST remain visually highlighted as the active item and the `Nomenclators` section MUST remain expanded.

#### Scenario: Access roles screen from sidebar menu

- **GIVEN** the user can see the application sidebar
- **WHEN** the user selects `Member Roles` under `Nomenclators`
- **THEN** the application navigates to the roles screen
- **AND** only `Member Roles` remains highlighted as the active navigation item
- **AND** the `Nomenclators` section remains expanded

### Requirement: Roles are listed in a paginated table

The system SHALL provide a roles management screen inside nomenclators. The roles screen MUST display a paginated table backed by the in-memory mock dataset with visible columns `name`, `description`, and `actions`.

#### Scenario: List roles in nomenclators

- **WHEN** the user opens the roles screen
- **THEN** the system loads the mock roles dataset
- **AND** displays a table with `name`, `description`, and `actions`
- **AND** the table uses in-memory pagination

### Requirement: Roles table does not show assigned-members badges

The system SHALL NOT display a badge or inline counter for how many members are assigned to a role in the table rows in this version.

#### Scenario: Render role row without assigned-members badge

- **WHEN** the user views a role row in the table
- **THEN** the row does not show a badge with assigned members count for that role

### Requirement: Roles table uses a global name filter instead of header filters

The system SHALL NOT render filter inputs in the table header for the roles screen in this version. The screen SHALL provide a global filter control for `name`, and filtering MUST execute in memory over the mock dataset.

#### Scenario: Render roles table without header filters

- **WHEN** the user opens the roles screen
- **THEN** the table header does not display filter inputs for `name` or `description`

#### Scenario: Filter roles globally by name

- **WHEN** the user types a value in the global `name` filter
- **THEN** the table updates using in-memory filtering
- **AND** only roles with matching names remain visible

### Requirement: Roles table pagination has deterministic behavior

The system SHALL paginate the roles table using the in-memory mock dataset. The default page size MUST be 15 items. The user MUST be able to change the page size to `5`, `15`, `25`, `50`, or `100` items per page. Create, edit, delete, and global filter actions MUST reset the table to the first page.

#### Scenario: Use default page size

- **WHEN** the roles screen loads
- **THEN** the table displays at most 15 rows on the first page by default

#### Scenario: Change page size

- **WHEN** the user selects a different page size option
- **THEN** the table updates to use the selected size
- **AND** the selected size is one of `5`, `15`, `25`, `50`, or `100`

#### Scenario: Reset page after state-changing actions

- **GIVEN** the user is viewing a page other than the first
- **WHEN** the user creates, edits, deletes, or globally filters roles
- **THEN** the table returns to the first page

### Requirement: Roles can be created through a modal form

The system SHALL allow users to create roles through a modal form. The form MUST expose `name` and `description` fields and persist the new record in the mock dataset.

#### Scenario: Create a role with valid data

- **WHEN** the user opens the create role modal
- **AND** submits valid `name` and `description` values
- **THEN** a new role is added to the mock dataset
- **AND** the table reflects the new record

### Requirement: Roles can be edited through the shared modal form

The system SHALL allow users to edit an existing role through the same modal form used for creation. The form MUST preload the selected role values and persist changes in the mock dataset.

#### Scenario: Edit a role with valid data

- **WHEN** the user opens the edit modal for an existing role
- **AND** submits valid changes
- **THEN** the role is updated in the mock dataset
- **AND** the table reflects the updated values

### Requirement: Roles can be deleted only when not in use

The system SHALL allow physical deletion from the frontend mock dataset only for roles that are not assigned to team members. The delete flow MUST require confirmation through a modal. If a role is in use, the delete action MUST be disabled and the user MUST be prevented from starting the delete flow.

#### Scenario: Delete an unused role

- **GIVEN** the user selects a role that is not assigned to team members
- **WHEN** the user confirms deletion in the modal
- **THEN** the role is permanently removed from the mock dataset

#### Scenario: Ask for delete confirmation

- **GIVEN** the user selects delete for a removable role
- **WHEN** the delete flow starts
- **THEN** the UI opens a confirmation modal asking whether the user wants to proceed

#### Scenario: Prevent deleting a used role

- **GIVEN** the user sees a role assigned to team members
- **THEN** the delete action is disabled
- **AND** the user cannot trigger the delete flow for that role

### Requirement: Role values are validated before submission

The system SHALL validate role form values before submission. `name` and `description` are required. `name` MUST be unique in the mock dataset. `name` MUST have a maximum length of 100 characters. `description` MUST have a maximum length of 255 characters. Inputs MUST be trimmed before validation, and empty values after trimming MUST be rejected.

#### Scenario: Reject empty required values

- **WHEN** the user submits a role form with empty or whitespace-only `name` or `description`
- **THEN** the form blocks submission
- **AND** displays clear validation errors for the invalid fields

#### Scenario: Reject duplicate role name

- **WHEN** the user submits a `name` that already exists after trimming
- **THEN** the form blocks submission
- **AND** shows a validation error explaining that the role name must be unique

#### Scenario: Reject oversized field values

- **WHEN** the user submits a `name` longer than 100 characters or a `description` longer than 255 characters
- **THEN** the form blocks submission
- **AND** shows a validation error for the exceeded limit

### Requirement: User-controlled input is sanitized in the frontend

The system SHALL sanitize user-controlled role values before rendering or storing them in frontend state. This sanitization MUST be treated as frontend input cleaning and safe rendering, not as backend or SQL-injection protection.

#### Scenario: Sanitize potentially unsafe input

- **WHEN** the user enters content containing HTML tags or script-like content
- **THEN** the value is sanitized before storage in frontend state
- **AND** rendered safely without executing as code

### Requirement: Roles are global nomenclator records

The system SHALL treat roles as global system records in this version. Roles MUST NOT be scoped per organization or team, MUST NOT include permissions, and MUST NOT define protected system roles in this phase.

#### Scenario: Manage roles as global records

- **WHEN** the user creates or edits a role
- **THEN** the resulting record is managed as a global nomenclator entry
- **AND** no organization scoping or permission matrix is required

### Requirement: Screen defines loading and empty states

The system SHALL define a loading state for the mock-data flow and an empty state when there are no roles.

#### Scenario: Display loading state

- **WHEN** the roles dataset is being prepared for display
- **THEN** the UI shows a loading state

#### Scenario: Display empty state

- **WHEN** the roles dataset contains no records
- **THEN** the UI shows an empty state for roles


### Requirement: UI provides success and error feedback

The system SHALL provide clear user feedback for CRUD operations. The UI MUST display success toasts for create, edit, and delete actions, and MUST display error feedback for blocked delete attempts and invalid form submissions.

#### Scenario: Show success feedback after create

- **WHEN** the user successfully creates a role
- **THEN** the UI displays a success toast

#### Scenario: Show success feedback after edit

- **WHEN** the user successfully edits a role
- **THEN** the UI displays a success toast

#### Scenario: Show success feedback after delete

- **WHEN** the user successfully deletes a role
- **THEN** the UI displays a success toast

#### Scenario: Show error feedback for blocked delete

- **WHEN** the user attempts to delete a role that is in use
- **THEN** the UI displays an error message explaining why deletion is blocked

#### Scenario: Show validation feedback for invalid form data

- **WHEN** the user submits invalid role form data
- **THEN** the UI displays clear validation feedback
