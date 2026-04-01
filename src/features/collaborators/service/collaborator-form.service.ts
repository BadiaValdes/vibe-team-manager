import { z } from "zod";
import {
  COLLABORATOR_DEFAULT_MIN_AGE,
  COLLABORATOR_MIN_AGE_ENV_KEY,
  COLLABORATOR_NAME_MAX_LENGTH,
} from "@/features/collaborators/constants/collaborator.constants";
import type {
  CollaboratorFormValues,
  CollaboratorRecord,
  CollaboratorTechnologyAssignmentFormValue,
} from "@/features/collaborators/types/collaborator.types";

function normalizeWhitespace(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function sanitizeCollaboratorText(value: string) {
  const withoutTags = value.replace(/<[^>]*>/g, " ");
  const withoutAngleBrackets = withoutTags.replace(/[<>]/g, "");

  return normalizeWhitespace(withoutAngleBrackets);
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return (
    parsedDate.getUTCFullYear() === year
    && parsedDate.getUTCMonth() === month - 1
    && parsedDate.getUTCDate() === day
  );
}

function isWholeNumber(value: string) {
  return /^\d+$/.test(value);
}

function sanitizeRequiredText(fieldName: "country" | "email" | "name" | "phone") {
  return z
    .string()
    .transform((value) => sanitizeCollaboratorText(value))
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${
            fieldName === "name"
              ? "Name"
              : fieldName === "email"
                ? "Email"
                : fieldName === "phone"
                  ? "Phone"
                  : "Country"
          } is required.`,
        });
      }

      if (fieldName === "name" && value.length > COLLABORATOR_NAME_MAX_LENGTH) {
        ctx.addIssue({
          code: z.ZodIssueCode.too_big,
          maximum: COLLABORATOR_NAME_MAX_LENGTH,
          inclusive: true,
          message: `Name must be at most ${COLLABORATOR_NAME_MAX_LENGTH} characters.`,
          origin: "string",
        });
      }

      if (fieldName === "email" && value.length > 0) {
        const emailSchema = z.string().email();
        const isValidEmail = emailSchema.safeParse(value).success;

        if (!isValidEmail) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Email must be valid.",
          });
        }
      }
    });
}

function sanitizeOptionalText() {
  return z.string().transform((value) => sanitizeCollaboratorText(value));
}

function sanitizeTechnologyLevel() {
  return z
    .string()
    .transform((value) => value.trim())
    .superRefine((value, ctx) => {
      if (!isWholeNumber(value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Technology level must be a whole number.",
        });
        return;
      }

      const parsedLevel = Number(value);

      if (parsedLevel < 0 || parsedLevel > 5) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Technology level must be between 0 and 5.",
        });
      }
    });
}

function sanitizeTechnologyAssignments() {
  return z
    .array(
      z.object({
        technologyId: z.string().trim().min(1, "Technology is required."),
        level: sanitizeTechnologyLevel(),
      }),
    )
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Select at least 1 technology.",
        });
      }
    });
}

function sanitizeDateField(currentDate: Date) {
  return z
    .string()
    .transform((value) => value.trim())
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Created date is required.",
        });
        return;
      }

      if (!isValidDate(value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Created date must be a valid date.",
        });
        return;
      }

      if (value > currentDate.toISOString().slice(0, 10)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Created date cannot be in the future.",
        });
      }
    });
}

function sanitizeAgeField(minimumAge: number) {
  return z
    .string()
    .transform((value) => value.trim())
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Age is required.",
        });
        return;
      }

      if (!isWholeNumber(value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Age must be a whole number.",
        });
        return;
      }

      if (Number(value) < minimumAge) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Age must be at least ${minimumAge}.`,
        });
      }
    });
}

function sanitizeExperienceField() {
  return z
    .string()
    .transform((value) => value.trim())
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Years of experience is required.",
        });
        return;
      }

      if (!isWholeNumber(value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Years of experience must be a whole number.",
        });
        return;
      }

      if (Number(value) < 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Years of experience must be at least 0.",
        });
      }
    });
}

function sanitizeRequiredAssignment(label: "roles" | "stacks" | "technologies") {
  return z.array(z.string()).superRefine((value, ctx) => {
    if (value.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Select at least 1 ${label.slice(0, -1)}.`,
      });
    }
  });
}

export function getCollaboratorMinimumAge() {
  const rawValue = process.env[COLLABORATOR_MIN_AGE_ENV_KEY];
  const parsedValue = Number(rawValue);

  if (!rawValue || Number.isNaN(parsedValue) || parsedValue < 0) {
    return COLLABORATOR_DEFAULT_MIN_AGE;
  }

  return parsedValue;
}

export function createCollaboratorFormSchema(
  currentDate = new Date(),
  minimumAge = getCollaboratorMinimumAge(),
): z.ZodType<CollaboratorFormValues> {
  return z.object({
    name: sanitizeRequiredText("name"),
    description: sanitizeOptionalText(),
    email: sanitizeRequiredText("email"),
    phone: sanitizeRequiredText("phone"),
    country: sanitizeRequiredText("country"),
    age: sanitizeAgeField(minimumAge),
    createdAt: sanitizeDateField(currentDate),
    yearsOfExperience: sanitizeExperienceField(),
    technologyAssignments: sanitizeTechnologyAssignments(),
    stackIds: sanitizeRequiredAssignment("stacks"),
    roleIds: sanitizeRequiredAssignment("roles"),
  });
}

export function getCollaboratorFormDefaultValues(
  collaborator?: CollaboratorRecord | null,
): CollaboratorFormValues {
  if (!collaborator) {
    return {
      name: "",
      description: "",
      phone: "",
      country: "",
      age: "",
      email: "",
      createdAt: "",
      yearsOfExperience: "",
      technologyAssignments: [],
      stackIds: [],
      roleIds: [],
    };
  }

  return {
    name: collaborator.name,
    description: collaborator.description,
    phone: collaborator.phone,
    country: collaborator.country,
    age: `${collaborator.age}`,
    email: collaborator.email,
    createdAt: collaborator.createdAt,
    yearsOfExperience: `${collaborator.yearsOfExperience}`,
    technologyAssignments: collaborator.technologyAssignments.map((assignment) => ({
      technologyId: assignment.technologyId,
      level: `${assignment.level}`,
    })),
    stackIds: collaborator.stackIds,
    roleIds: collaborator.roleIds,
  };
}

export function mapTechnologyAssignmentsToRecord(
  assignments: CollaboratorTechnologyAssignmentFormValue[],
) {
  return assignments.map((assignment) => ({
    technologyId: assignment.technologyId,
    level: Number(assignment.level),
  }));
}
