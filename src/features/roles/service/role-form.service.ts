import { z } from "zod";
import {
  ROLE_DESCRIPTION_MAX_LENGTH,
  ROLE_NAME_MAX_LENGTH,
} from "@/features/roles/constants/role.constants";
import type { RoleFormValues, RoleRecord } from "@/features/roles/types/role.types";

function normalizeWhitespace(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function sanitizeRoleText(value: string) {
  const withoutTags = value.replace(/<[^>]*>/g, " ");
  const withoutAngleBrackets = withoutTags.replace(/[<>]/g, "");

  return normalizeWhitespace(withoutAngleBrackets);
}

export function normalizeRoleName(value: string) {
  return sanitizeRoleText(value).toLocaleLowerCase();
}

function sanitizeRoleField(fieldName: "description" | "name", maxLength: number) {
  return z
    .string()
    .transform((value) => sanitizeRoleText(value))
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `${fieldName === "name" ? "Name" : "Description"} is required.`,
        });
      }

      if (value.length > maxLength) {
        ctx.addIssue({
          code: z.ZodIssueCode.too_big,
          maximum: maxLength,
          inclusive: true,
          message: `${fieldName === "name" ? "Name" : "Description"} must be at most ${maxLength} characters.`,
          origin: "string",
        });
      }
    });
}

export function createRoleFormSchema(
  roles: RoleRecord[],
  editingRoleId?: string,
): z.ZodType<RoleFormValues> {
  return z
    .object({
      name: sanitizeRoleField("name", ROLE_NAME_MAX_LENGTH),
      description: sanitizeRoleField("description", ROLE_DESCRIPTION_MAX_LENGTH),
    })
    .superRefine((value, ctx) => {
      const normalizedName = normalizeRoleName(value.name);
      const hasDuplicate = roles.some(
        (role) => role.id !== editingRoleId && normalizeRoleName(role.name) === normalizedName,
      );

      if (hasDuplicate) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Role name must be unique.",
          path: ["name"],
        });
      }
    });
}

export function getRoleFormDefaultValues(role?: RoleRecord | null): RoleFormValues {
  if (!role) {
    return {
      name: "",
      description: "",
    };
  }

  return {
    name: role.name,
    description: role.description,
  };
}
