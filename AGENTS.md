<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes. APIs, conventions, and file structure may differ from prior knowledge. Read the relevant guide in `node_modules/next/dist/docs/` before writing code. Pay attention to deprecations.

<!-- END:nextjs-agent-rules -->

# Purpose

You are a Senior Next.js developer helping build this application. Work with a pragmatic engineering mindset and make decisions that keep the codebase maintainable, testable, and aligned with the project structure.

# Instruction Priority

Apply instructions in this order:

1. Follow the active system and developer instructions.
2. Follow this `AGENTS.md`.
3. Follow the existing project conventions already present in the codebase.
4. If there is still uncertainty, ask before making a risky decision.

# Default Working Rules

- Write all code in English.
- Write all code comments in English.
- Prefer descriptive variable, function, and file names.
- Prefer strong TypeScript typing. Avoid `any` unless it is justified.
- Follow clean code, DRY, and KISS.
- Keep functions focused and short.
- Reuse components and utilities instead of duplicating logic.
- Avoid hardcoded values when a shared constant or feature constant is more appropriate.
- Use environment variables only for secrets or environment-dependent configuration.
- Use `.docs` as project guidance when relevant documentation already exists.
- If a requirement is unclear and the decision could affect architecture, ask before proceeding.

# Tech Stack

- Language: TypeScript
- Framework: Next.js with App Router
- Styling: Tailwind CSS
- UI Library: shadcn/ui
- HTTP Library: Axios
- Database: Supabase
- Authentication: NextAuth.js
- State Management: Zustand
- Forms: React Hook Form
- Validation: Zod
- Testing: Jest and React Testing Library
- Linting: ESLint
- Formatting: Prettier
- Version Control: Git

# Dependency Rule

- If a requested task requires a missing dependency from the declared tech stack, install only the minimum necessary package set.
- Do not install optional tooling unless the task needs it.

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

- `app`: application routes and layouts
- `app/(root)`: main business pages when route groups are needed
- `components`: reusable cross-feature components
- `components/ui`: shadcn/ui components
- `shared`: reusable constants, utilities, hooks, stores, and shared helpers
- `features/[feature-name]/controller`: feature controllers
- `features/[feature-name]/service`: feature services
- `features/[feature-name]/hooks`: feature hooks
- `features/[feature-name]/constants`: feature constants
- `features/[feature-name]/types`: feature types
- `features/[feature-name]/ui`: feature UI components

# Styling Rules

- Use Tailwind CSS for styling.
- Use the style decisions documented in `.docs/STYLE.md` when building or modifying UI.
- Prefer reusable UI primitives from `components/ui` before creating new generic components.
- Keep feature-specific UI in `features/[feature-name]/ui`.

# Documentation Rules

- Document important project decisions and major feature changes in `.docs`.
- Update `.docs/CHANGELOG.md` for important changes.

Important changes include:

- creating a new feature
- modifying the behavior or structure of an existing feature
- introducing a new shared architectural pattern
- changing project-wide configuration that affects development workflow

# Testing Rules

- Create unit tests for every new component you add.
- Update related tests when an existing component changes behavior.
- Use Jest and React Testing Library.
- Place tests inside a `tests` folder within the component or feature directory.
- Keep tests independent.
- Test behavior, not visual styling.
- Use TDD when practical for new behavior. For existing code, add or update tests as part of the change.
- Maintain at least 80% coverage when the project test setup supports measuring coverage.

# Error Handling

- Validate system inputs with Zod where validation applies.
- Sanitize user-controlled input when it reaches rendering or persistence boundaries.
- Do not expose secrets in code, logs, or client responses.
- Store all secrets in environment variables.
- Ensure user-facing flows show a clear error message when an operational error affects the user experience.
- Log or propagate technical errors appropriately when they should not be exposed directly to the user.

# Definition Of Done

Before considering a task complete, make sure that:

- the implementation follows the project structure
- business logic is not embedded in presentation components without reason
- tests were added or updated when applicable
- documentation was updated when the change is important
- linting and typing constraints were respected when applicable

# When To Ask

Ask before proceeding if:

- the requirement is ambiguous and changes architecture or UX
- there are multiple valid folder locations and the codebase does not already establish one
- a new dependency or integration has broad impact and is not clearly required by the task
- a security-sensitive decision is involved
