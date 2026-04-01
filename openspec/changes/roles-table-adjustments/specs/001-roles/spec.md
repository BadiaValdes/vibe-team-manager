## ADDED Requirements

### Requirement: Roles table does not show assigned-members badges

The system SHALL NOT display a badge or inline counter for how many members are assigned to a role in the table rows in this version.

#### Scenario: Render role row without assigned-members badge
- **WHEN** the user views a role row in the table
- **THEN** the row does not show a badge with assigned members count for that role

## MODIFIED Requirements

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
