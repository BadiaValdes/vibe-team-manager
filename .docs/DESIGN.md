# Team Manager Design Guide

## Purpose

This document defines the visual rules that keep the application consistent across new screens, features, and shared components. It should be treated as the design reference for implementation work in this project.

The current product language is an **atmospheric editorial workspace**:
- light, layered surfaces instead of heavy containers
- strong hierarchy through typography and spacing
- calm blue-driven accents for actions and orientation
- soft depth, rounded forms, and minimal visual noise

## Design Principles

### 1. Calm Over Density

The UI should feel organized and breathable. Prefer whitespace, grouping, and surface layering over adding more separators or decoration.

### 2. Editorial Hierarchy

Pages should have a clear visual rhythm:
- eyebrow or context label
- strong title
- concise supporting description
- high-priority action aligned clearly in the header area

### 3. Surfaces Before Borders

Section boundaries should primarily come from background changes, radius, spacing, and shadow. Borders are allowed, but they must stay subtle and supportive, never dominant.

### 4. Reuse Before Reinventing

Use shared primitives from `src/components/ui` before creating feature-specific presentation patterns. Favor `Surface`, `SurfaceHeader`, `Button`, `Input`, `DataTable`, and existing project primitives.

When a new screen, section, or visual pattern needs a base starting point, review `.docs/template` first and treat that folder as the reference set of base templates before inventing a new structure from scratch.

## Color And Token Usage

The app already exposes the main tokens through `src/app/globals.css` and `STYLE.md`. Use those tokens instead of hardcoded colors whenever possible.

### Primary Direction

- `primary`: brand/action color
- `primary-foreground`: text/icons on primary
- `secondary`: soft supporting accent
- `muted` and `muted-foreground`: neutral support surfaces and secondary copy
- `background` / `card` / `sidebar`: main structural surfaces

### App Color Palette

These are the current application colors defined in `src/app/globals.css`.

**Light theme**
- `background`: `#faf8ff`
- `foreground`: `#113069`
- `card`: `#ffffff`
- `popover`: `rgb(255 255 255 / 0.84)`
- `primary`: `#006591`
- `primary-foreground`: `#f3f8ff`
- `secondary`: `#d3e4fe`
- `secondary-foreground`: `#435368`
- `muted`: `#f2f3ff`
- `muted-foreground`: `#445d99`
- `accent`: `#eaedff`
- `accent-foreground`: `#113069`
- `destructive`: `#9f403d`
- `border`: `rgb(152 177 242 / 0.14)`
- `input`: `#e2e7ff`
- `ring`: `rgb(0 101 145 / 0.22)`
- `chart-1`: `#006591`
- `chart-2`: `#506076`
- `chart-3`: `#cee5fc`
- `chart-4`: `#34b5fa`
- `chart-5`: `#98b1f2`
- `sidebar`: `rgb(255 255 255 / 0.66)`
- `sidebar-foreground`: `#113069`
- `sidebar-primary`: `#006591`
- `sidebar-primary-foreground`: `#f3f8ff`
- `sidebar-accent`: `#f2f3ff`
- `sidebar-accent-foreground`: `#113069`
- `sidebar-border`: `rgb(152 177 242 / 0.16)`
- `sidebar-ring`: `rgb(0 101 145 / 0.18)`

**Dark theme**
- `background`: `#060e20`
- `foreground`: `#f3f8ff`
- `card`: `rgb(11 21 45 / 0.92)`
- `popover`: `rgb(11 21 45 / 0.88)`
- `primary`: `#34b5fa`
- `primary-foreground`: `#06243f`
- `secondary`: `rgb(12 33 66 / 0.9)`
- `secondary-foreground`: `#d3e4fe`
- `muted`: `rgb(20 38 72 / 0.92)`
- `muted-foreground`: `#98b1f2`
- `accent`: `rgb(18 41 77 / 0.88)`
- `accent-foreground`: `#f3f8ff`
- `destructive`: `#fe8983`
- `border`: `rgb(152 177 242 / 0.12)`
- `input`: `rgb(18 41 77 / 0.94)`
- `ring`: `rgb(52 181 250 / 0.22)`
- `chart-1`: `#34b5fa`
- `chart-2`: `#cee5fc`
- `chart-3`: `#506076`
- `chart-4`: `#aadaff`
- `chart-5`: `#d3e4fe`
- `sidebar`: `rgb(9 18 39 / 0.72)`
- `sidebar-foreground`: `#f3f8ff`
- `sidebar-primary`: `#34b5fa`
- `sidebar-primary-foreground`: `#06243f`
- `sidebar-accent`: `rgb(20 38 72 / 0.92)`
- `sidebar-accent-foreground`: `#f3f8ff`
- `sidebar-border`: `rgb(152 177 242 / 0.1)`
- `sidebar-ring`: `rgb(52 181 250 / 0.16)`

### Practical Rules

