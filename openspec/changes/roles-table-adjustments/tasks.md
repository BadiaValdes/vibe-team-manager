## 1. Roles Table UX

- [x] 1.1 Remove the assigned-members badge from the roles table row rendering while preserving delete-disabled behavior for roles in use.
- [x] 1.2 Add a global name filter control to the roles screen and remove any remaining header-based filter UI.

## 2. Pagination Behavior

- [x] 2.1 Move roles pagination to support a configurable page size with the allowed options `5`, `15`, `25`, `50`, and `100`.
- [x] 2.2 Reset pagination to the first page after create, edit, delete, and global name filter actions.

## 3. Verification

- [x] 3.1 Update roles feature tests to cover the removed badge, global name filtering, and page-size selection behavior.
- [x] 3.2 Update user-facing screen copy and documentation references to match the revised filtering and pagination experience.
