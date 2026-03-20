# User CRUD Frontend Specification

## Overview

This document specifies the frontend implementation for the User CRUD feature in the Team Manager application. The feature enables users to manage team members with their personal information, roles, and technical skills.

## User Entity

### Data Model

| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `id` | UUID | Yes (auto-generated) | Valid UUID format | Unique identifier |
| `nombre` | string | Yes | 1-100 chars, no SQL injection | Full name |
| `edad` | number | Yes | Integer, range 1-100 | Age in years |
| `correo` | string | Yes | Valid email format | Email address |
| `user` | string | Auto-derived | Derived from email | Email prefix (before @) |
| `fechaVinculacion` | date | Yes | Cannot be future date | Join date |
| `roles` | string[] | Yes | Non-empty array | List of roles |
| `tecnologias` | string[] | Yes | Non-empty array | List of mastered technologies |

## Functional Requirements

### FR-1: List Users

**Description:** Display all users in a table view with pagination support.

**Acceptance Criteria:**
- All user fields visible except `id`
- Table columns: nombre, edad, correo, user, fechaVinculacion, roles, tecnologias, actions
- Empty state message when no users exist
- Loading state during data fetch

**Edge Cases:**
- Empty user list shows friendly message
- Long text in roles/tecnologias truncated with tooltip

### FR-2: Create User

**Description:** Create new users via modal dialog with form validation.

**Acceptance Criteria:**
- Modal opens from "Add User" button
- Form fields for all required data
- Real-time validation feedback
- Success toast on creation
- Modal closes on success

**Validation Rules:**
- `nombre`: Required, 1-100 chars, alphanumeric + spaces, SQL injection sanitization
- `edad`: Required, integer 1-100
- `correo`: Required, valid email format, SQL injection sanitization
- `fechaVinculacion`: Required, cannot be future date
- `roles`: Required, at least one role
- `tecnologias`: Required, at least one technology

**Edge Cases:**
- Nombre > 100 chars: Show error, prevent submission
- Edad > 100 or < 0: Show error, prevent submission
- Future fechaVinculacion: Show error, prevent submission
- SQL injection attempt: Sanitize input, show warning

### FR-3: Edit User

**Description:** Modify existing user data via modal dialog.

**Acceptance Criteria:**
- Edit action button per row
- Modal pre-populated with current values
- Same validation as create
- Success toast on update
- Modal closes on success

### FR-4: Delete User

**Description:** Remove users with confirmation dialog.

**Acceptance Criteria:**
- Delete action button per row
- Confirmation dialog before deletion
- "Cancel" button aborts deletion
- "Delete" button confirms deletion
- Success toast on deletion
- Row removed from table

**Edge Cases:**
- Cancel/Close button prevents deletion
- Delete button proceeds with deletion

### FR-5: Filter Users

**Description:** Filter table by any combination of fields.

**Acceptance Criteria:**
- Individual filter inputs per column
- Combined filtering across multiple columns
- Clear all filters option
- Filter state persists during session
- Results update in real-time

**Filter Types:**
- `nombre`: Text contains
- `edad`: Range (min-max)
- `correo`: Text contains
- `user`: Text contains
- `fechaVinculacion`: Date range
- `roles`: Multi-select
- `tecnologias`: Multi-select

## Non-Functional Requirements

### NFR-1: Security

- Sanitize all user inputs to prevent SQL injection and XSS
- Use Zod schemas for client-side validation
- Never expose internal IDs in URLs without authorization checks

### NFR-2: Performance

- Virtualize table for large datasets (>100 rows)
- Debounce filter inputs (300ms)
- Lazy load modal content

### NFR-3: Accessibility

- WCAG 2.1 AA compliance
- Keyboard navigation for modal
- Screen reader announcements for actions
- Focus trap in modal dialogs

### NFR-4: Maintainability

- Follow project architecture (features/user-management/)
- Separate business logic from UI
- Unit test coverage ≥80%

## Technical Implementation

### Component Structure

```
features/user-management/
├── controller/
│   └── user-controller.ts        # Data orchestration
├── service/
│   └── user-service.ts           # Mock data service (frontend CRUD)
├── ui/
│   ├── user-table.tsx            # Main table component
│   ├── user-table-columns.tsx    # Column definitions
│   ├── user-modal.tsx            # Create/Edit modal
│   ├── user-form.tsx             # Form component
│   ├── delete-confirmation-dialog.tsx
│   └── user-filters.tsx          # Filter components
├── hooks/
│   └── use-users.ts              # User state management
├── constants/
│   └── user-validation.ts        # Validation schemas
├── types/
│   └── user.ts                   # TypeScript types
└── tests/
    ├── user-controller.test.ts
    ├── user-form.test.ts
    └── user-table.test.ts
```

