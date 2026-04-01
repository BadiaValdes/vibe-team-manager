## Context

The collaborators feature already supports CRUD, contact fields, a dedicated details page, and many-to-many assignments. The base spec was updated to include a collaborator description, so the feature now needs to persist, sanitize, edit, and render that field.

The description does not affect table columns, filtering, or navigation. It behaves as profile metadata that belongs in create/edit flows and in the details page.

## Goals / Non-Goals

**Goals:**

- Add `description` to the collaborator record and form values.
- Seed mock collaborators with plausible descriptions.
- Display description on the collaborator details page.
- Keep `description` sanitized before storage and rendering.

**Non-Goals:**

- Filtering by description.
- Showing description in the collaborators table.
- Rich text formatting or markdown support.
- Backend persistence changes.

## Decisions

### Decision: Treat description as optional profile metadata

The collaborator description should be optional. When present, it is sanitized and stored as plain text.

Alternative considered:

- Make description required. Rejected because the spec only requires the capability, not mandatory completion.

### Decision: Keep description out of the table and filters

Description belongs in the form and details page only. The list remains focused on the operational fields already defined.

Alternative considered:

- Add description to the table or global filters. Rejected because it increases noise and is outside the requested change.

## Risks / Trade-offs

- [Risk] Longer free-text values can degrade the form layout. -> Mitigation: use a multi-line text area and keep details rendering as plain text.
- [Risk] Optional text can become inconsistent in quality. -> Mitigation: seed the mocks with concise examples and sanitize input consistently.
