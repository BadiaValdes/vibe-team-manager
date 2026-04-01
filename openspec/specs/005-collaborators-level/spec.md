# 005-Collaborators-Level Specification

## Purpose

Define the enhancement of the collaborators feature to support technology proficiency levels, a redesigned collaborator details page aligned with `.docs/template/teman_team_details/code.html`, inline editing from the details page, a share-profile flow, and a stepper-based create/edit experience.

## Requirements

### Requirement: Collaborator details page adopts the team-details template structure

The system SHALL redesign the collaborator details page so its visual structure follows the layout direction of `.docs/template/teman_team_details/code.html`. The collaborator page MUST preserve the project design tokens and shared UI primitives while adopting the same high-level composition pattern: breadcrumb, hero/header area, prominent identity block, metrics or summary cards, and a structured lower content area.

#### Scenario: Open redesigned collaborator details page

- **GIVEN** an existing collaborator record
- **WHEN** the user opens the collaborator details page
- **THEN** the page uses the same structural layout direction as `.docs/template/teman_team_details/code.html`
- **AND** the page shows the collaborator identity in a hero-style header
- **AND** the remaining collaborator information is organized in clearly separated sections below

### Requirement: Collaborator details page shows technology levels

The system SHALL represent collaborator technologies as assignments with proficiency levels. Each collaborator technology assignment MUST include the technology reference data already defined in the system plus a numeric `level` between `0` and `5`, inclusive. The collaborator details page MUST show each associated technology together with its assigned level.

#### Scenario: View technologies with levels in details

- **GIVEN** a collaborator with associated technologies
- **WHEN** the user views the collaborator details page
- **THEN** each technology is shown together with its proficiency level
- **AND** each displayed level is an integer from `0` to `5`

### Requirement: Collaborator create and edit flows capture technology levels

The system SHALL require a level for every technology associated with a collaborator. The create and edit flows MUST allow the user to assign or modify the level of each selected technology while preserving the existing many-to-many collaborator relationship with technologies.

#### Scenario: Assign levels while creating a collaborator

- **WHEN** the user selects one or more technologies during collaborator creation
- **THEN** the UI requires a level for each selected technology
- **AND** the collaborator cannot be saved until all selected technologies have valid levels

#### Scenario: Update technology levels while editing a collaborator

- **GIVEN** an existing collaborator with assigned technologies
- **WHEN** the user edits the collaborator
- **THEN** the current technology levels are preloaded
- **AND** the user can change the levels and save the updated values

### Requirement: Technology levels are validated as inclusive values from 0 to 5

The system SHALL validate collaborator technology levels before submission. A technology level MUST be numeric, MUST be an integer, and MUST be greater than or equal to `0` and less than or equal to `5`.

#### Scenario: Reject technology level below range

- **WHEN** the user submits a collaborator form with a technology level lower than `0`
- **THEN** the form blocks submission
- **AND** the UI shows a validation error for the invalid level

#### Scenario: Reject technology level above range

- **WHEN** the user submits a collaborator form with a technology level greater than `5`
- **THEN** the form blocks submission
- **AND** the UI shows a validation error for the invalid level

#### Scenario: Accept boundary technology levels

- **WHEN** the user submits a collaborator form with technology levels `0` or `5`
- **THEN** the values are considered valid

### Requirement: Collaborator create and edit use a stepper dialog

The system SHALL replace the current single-step collaborator create/edit dialog with a stepper-based dialog. The stepper MUST make the workflow easier to navigate while keeping the existing modal interaction model. The stepper MAY group fields into logical steps such as profile data, assignments, and review, but the submit action MUST remain blocked while the overall form is invalid.

#### Scenario: Navigate collaborator stepper during creation

- **WHEN** the user opens the create collaborator dialog
- **THEN** the dialog presents the collaborator form as a stepper flow
- **AND** the user can move between steps without losing already entered values

#### Scenario: Block save when the stepper contains invalid data

