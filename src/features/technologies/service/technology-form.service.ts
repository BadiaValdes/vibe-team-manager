import { z } from "zod";
import { TECHNOLOGY_DESCRIPTION_MAX_LENGTH } from "@/features/technologies/constants/technology.constants";
import type {
  TechnologyFormValues,
  TechnologyRecord,
} from "@/features/technologies/types/technology.types";

function normalizeWhitespace(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function sanitizeTechnologyText(value: string) {
  const withoutTags = value.replace(/<[^>]*>/g, " ");
  const withoutAngleBrackets = withoutTags.replace(/[<>]/g, "");

  return normalizeWhitespace(withoutAngleBrackets);
}

export function normalizeTechnologyName(value: string) {
  return sanitizeTechnologyText(value).toLocaleLowerCase();
}

function isValidLaunchDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  return (
    parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month - 1 &&
    parsedDate.getUTCDate() === day
  );
}

function sanitizeRequiredText(fieldName: "description" | "name") {
  return z
    .string()
    .transform((value) => sanitizeTechnologyText(value))
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${fieldName === "name" ? "Name" : "Description"} is required.`,
        });
      }

      if (
        fieldName === "description" &&
        value.length > TECHNOLOGY_DESCRIPTION_MAX_LENGTH
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.too_big,
          maximum: TECHNOLOGY_DESCRIPTION_MAX_LENGTH,
          inclusive: true,
          message: `Description must be at most ${TECHNOLOGY_DESCRIPTION_MAX_LENGTH} characters.`,
          origin: "string",
        });
      }
    });
}

function sanitizeLaunchDateField(currentDate: Date) {
  return z
    .string()
    .transform((value) => value.trim())
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        return;
      }

      if (!isValidLaunchDate(value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Launch date must be a valid date.",
        });
        return;
      }

      const currentDateValue = currentDate.toISOString().slice(0, 10);

      if (value > currentDateValue) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Launch date cannot be in the future.",
        });
      }
    });
}

export function createTechnologyFormSchema(
  technologies: TechnologyRecord[],
  editingTechnologyId?: string,
  currentDate = new Date(),
): z.ZodType<TechnologyFormValues> {
  return z
    .object({
      name: sanitizeRequiredText("name"),
      description: sanitizeRequiredText("description"),
      launchDate: sanitizeLaunchDateField(currentDate),
    })
    .superRefine((value, ctx) => {
      const normalizedName = normalizeTechnologyName(value.name);
      const hasDuplicate = technologies.some(
        (technology) =>
          technology.id !== editingTechnologyId &&
          normalizeTechnologyName(technology.name) === normalizedName,
      );

      if (hasDuplicate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Technology name must be unique.",
          path: ["name"],
        });
      }
    });
}

export function getTechnologyFormDefaultValues(
  technology?: TechnologyRecord | null,
): TechnologyFormValues {
  if (!technology) {
    return {
      name: "",
      description: "",
      launchDate: "",
    };
  }

  return {
    name: technology.name,
    description: technology.description,
    launchDate: technology.launchDate ?? "",
  };
}