- Primary actions use the existing gradient treatment already defined in the shared `Button`.
- Secondary emphasis should use `secondary`, `muted`, or `accent` tones, not new custom blues.
- Destructive actions must use the shared destructive button styles and destructive validation states.
- Avoid introducing standalone hex values unless a screen truly needs a one-off semantic accent.

## Typography

The application uses a dual typography system:
- `font-display`: headings and high-emphasis titles
- `font-sans`: UI, forms, labels, tables, and body copy

### Hierarchy Rules

- Page titles should feel bold and editorial, typically `text-4xl` or `text-5xl` with tight tracking.
- Section titles should stay in the `text-2xl` to `text-3xl` range.
- Support text should remain compact and readable, usually `text-sm` or `text-base`.
- Small labels should use uppercase tracking patterns already present in the app such as `text-[0.7rem] font-semibold uppercase tracking-[0.26em]`.

## Layout And Spacing

### Page Structure

Default page composition should follow this order:
1. `Surface` wrapper for the main content section
2. `SurfaceHeader` for context, title, description, and primary action
3. Metrics or summary cards when useful
4. Main interaction area such as tables, forms, or dashboards

### Spacing Rules

- Prefer generous outer spacing: `mt-8`, `gap-6`, `gap-8`
- Use tighter spacing only inside compact controls or dense data areas
- Keep consistent card padding, usually `p-5`, `p-6`, or `p-8`
- Avoid mixing too many spacing scales in the same section

## Shape, Depth, And Motion

### Shape

- Rounded corners are part of the visual identity
- Large containers should feel soft and premium: `rounded-[1.6rem]` to `rounded-[2rem]`
- Inputs and controls should generally stay in the `rounded-xl` to `rounded-2xl` range

### Depth

- Use soft shadows already present in shared primitives
- Prefer layered surfaces over strong outlines
- If a border is needed, use low-contrast border tokens such as `border-border/60`

### Motion

- Motion should be subtle and purposeful
- Small hover lift, brightness adjustments, and soft transitions are preferred
- Avoid dramatic animation for business workflows

## Components

### Buttons

- Use the shared `Button` variants
- Primary CTA: `default`
- Secondary actions: `outline` or `secondary`
- Quiet utility actions: `ghost`
- Never create local button styles that duplicate shared variants

### Inputs

- Use shared `Input`
- Inputs should feel soft and integrated with the surface system
- Labels should be explicit and aligned with current uppercase micro-label patterns when used as section controls

### Tables

- Use `DataTable`
- Keep headers simple, readable, and consistent
- Avoid cramming excessive controls into table headers unless the interaction truly belongs to the column
- Put global controls above the table when they affect the whole dataset

### Pagination

- Pagination controls must always be aligned in a single row
- Keep the summary text, page-size selector, and navigation actions within the same horizontal band
- On smaller screens, prioritize horizontal wrapping only as a last resort; the default design intent is one continuous row
- Use compact controls so pagination does not visually overpower the main content
- The pagination row should sit directly below the table or list it controls and feel like part of the same data surface

### Dialogs

- Use existing dialog primitives and form wrappers
- Dialog copy should be direct and concise
- Primary action should remain obvious and singular
- The footer must remain visually inside the dialog content surface
- Dialog footers must not rely on negative margins or overflow tricks that make them appear detached from the modal body
- Use a subtle top divider and internal padding to separate footer actions from the dialog body

### Metrics

- Use compact cards to summarize counts or state when they help users orient quickly
- Metrics should not become decorative noise; only show them when they support decision-making

## Feature-Level Guidance

### Forms

- Keep labels explicit
- Prefer one clear submit action
- Validation must be visible, concise, and close to the field
- Field groups should be visually separated through spacing, not heavy dividers

### CRUD Screens

- Header: page context + primary create action
- Controls: global filters or utility controls above the main content area
- Content: a single dominant table or list
- Footer area: pagination and status summary

### Empty And Loading States

- Empty states should be calm, informative, and specific to the feature
- Loading states should mirror final layout structure using skeletons where appropriate
- Avoid generic “Nothing here” messaging

## Consistency Rules

Do:
- keep using the shared tokens and UI primitives
- maintain the atmospheric, editorial tone across new pages
- align new screens with the existing overview and roles pages
- document major visual changes in `.docs/CHANGELOG.md`

Do not:
- introduce generic default SaaS styling that clashes with the current look
- add harsh borders, tiny radii, or flat unlayered sections
- mix unrelated visual languages inside the same feature
- hardcode new design systems inside feature files without documenting the decision

## Implementation Checklist

Before shipping a new screen or major UI change, verify:
- `.docs/template` was reviewed when a base page or section template was needed
- the layout follows the existing surface-based composition
- typography matches the established hierarchy
- spacing is consistent with nearby screens
- controls use shared primitives
- colors come from the existing token system
- empty, loading, and error states fit the same visual language