- **WHEN** one or more collaborator steps contain invalid data
- **THEN** the user cannot complete the save action
- **AND** the UI shows validation feedback in the relevant step

### Requirement: Collaborator can be edited from the details page

The system SHALL allow editing the collaborator directly from the collaborator details page. The edit action from details MUST open the same collaborator stepper dialog used elsewhere in the feature and MUST preload the current collaborator data, including technology levels.

#### Scenario: Open edit flow from collaborator details

- **GIVEN** an existing collaborator details page
- **WHEN** the user selects the edit action from that page
- **THEN** the collaborator stepper dialog opens
- **AND** the dialog is prefilled with the current collaborator values

#### Scenario: Persist details-page edits

- **WHEN** the user saves valid changes from the details-page edit flow
- **THEN** the collaborator record is updated in the mock dataset
- **AND** the details page reflects the updated collaborator information

### Requirement: Collaborator profile can be shared through a modal link flow

The system SHALL allow users to share a collaborator profile from the collaborator details page. The share action MUST open a modal that displays the collaborator details URL and provides a clear copy action so the link can be shared with another team member.

#### Scenario: Open share collaborator modal

- **GIVEN** an existing collaborator details page
- **WHEN** the user selects the share action
- **THEN** the system opens a share modal
- **AND** the modal displays the collaborator profile link

#### Scenario: Copy collaborator profile link

- **WHEN** the user selects the copy action in the share modal
- **THEN** the collaborator profile link is copied
- **AND** the UI provides success feedback for the copy action

### Requirement: Existing collaborator listing behavior remains unchanged in this enhancement

This specification SHALL NOT modify the collaborators list behavior, collaborators table structure, collaborators filtering behavior, or collaborator deletion flow. Those capabilities remain governed by the existing collaborator specifications.

#### Scenario: Collaborator list remains out of scope

- **WHEN** this enhancement is implemented
- **THEN** the collaborators listing flow is not redefined by this specification
- **AND** collaborator deletion behavior is not changed by this specification

### Requirement: Collaborator enhancement remains frontend-only with mock data

The system SHALL implement this enhancement entirely in the frontend using mock data. No backend integration is required in this version.

#### Scenario: Save collaborator enhancement data in mock state

- **WHEN** the user edits collaborator levels or details from the enhancement flows
- **THEN** the changes are persisted only in the frontend mock state

### Requirement: Collaborator enhancement uses the standard feature UX states

The system SHALL keep the same UX states already used by the collaborators feature, including loading, empty or missing-record handling, validation feedback, and success feedback for completed actions.

#### Scenario: Show not-found or empty behavior in details

- **WHEN** the user opens a collaborator details URL that does not resolve to a current collaborator record
- **THEN** the UI shows the existing collaborator not-found experience

#### Scenario: Show success feedback after editing from details

- **WHEN** the user saves valid collaborator changes from the details page flow
- **THEN** the UI shows success feedback

### Requirement: Acceptance criteria cover details redesign, levels, editing, and sharing

The system SHALL satisfy the acceptance criteria for this enhancement through the implemented frontend behavior and automated verification.

#### Scenario: Collaborator details layout matches the intended template direction

- **WHEN** the collaborator details page is rendered
- **THEN** the page follows the visual structure direction defined by `.docs/template/teman_team_details/code.html`

#### Scenario: Technologies require levels

- **WHEN** the user creates or edits a collaborator with technologies
- **THEN** every selected technology has an associated level from `0` to `5`

#### Scenario: Edit from details is supported

- **WHEN** the user edits a collaborator from the details page
- **THEN** the changes are saved and reflected on the same details page

#### Scenario: Share link flow is supported

- **WHEN** the user opens the share action for a collaborator
- **THEN** the UI shows a modal with the collaborator link and a copy action

#### Scenario: Unit-testable enhancement behavior

- **WHEN** the collaborator enhancement is implemented
- **THEN** the feature behavior is covered by unit tests aligned with levels, details editing, and share flows
