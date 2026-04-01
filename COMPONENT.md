# Reusable Components

This document lists the reusable components available under `src/components/` so agents can prefer existing primitives before creating new ones.

## Layout

- `src/components/layout/project-shell.tsx`: main application shell with sidebar navigation, sticky header, breadcrumbs, and content container for App Router pages.

## UI Primitives

- `src/components/ui/action-card.tsx`: compact call-to-action card used to present a labeled action with supporting description and navigation target.
- `src/components/ui/avatar-stack.tsx`: overlapping avatar group for showing multiple people or entities in limited space.
- `src/components/ui/badge.tsx`: small status or category pill with visual variants.
- `src/components/ui/bar-chart.tsx`: lightweight bar chart component for simple metric comparisons.
- `src/components/ui/button.tsx`: reusable button primitive with variants, sizes, and `asChild` composition support.
- `src/components/ui/data-table.tsx`: generic table renderer built on TanStack Table for column-based data presentation with empty state support.
- `src/components/ui/dialog.tsx`: modal dialog primitives such as content, header, footer, title, and description.
- `src/components/ui/dynamic-form-dialog.tsx`: modal wrapper around `DynamicForm` for create and edit flows with controlled submit behavior.
- `src/components/ui/dynamic-form.tsx`: schema-driven form builder based on React Hook Form and Zod, with conditional fields, multiple field types, formatting hooks, and async combobox support.
- `src/components/ui/entity-row.tsx`: reusable row layout for displaying an entity with structured metadata and actions.
- `src/components/ui/form.tsx`: React Hook Form helpers for consistent field structure, labels, controls, descriptions, and validation messages.
- `src/components/ui/input.tsx`: styled text input primitive.
- `src/components/ui/label.tsx`: accessible label primitive for form controls.
- `src/components/ui/metric-card.tsx`: metric summary card for dashboards and overview sections.
- `src/components/ui/skeleton.tsx`: loading placeholder for pending UI states.
- `src/components/ui/sonner.tsx`: configured toast container based on Sonner and project theming.
- `src/components/ui/surface.tsx`: editorial surface container and header primitives for grouping page sections.
- `src/components/ui/table.tsx`: low-level table primitives used as the visual base for tabular layouts.

## Agent Guidance

- Prefer `project-shell` for full-page application layouts.
- Prefer `surface`, `metric-card`, `action-card`, `entity-row`, and `avatar-stack` for dashboard and management screens.
- Prefer `data-table` before creating custom table markup.
- Prefer `dynamic-form` and `dynamic-form-dialog` for create and edit workflows.
- Prefer `dialog`, `button`, `input`, `label`, `form`, `badge`, `skeleton`, and `table` as the default shared UI building blocks.
