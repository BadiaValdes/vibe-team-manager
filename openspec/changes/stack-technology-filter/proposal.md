## Why

The stack screen currently only supports searching by stack name, which makes it harder to locate stacks through the technologies they include. Users need to find stacks by associated technology now that stack details and many-to-many assignments are already part of the feature.

## What Changes

- Add a technology-based filter to the stack listing flow.
- Extend the stack requirements so filtering supports both stack name and associated technology.
- Define combined filter semantics, in-memory matching rules, and pagination reset behavior when the technology filter changes.
- Add implementation tasks covering controller/state updates, filter UI, and regression tests for the new search behavior.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `003-stack`: extend the stack listing behavior to support filtering by associated technologies in addition to stack name.

## Impact

- Affected spec: `openspec/specs/003-stack/spec.md`
- Affected stack change delta spec under `openspec/changes/stack-technology-filter/specs/003-stack/spec.md`
- Stack controller, state, and relationship filtering logic under `src/features/stack`
- Stack screen filter UI and related tests
