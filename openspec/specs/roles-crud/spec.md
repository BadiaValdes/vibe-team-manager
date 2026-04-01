# roles-crud Specification

## Purpose
Define the frontend-only CRUD flow for managing global system roles from the nomenclators screen, including listing, filtering, pagination, creation, editing, deletion, validation, sanitization, and role-in-use protections backed by mock data.
## Requirements
### Requirement: Roles screen is reachable from sidebar navigation

The system SHALL expose the roles screen from the sidebar menu under the nomenclators section. When the user selects the roles item, that item MUST remain visually highlighted as the active navigation option.

#### Scenario: Access roles screen from sidebar menu

- **WHEN** the user selects the roles item under the nomenclators section in the sidebar
- **THEN** the application navigates to the roles screen
- **AND** the selected roles item remains highlighted from the rest of the menu items

### Requirement: Roles can be listed in a table

The system SHALL provide a nomenclators screen where roles are managed. The roles section MUST display a table with these visible columns: `name`, `description`, and `actions`.

#### Scenario: List roles in nomenclators

- **WHEN** the user opens the nomenclators screen
- **THEN** the roles section loads and displays the mock roles in a paginated table
- **AND** the table shows `name`, `description`, and actions columns

### Requirement: Roles can be filtered

The system SHALL provide one filter input in the header for each filterable column. Users MUST be able to filter by `name` and `description`. Filtering MUST work on the mock dataset in memory.

#### Scenario: Filter roles by name

- **WHEN** the user types into the `name` header filter
- **THEN** the table updates using in-memory filtering over the mock dataset
- **AND** only matching roles are displayed

#### Scenario: Filter roles by description

- **WHEN** the user types into the `description` header filter
- **THEN** the table updates using in-memory filtering over the mock dataset
- **AND** only matching roles are displayed

### Requirement: Roles table supports pagination

The system SHALL support pagination for the roles table. Pagination MUST operate on the mock dataset in memory.

#### Scenario: Navigate through paginated roles

- **WHEN** the roles table has more items than the page size
- **THEN** pagination controls are displayed
- **AND** the user can navigate between pages

### Requirement: Roles can be created via modal form

The system SHALL allow creating a role through a modal form. The form MUST expose `name` and `description` fields.

#### Scenario: Create a role with valid data

- **WHEN** the user opens the create role modal
- **AND** submits valid `name` and `description` values
- **THEN** a new role is added to the mock dataset
- **AND** the table reflects the new record

### Requirement: Roles can be edited via modal form

The system SHALL allow editing a role through the same modal form used for creation. The form MUST expose `name` and `description` fields.

#### Scenario: Edit a role with valid data

- **WHEN** the user opens the edit role modal for an existing role
- **AND** submits valid changes
- **THEN** the role is updated in the mock dataset
- **AND** the table reflects the updated values

### Requirement: Roles can be deleted

The system SHALL allow users to permanently delete a role. The delete action MUST be disabled when the role is being used by team members. Deletion is physical removal from the frontend mock dataset in this phase.

#### Scenario: Delete an unused role

- **WHEN** the user selects a role that is not assigned to team members
- **AND** confirms delete
- **THEN** the role is permanently removed from the mock dataset

#### Scenario: Delete button is disabled for used roles

- **WHEN** the user sees a role that is assigned to team members
- **THEN** the delete action is disabled
- **AND** the user cannot trigger the delete flow for that record

### Requirement: Role name field validation

The system SHALL validate that `name` is required and has a maximum length of 100 characters. Inputs MUST be trimmed before validation. Empty values after trimming MUST be rejected.

#### Scenario: Reject empty role name

- **WHEN** the user submits a role form with an empty `name` field
- **THEN** the form blocks submission
- **AND** displays a validation error indicating name is required

#### Scenario: Reject oversized role name

- **WHEN** the user submits a role form with a `name` exceeding 100 characters
- **THEN** the form blocks submission
- **AND** displays a validation error indicating max length exceeded

#### Scenario: Trim whitespace from role name

- **WHEN** the user submits a role form with whitespace-only `name` value
- **THEN** the value is trimmed before validation
- **AND** the form blocks submission as empty

### Requirement: Role description field validation

The system SHALL validate that `description` is required and has a maximum length of 255 characters. Inputs MUST be trimmed before validation. Empty values after trimming MUST be rejected.

#### Scenario: Reject empty role description

- **WHEN** the user submits a role form with an empty `description` field
- **THEN** the form blocks submission
- **AND** displays a validation error indicating description is required

#### Scenario: Reject oversized role description

- **WHEN** the user submits a role form with a `description` exceeding 255 characters
- **THEN** the form blocks submission
- **AND** displays a validation error indicating max length exceeded

### Requirement: Input sanitization

The system SHALL sanitize user-controlled input before rendering or storing it in the frontend state. This is frontend input validation and sanitization, not SQL injection protection.

#### Scenario: Sanitize special characters in input

- **WHEN** the user enters text with special characters (e.g., HTML tags, script content)
- **THEN** the input is sanitized before storage
- **AND** rendered safely without executing

### Requirement: Table displays empty state

The roles table MUST define an empty state when there are no roles.

#### Scenario: Display empty state when no roles exist

- **WHEN** the roles dataset is empty
- **THEN** an empty state message is displayed
- **AND** prompts the user to create the first role

### Requirement: Table displays no-results state

The roles table MUST define a no-results state when filters return no matches.

#### Scenario: Display no-results state when filters don't match

- **WHEN** the user applies filters that return no matching roles
- **THEN** a no-results state message is displayed
- **AND** prompts the user to adjust filters

### Requirement: Screen displays loading state

The screen MUST define a loading state for the mock data flow.

#### Scenario: Display loading indicator while fetching roles

- **WHEN** the roles data is being loaded
- **THEN** a loading indicator is displayed

### Requirement: UI displays success feedback

The UI MUST define success feedback for create, edit, and delete actions.

#### Scenario: Display success toast after creating role

- **WHEN** the user successfully creates a role
- **THEN** a success toast notification is displayed

#### Scenario: Display success toast after editing role

- **WHEN** the user successfully edits a role
- **THEN** a success toast notification is displayed

#### Scenario: Display success toast after deleting role

- **WHEN** the user successfully deletes a role
- **THEN** a success toast notification is displayed

### Requirement: UI displays error feedback

The UI MUST define error feedback for invalid form submissions and blocked delete attempts.

#### Scenario: Display error toast for blocked delete

- **WHEN** the user attempts to delete a role that is in use
- **THEN** an error toast is displayed explaining why deletion is blocked

#### Scenario: Display form validation errors

- **WHEN** the user submits a form with invalid data
- **THEN** inline validation errors are displayed next to the invalid fields
