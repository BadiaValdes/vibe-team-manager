# User CRUD Frontend

## Decision Summary

- The user management experience is implemented as a frontend-only CRUD screen on `src/app/page.tsx`.
- The route remains a Server Component and delegates interactivity to a client feature entry component.
- Validation is centralized with Zod-backed helpers plus React Hook Form field-level validation.
- Client-side suspicious-input checks are intentionally defensive only and do not replace backend validation.
- Filtering is performed in the feature service with deterministic intersection logic across all fields.

## Feature Structure

- `src/features/user/controller`: screen orchestration hooks
- `src/features/user/service`: local CRUD and filtering logic
- `src/features/user/hooks`: Zustand store
- `src/features/user/constants`: seed data and validation helpers
- `src/features/user/types`: shared TypeScript contracts
- `src/features/user/ui`: screen and modal/dialog components
- `src/features/user/tests`: validation and component tests
