"use client";

import type { z } from "zod";
import { DynamicFormDialog } from "@/components/ui/dynamic-form-dialog";
import type { FieldConfig } from "@/components/ui/dynamic-form";
import type { TechnologyFormValues } from "@/features/technologies/types/technology.types";

type TechnologyFormDialogProps = {
  defaultValues: TechnologyFormValues;
  description: string;
  fields: FieldConfig<TechnologyFormValues>[];
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: TechnologyFormValues) => Promise<void>;
  open: boolean;
  schema: z.ZodType<TechnologyFormValues>;
  submitLabel: string;
  title: string;
};

export function TechnologyFormDialog({
  defaultValues,
  description,
  fields,
  onOpenChange,
  onSubmit,
  open,
  schema,
  submitLabel,
  title,
}: TechnologyFormDialogProps) {
  return (
    <DynamicFormDialog
      key={`${title}-${defaultValues.name}-${defaultValues.launchDate}`}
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
