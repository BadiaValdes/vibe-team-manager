"use client";

import type { z } from "zod";
import { DynamicFormDialog } from "@/components/ui/dynamic-form-dialog";
import type { FieldConfig } from "@/components/ui/dynamic-form";
import type { RoleFormValues } from "@/features/roles/types/role.types";

type RoleFormDialogProps = {
  defaultValues: RoleFormValues;
  description: string;
  fields: FieldConfig<RoleFormValues>[];
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: RoleFormValues) => Promise<void>;
  open: boolean;
  schema: z.ZodType<RoleFormValues>;
  submitLabel: string;
  title: string;
};

export function RoleFormDialog({
  defaultValues,
  description,
  fields,
  onOpenChange,
  onSubmit,
  open,
  schema,
  submitLabel,
  title,
}: RoleFormDialogProps) {
  return (
    <DynamicFormDialog
      key={`${title}-${defaultValues.name}-${defaultValues.description}`}
      defaultValues={defaultValues}
      description={description}
      fields={fields}
      formClassName="grid-cols-1"
      onOpenChange={onOpenChange}
      onSubmit={onSubmit}
      open={open}
      schema={schema}
      submitLabel={submitLabel}
      title={title}
    />
  );
}
