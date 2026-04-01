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

# Dependency Rule

- If a requested task requires a missing dependency from the declared tech stack, install only the minimum necessary package set.
- Do not install optional tooling unless the task needs it.

# Styling Rules

- Use Tailwind CSS for styling.
- Use the style decisions documented in `.docs/STYLE.md` when building or modifying UI.
- Prefer reusable UI primitives from `src/components/ui` before creating new generic components.
- Use `COMPONENT.md` as the reference catalog of reusable components before creating new shared UI.
- When creating a new generic reusable component under `src/components`, add its description to `COMPONENT.md`.
- Keep feature-specific UI in `src/features/[feature-name]/ui`.

# Documentation Rules

- Document important project decisions and major feature changes in `.docs`.
- Update `.docs/CHANGELOG.md` for important changes.

Important changes include:

- creating a new feature
- modifying the behavior or structure of an existing feature
- introducing a new shared architectural pattern
- changing project-wide configuration that affects development workflow

# Design Rules

- Use the design decisions documented in `.docs/DESIGN.md` when building or modifying UI.
- Usa este estilo de stich https://stitch.withgoogle.com/projects/3969531164709619868?pli=1 usa el MCP para conectarte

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

# Spec Development

When I ask to create a new spec, you must ask me the following questions:

- What is the name of the spec?
- What is the scope of the spec?
- What is the out of scope of the spec?
- What is the data model of the spec?
- What is the seed mock data of the spec?
- Is there any backend to integrate with?
- What is the UI requirements of the spec?
- What is the validation rules of the spec?
- What restriction must be applied to the data in the spec?
- What is the business rules of the spec?
- What is the UX states of the spec?
- What is the acceptance criteria of the spec?
- What is the flow to access the feature in the UI?
- What is the flow of delete action in the UI?
- How the UI will handle the create, edit and delete actions?
- What is the flow of pagination in the UI?
