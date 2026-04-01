# Architecture Rules

Separate business logic from presentation logic.

- `service`: backend calls and external integrations
- `controller`: data orchestration between UI and services
- `ui`: feature-specific presentation components
- `hooks`: feature-specific hooks
- `constants`: feature-specific constants
- `types`: feature-specific types

The main screen-level component should consume data through the corresponding controller when the feature has business flow or data orchestration needs.

# Project Structure

- `src/app`: application routes and layouts
- `src/app/(root)`: main business pages when route groups are needed
- `src/components`: reusable cross-feature components
- `src/components/ui`: shadcn/ui components
- `src/shared`: reusable constants, utilities, hooks, stores, and shared helpers
- `src/features/[feature-name]/controller`: feature controllers
- `src/features/[feature-name]/service`: feature services
- `src/features/[feature-name]/hooks`: feature hooks
- `src/features/[feature-name]/constants`: feature constants
- `src/features/[feature-name]/types`: feature types
- `src/features/[feature-name]/ui`: feature UI components
