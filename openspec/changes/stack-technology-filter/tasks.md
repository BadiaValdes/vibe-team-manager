## 1. Filter behavior

- [x] 1.1 Extend stack state/controller filtering to support associated technology name matching.
- [x] 1.2 Ensure name and technology filters use combined AND semantics and reset pagination to the first page when either filter changes.
- [x] 1.3 Keep stack relationship resolution reusable for both rendering and filtering.

## 2. UI updates

- [x] 2.1 Add a technology filter control to the stack screen alongside the existing name filter.
- [x] 2.2 Update the stack no-results messaging and summary behavior to reflect the combined filtering flow.

## 3. Verification

- [x] 3.1 Add or update Jest and React Testing Library coverage for technology-based filtering and combined filter behavior.
- [x] 3.2 Validate the OpenSpec change artifacts after the new filter requirement is documented.
