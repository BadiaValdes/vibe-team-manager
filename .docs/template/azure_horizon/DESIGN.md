# Design System Strategy: The Atmospheric Workspace

## 1. Overview & Creative North Star
This design system moves beyond the generic "SaaS Dashboard" to embrace a Creative North Star we call **"The Ethereal Ledger."** 

In a world of cluttered, line-heavy management tools, we create clarity through **Atmospheric Depth**. By removing traditional 1px borders and rigid grids, we treat the dashboard as a workspace of light and air. We leverage intentional asymmetry—placing high-action items in expansive white space—and use a high-contrast typography scale to create an editorial feel. The result is a team management experience that feels less like a spreadsheet and more like a high-end digital atelier.

---

## 2. Colors & Surface Architecture
The palette is rooted in a professional light blue (`primary: #006591`), but its soul lies in the sophisticated layering of neutral surfaces.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to define sections. Layout boundaries must be established solely through background shifts.
- To separate a sidebar from a main feed, use `surface-container-low` against a `background` base.
- To highlight a data cell, use a `surface-container-high` hover state rather than an outline.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper or frosted glass. Use the `surface-container` tiers to create organic depth:
- **Base Level:** `surface` (#faf8ff) for the main canvas.
- **Mid Level:** `surface-container-low` (#f2f3ff) for secondary navigation or utility panels.
- **Floating Level:** `surface-container-lowest` (#ffffff) for primary content cards. This "reverse-lift" (white on off-white) creates a premium, clean aesthetic.

### The "Glass & Gradient" Rule
To escape the "flat" look, use Glassmorphism for floating overlays (Modals, Tooltips, Popovers). Use the `primary` token at 5% opacity with a `backdrop-blur-xl` to allow the background hues to bleed through. For primary CTAs, apply a subtle linear gradient from `primary` (#006591) to `primary_dim` (#00587f) to give buttons a "weighted," tactile quality.

---

## 3. Typography: The Editorial Voice
We use a dual-typeface system to balance authority with utility.

- **Display & Headlines (Manrope):** Chosen for its geometric modernism. Use `display-lg` (3.5rem) with negative letter-spacing (-0.02em) for "Big Number" analytics. Headlines should be `on_surface` to command attention.
- **UI & Data (Inter):** High-readability sans-serif for the "work" of the dashboard. `body-md` (0.875rem) is our standard for table data to maximize information density without sacrificing clarity.
- **The Label Strategy:** Use `label-sm` (uppercase, tracked out +10%) for table headers. This provides a clear structural anchor for columns without needing heavy lines.

---

## 4. Elevation & Depth
Hierarchy is achieved through **Tonal Layering** rather than shadows.

- **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` background. This creates a "soft lift" that feels architectural rather than digital.
- **Ambient Shadows:** For floating elements (like User Profile menus), use a "tinted shadow." Instead of black, use `on_surface` at 6% opacity with a 40px blur. This mimics how light interacts with blue-tinted glass.
- **The Ghost Border Fallback:** If a divider is strictly necessary for accessibility, use `outline-variant` at **10% opacity**. It should be felt, not seen.

---

## 5. Components

### Action Buttons
- **Primary:** Gradient from `primary` to `primary_dim`. `rounded-md` (0.375rem). Text: `on_primary`.
- **Secondary:** `surface-container-highest` background with `on_surface` text. No border.
- **Tertiary:** Ghost style. `on_primary_container` text. Subtle `surface-variant` background on hover.

### Data Tables (The "Fluid Grid")
- **Header:** `label-md` in `on_surface_variant`. 
- **Rows:** No horizontal lines. Use `py-4` (1rem) spacing between rows. 
- **Selection:** Use a `surface-container-high` background tint for selected rows.

### Avatars & Status Badges
- **Avatars:** Always `rounded-full`. Use a `primary-container` ring (2px) for "Active" status.
- **Status Badges:** Avoid heavy fills. Use `secondary-container` for backgrounds and `on-secondary-container` for text. For "Alert" states, use `error-container` (#fe8983) with `on-error-container` text.

### Input Fields
- **Default:** `surface-container-highest` background. No border.
- **Focus:** Transition background to `surface-container-lowest` and apply a 2px `surface-tint` glow.
- **Typography:** Labels use `label-md` in `on_surface_variant`.

---

## 6. Do's and Don'ts

### Do:
- **Use White Space as a Separator:** Use `spacing-8` (2rem) or `spacing-12` (3rem) between major sections to let the eye breathe.
- **Embrace Asymmetry:** Align high-level stats to the left and action buttons to the far right, leaving a wide "void" in the center to emphasize the minimalist aesthetic.
- **Use Material Tones:** Always pull from the provided `on_surface_variant` for secondary text to ensure the blue-tinted harmony is maintained.

### Don't:
- **No 100% Black:** Never use `#000000`. Use `inverse_surface` (#060e20) for dark elements.
- **No Sharp Corners:** Avoid `rounded-none`. Everything should have at least a `sm` (0.125rem) or `md` (0.375rem) radius to feel approachable.
- **No Rigid Dividers:** Do not put 1px lines between list items. Use the spacing scale (`py-3`) and background shifts to separate thoughts.