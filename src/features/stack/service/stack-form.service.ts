import { z } from "zod";
import {
  STACK_DESCRIPTION_MAX_LENGTH,
  STACK_MIN_TECHNOLOGIES,
  STACK_NAME_MAX_LENGTH,
} from "@/features/stack/constants/stack.constants";
import type {
  StackFormValues,
  StackRecord,
} from "@/features/stack/types/stack.types";

function normalizeWhitespace(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function sanitizeStackText(value: string) {
  const withoutTags = value.replace(/<[^>]*>/g, " ");
  const withoutAngleBrackets = withoutTags.replace(/[<>]/g, "");

  return normalizeWhitespace(withoutAngleBrackets);
}

function sanitizeRequiredText(fieldName: "description" | "name") {
  return z
    .string()
    .transform((value) => sanitizeStackText(value))
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${fieldName === "name" ? "Name" : "Description"} is required.`,
        });
      }

      if (fieldName === "name" && value.length > STACK_NAME_MAX_LENGTH) {
        ctx.addIssue({
          code: z.ZodIssueCode.too_big,
          maximum: STACK_NAME_MAX_LENGTH,
          inclusive: true,
          message: `Name must be at most ${STACK_NAME_MAX_LENGTH} characters.`,
          origin: "string",
        });
      }

      if (fieldName === "description" && value.length > STACK_DESCRIPTION_MAX_LENGTH) {
        ctx.addIssue({
          code: z.ZodIssueCode.too_big,
          maximum: STACK_DESCRIPTION_MAX_LENGTH,
          inclusive: true,
          message: `Description must be at most ${STACK_DESCRIPTION_MAX_LENGTH} characters.`,
          origin: "string",
        });
      }

      if (fieldName === "name" && value.length > 0 && !/^[a-z0-9 ]+$/i.test(value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Name must be alphanumeric.",
        });
      }
    });
}

export function createStackFormSchema(): z.ZodType<StackFormValues> {
  return z.object({
    name: sanitizeRequiredText("name"),
    description: sanitizeRequiredText("description"),
    technologyIds: z.array(z.string()).superRefine((value, ctx) => {
      if (value.length < STACK_MIN_TECHNOLOGIES) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Select at least ${STACK_MIN_TECHNOLOGIES} technologies.`,
        });
      }
    }),
  });
}

export function getStackFormDefaultValues(stack?: StackRecord | null): StackFormValues {
  if (!stack) {
    return {
      name: "",
      description: "",
      technologyIds: [],
    };
  }

  return {
    name: stack.name,
    description: stack.description,
    technologyIds: stack.technologyIds,
  };
}
