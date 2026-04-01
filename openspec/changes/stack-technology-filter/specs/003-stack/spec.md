## MODIFIED Requirements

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

### Requirement: Screen defines loading, empty, and no-results states

The system SHALL define a loading state for the mock-data flow, an empty state when there are no stacks, and a no-results state when the active name and technology filters return no matches.

#### Scenario: Display loading state

- **WHEN** the stacks dataset is being prepared for display
- **THEN** the UI shows a loading state

#### Scenario: Display empty state

- **WHEN** the stacks dataset contains no records
- **THEN** the UI shows an empty state for stacks

#### Scenario: Display no-results state

- **WHEN** the user applies name and/or technology filters that return no matching stacks
- **THEN** the UI shows a no-results state
