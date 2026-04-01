## 1. Data and validation

- [x] 1.1 Extend the collaborator data model, seeds, and sanitization rules with required `phone`, `country`, and `photoUrl`.
- [x] 1.2 Preserve deterministic collaborator state across list and details flows with a reusable in-memory store helper.

## 2. UI behavior

- [x] 2.1 Update collaborator create and edit dialogs to capture `phone` and `country`.
- [x] 2.2 Replace the collaborator details dialog action with a dedicated details page route showing all collaborator information and mock photo data.

## 3. Verification

- [x] 3.1 Update and add Jest coverage for form validation, list interactions, and the collaborator details page.
- [x] 3.2 Validate the OpenSpec change artifacts after the updated collaborators behavior is documented.
