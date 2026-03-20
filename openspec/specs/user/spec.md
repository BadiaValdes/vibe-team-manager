## Purpose

Define the frontend behavior for the user CRUD flow, including listing, creation, editing, deletion confirmation, filtering, field validation, and client-side input hardening for suspicious payloads.

## Requirements

### Requirement: User records SHALL expose the defined frontend data model

The frontend user capability SHALL manage records with the fields `id`, `nombre`, `edad`, `correo`, `user`, `fechaVinculacion`, `roles`, and `tecnologias`. The `id` field MUST be a valid UUID. The `user` field MUST be derived from the email local part before `@` and MUST stay synchronized with `correo`.

#### Scenario: Derive the user alias from email

- **WHEN** a valid `correo` value is entered or loaded
- **THEN** the frontend derives `user` from the substring before `@`

#### Scenario: Keep hidden identifier out of the visible table

- **WHEN** the user list is rendered
- **THEN** all fields except `id` are visible in the table

### Requirement: The frontend SHALL list users with complete visible data

The frontend SHALL render a user table that shows `nombre`, `edad`, `correo`, `user`, `fechaVinculacion`, `roles`, and `tecnologias` for every available record. The list MUST support empty and populated states without losing field alignment or data meaning.

#### Scenario: Render a populated list

- **WHEN** the dataset contains one or more user records
- **THEN** the table shows one row per user with all visible fields mapped correctly

#### Scenario: Render an empty list

- **WHEN** the dataset contains no user records
- **THEN** the table shows an empty state message instead of blank rows

### Requirement: The frontend SHALL create users through a modal form

The frontend SHALL provide a create action that opens a modal form for entering user data. The create flow MUST collect `nombre`, `edad`, `correo`, `fechaVinculacion`, `roles`, and `tecnologias`, derive `user` from `correo`, validate the data before submission, and prevent record creation while the form is invalid.

#### Scenario: Create a valid user

- **WHEN** the user opens the create modal, enters valid field values, and confirms submission
- **THEN** the frontend creates the record, closes the modal, and refreshes the list with the new user

#### Scenario: Block creation with incomplete required data

- **WHEN** one or more required fields are empty during create submission
- **THEN** the frontend keeps the modal open and shows validation errors for the missing fields

### Requirement: The frontend SHALL edit users through the same validated modal flow

The frontend SHALL provide an edit action for existing rows. The edit modal MUST preload the current record values, apply the same validation rules used for creation, recompute `user` when `correo` changes, and prevent saving while any validation error remains.

#### Scenario: Edit an existing user with valid data

- **WHEN** the user opens the edit modal, updates values with valid data, and confirms submission
- **THEN** the frontend persists the changes and updates the corresponding row in the list

#### Scenario: Recompute the derived user field after email changes

- **WHEN** the `correo` value is modified in edit mode to another valid email
- **THEN** the `user` value is recalculated from the new email local part before saving

### Requirement: The frontend SHALL validate field values and reject invalid input

The frontend SHALL validate all user inputs before create or edit submission. `nombre` MUST be a string with 1 to 100 characters. `edad` MUST be a number between 0 and 100 inclusive. `correo` MUST be a valid email string. `fechaVinculacion` MUST be a valid date not greater than the current system date. `roles` and `tecnologias` MUST each contain at least one string value. The form MUST reject values that do not match the required field type.

#### Scenario: Reject an overlong name

- **WHEN** the user enters a `nombre` value longer than 100 characters
- **THEN** the frontend marks the field as invalid and prevents form submission

#### Scenario: Reject an age outside the supported range

- **WHEN** the user enters an `edad` value lower than 0 or greater than 100
- **THEN** the frontend marks the field as invalid and prevents form submission

#### Scenario: Reject a future joining date

- **WHEN** the user enters a `fechaVinculacion` value greater than the current system date
- **THEN** the frontend marks the field as invalid and prevents form submission

#### Scenario: Reject an invalid field type

- **WHEN** the user provides a value that does not match the expected type for a field
- **THEN** the frontend shows a validation error and blocks submission

### Requirement: The frontend SHALL harden free-text inputs against suspicious injection payloads

The frontend SHALL normalize and validate free-text inputs before submission to reduce the risk of submitting suspicious injection payloads. At minimum, the frontend MUST reject or sanitize values containing disallowed control patterns in text-based fields and MUST show a clear validation error when such content is detected. This behavior supplements, and does not replace, backend-side security validation.

#### Scenario: Reject suspicious SQL-like payloads in text input

- **WHEN** the user enters a suspicious injection pattern in `nombre` or `correo`
- **THEN** the frontend blocks submission and shows an input validation error for the affected field

#### Scenario: Allow valid text after sanitization checks

- **WHEN** the user enters text that complies with the allowed input rules
- **THEN** the frontend accepts the value without raising an injection validation error

### Requirement: The frontend SHALL confirm deletions before removing a user

The frontend SHALL require an explicit confirmation step before deleting a user record. The delete flow MUST show a confirmation dialog that asks whether the collaborator should be removed and MUST keep the record unchanged until the user confirms the destructive action.

#### Scenario: Cancel user deletion

- **WHEN** the user opens the delete confirmation dialog and selects "No" or closes the dialog
- **THEN** the frontend does not delete the user and the row remains visible in the list

#### Scenario: Confirm user deletion

- **WHEN** the user opens the delete confirmation dialog and selects "Yes"
- **THEN** the frontend deletes the user and removes the row from the list

### Requirement: The frontend SHALL filter the table by any field individually or in combination

The user table SHALL support filters for `nombre`, `edad`, `correo`, `user`, `fechaVinculacion`, `roles`, and `tecnologias`. Each field filter MUST work independently, and the frontend MUST combine active filters using intersection logic so that the list only shows rows matching all active criteria.

#### Scenario: Filter by a single field

- **WHEN** the user applies a filter to one field only
- **THEN** the table shows only rows matching that field criterion

#### Scenario: Filter by multiple fields together

- **WHEN** the user applies filters to multiple fields at the same time
- **THEN** the table shows only rows matching every active filter criterion

#### Scenario: Clear active filters

- **WHEN** the user clears the current filters
- **THEN** the table returns to showing the complete unfiltered dataset
