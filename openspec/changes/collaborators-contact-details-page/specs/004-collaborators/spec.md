## MODIFIED Requirements

### Requirement: Collaborator details can be viewed from the list

The system SHALL allow users to open a collaborator details page from the collaborators screen. The details page MUST show all collaborator data, including `name`, `age`, `email`, `phone`, `country`, `photo`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles`.

#### Scenario: Open collaborator details

- **WHEN** the user selects the details action for an existing collaborator
- **THEN** the system navigates to the collaborator details page
- **AND** the user can see all collaborator data

### Requirement: Collaborators can be created and edited through modal forms

The system SHALL allow users to create collaborators through a modal form. The system SHALL allow users to edit existing collaborators through the same modal flow. The form MUST expose `name`, `age`, `email`, `phone`, `country`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles`. The edit flow MUST preload the selected collaborator values.

#### Scenario: Create a collaborator with valid data

- **WHEN** the user opens the create collaborator modal
- **AND** submits valid values for all required fields
- **THEN** a new collaborator is added to the mock dataset
- **AND** the table reflects the new record

### Requirement: Collaborator values are validated before submission

The system SHALL validate collaborator form values before submission. `name`, `email`, `phone`, `country`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles` are required. `name` MUST have a maximum length of 100 characters. `email` MUST follow a standard email format. `createdAt` MUST NOT be greater than the current date. `yearsOfExperience` MUST be greater than or equal to `0`. `age` MUST be greater than or equal to the configured minimum age. `technologies`, `stacks`, and `roles` MUST each contain at least one associated record. Inputs MUST be trimmed before validation, and empty values after trimming MUST be rejected.

#### Scenario: Reject empty required values

- **WHEN** the user submits a collaborator form with empty or whitespace-only required fields
- **THEN** the form blocks submission
- **AND** displays clear validation errors for the invalid fields

### Requirement: Collaborator seed data uses plausible workspace examples

The initial mock dataset SHALL include plausible collaborator records with varied ages, experience values, technologies, stacks, roles, phone numbers, countries, and public photo URLs.

#### Scenario: Load collaborator mock data

- **WHEN** the collaborators screen loads the mock dataset
- **THEN** the dataset includes seeded collaborators with associated technologies, stacks, roles, contact data, and public photo URLs