### State Management

Using Zustand for user state:

```typescript
interface UserStore {
  users: User[];
  filters: UserFilters;
  setUsers: (users: User[]) => void;
  addUser: (user: CreateUserData) => void;
  updateUser: (id: string, data: UpdateUserData) => void;
  deleteUser: (id: string) => void;
  setFilters: (filters: UserFilters) => void;
  clearFilters: () => void;
}
```

### Validation Schema (Zod)

```typescript
const userSchema = z.object({
  nombre: z.string()
    .min(1, "Nombre es requerido")
    .max(100, "Nombre no puede exceder 100 caracteres")
    .regex(/^[a-zA-Z\sñáéíóúÁÉÍÓÚ]+$/, "Nombre solo permite letras y espacios"),

  edad: z.number()
    .int("Edad debe ser un número entero")
    .min(1, "Edad debe ser mayor a 0")
    .max(100, "Edad no puede exceder 100 años"),

  correo: z.string()
    .min(1, "Correo es requerido")
    .email("Formato de correo inválido")
    .refine(val => !hasSQLInjection(val), "Correo contiene caracteres inválidos"),

  fechaVinculacion: z.string()
    .min(1, "Fecha de vinculación es requerida")
    .refine(val => new Date(val) <= new Date(),
      "Fecha no puede ser futura"),

  roles: z.array(z.string())
    .min(1, "Al menos un rol es requerido"),

  tecnologias: z.array(z.string())
    .min(1, "Al menos una tecnología es requerida"),
});
```

### SQL Injection Prevention

```typescript
const hasSQLInjection = (input: string): boolean => {
  const sqlPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER)\b)/i,
    /(--|;|\/\*|\*\/)/,
    /(\b(OR|AND)\b\s+\d+\s*=\s*\d+)/i,
    /('|")\s*(OR|AND)\s*('|")/i,
  ];
  return sqlPatterns.some(pattern => pattern.test(input));
};

const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .trim();
};
```

## UI/UX Specifications

### Table Design

- Use shadcn/ui Table component
- Sortable columns (nombre, edad, fechaVinculacion)
- Actions column with Edit and Delete buttons
- Responsive: horizontal scroll on mobile

### Modal Design

- Use shadcn/ui Dialog component
- Form with React Hook Form integration
- Submit button disabled until form valid
- Loading state during submission

### Confirmation Dialog

- Use shadcn/ui AlertDialog component
- Destructive action styling
- Clear cancel and confirm buttons

### Filter Design

- Collapsible filter panel
- Text inputs for string fields
- Number inputs for edad
- Date pickers for fechas
- Multi-select dropdowns for roles/tecnologias

## Error Handling

| Scenario | User Message | Action |
|----------|--------------|--------|
| Invalid form | Highlight fields with error messages | Prevent submission |
| SQL injection detected | "El campo contiene caracteres no permitidos" | Clear field, show warning |
| Delete confirmation cancelled | None | Keep user in list |
| Empty filter results | "No se encontraron usuarios" | Show empty state |

## Test Strategy

### Unit Tests

- Form validation for all fields
- Edge cases (boundary values)
- SQL injection detection
- Filter logic combinations

### Integration Tests

- Create → List → Edit → Delete flow
- Filter application and clearing
- Modal open/close behavior

### E2E Tests (Future)

- Complete user journey
- Keyboard navigation
- Screen reader compatibility

## Dependencies

- `zod` - Validation schema
- `react-hook-form` - Form management
- `@/components/ui/*` - shadcn/ui primitives
- `zustand` - State management

## Acceptance Criteria Checklist

- [ ] List all users with correct data display (except ID)
- [ ] Create user modal with all validations working
- [ ] Required field validation prevents submission
- [ ] Type validation (edad as integer, email format)
- [ ] Nombre max 100 chars enforced
- [ ] Edad range 1-100 enforced
- [ ] FechaVinculacion future date blocked
- [ ] SQL injection sanitization implemented
- [ ] Delete confirmation dialog with Cancel/Delete options
- [ ] Cancel button prevents deletion
- [ ] Delete button proceeds with deletion
- [ ] Individual column filters working
- [ ] Combined filters working
- [ ] Clear filters option available
