## MODIFIED Requirements

### Requirement: Collaborator details can be viewed from the list

The system SHALL allow users to open a collaborator details page from the collaborators screen. The details page MUST show all collaborator data, including `name`, `description`, `age`, `email`, `phone`, `country`, `photo`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles`.

#### Scenario: Open collaborator details

- **WHEN** the user selects the details action for an existing collaborator
- **THEN** the system navigates to the collaborator details page
- **AND** the user can see all collaborator data

### Requirement: Collaborators can be created and edited through modal forms

The system SHALL allow users to create collaborators through a modal form. The system SHALL allow users to edit existing collaborators through the same modal flow. The form MUST expose `name`, `description`, `age`, `email`, `phone`, `country`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles`. The edit flow MUST preload the selected collaborator values.

#### Scenario: Create a collaborator with description

- **WHEN** the user opens the create collaborator modal
- **AND** provides a collaborator description
- **THEN** the description is stored in the mock dataset
- **AND** the details page shows the saved description

### Requirement: Collaborator values are validated before submission

The system SHALL validate collaborator form values before submission. `name`, `email`, `phone`, `country`, `createdAt`, `yearsOfExperience`, `technologies`, `stacks`, and `roles` are required. `description` MAY be empty, but when provided it MUST be sanitized before storage and rendering. Inputs MUST be trimmed before validation, and empty values after trimming MUST be rejected for required fields.

#### Scenario: Sanitize collaborator description

- **WHEN** the user enters HTML-like or script-like content into the collaborator description
- **THEN** the stored description is sanitized before rendering
- **AND** it is displayed as plain text

### Requirement: Collaborator seed data uses plausible workspace examples

The initial mock dataset SHALL include plausible collaborator records with varied descriptions, ages, experience values, technologies, stacks, roles, phone numbers, countries, and public photo URLs.

#### Scenario: Load collaborator mock data

- **WHEN** the collaborators screen loads the mock dataset
- **THEN** the dataset includes seeded collaborators with concise collaborator descriptions
