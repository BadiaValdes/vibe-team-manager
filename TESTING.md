# Testing Rules

This document consolidates the testing rules defined in `AGENTS.md` and the mandatory testing quality criteria for the project.

## Rules

- Create unit tests for every new component you add.
- Update related tests when an existing component changes behavior.
- Use Jest and React Testing Library.
- Place tests inside a `tests` folder within the component or feature directory.
- Keep tests independent.
- Test behavior, not visual styling.
- Use TDD when practical for new behavior. For existing code, add or update tests as part of the change.
- Maintain at least 80% coverage when the project test setup supports measuring coverage.

## Testing Libraries

- `jest`: primary test runner for unit and component tests.
- `@testing-library/react`: utilities for rendering and validating React component behavior.
- `@testing-library/jest-dom`: custom DOM matchers for clearer assertions.
- `@testing-library/user-event`: helpers for realistic user interaction in tests.
- `jest-environment-jsdom`: browser-like environment for frontend tests.
- `ts-jest`: TypeScript support for Jest-based test execution.
- `vitest`: additional fast test runner available in the project.
- `@vitest/coverage-v8`: coverage provider for Vitest.
- `playwright`: browser automation for end-to-end or browser-driven test scenarios.
- `@vitest/browser-playwright`: browser-mode integration between Vitest and Playwright.

## Mandatory Quality Criteria

- No test suite may finish with errors.
- No individual test may remain failing, skipped due to unresolved issues, or left in a broken state as part of a completed change.
- Coverage must remain above 80% for the whole project.
- Every delivered change must preserve a passing test baseline.
