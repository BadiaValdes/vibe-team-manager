"use client";

import * as React from "react";
import type { DefaultValues, FieldValues, SubmitHandler } from "react-hook-form";
import type { z } from "zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DynamicFormFields,
  type FieldConfig,
  useDynamicFormController,
} from "@/components/ui/dynamic-form";
import { Form } from "@/components/ui/form";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type DynamicFormDialogProps<TValues extends FieldValues> = {
  cancelLabel?: string;
  defaultValues: DefaultValues<TValues>;
  description?: string;
  fields: FieldConfig<TValues>[];
  formClassName?: string;
  onOpenChange?: (open: boolean) => void;
  onSubmit: SubmitHandler<TValues> | ((values: TValues) => Promise<void>);
  open?: boolean;
  schema: z.ZodType<TValues>;
  submitLabel?: string;
  title: string;
  trigger?: React.ReactNode;
};

export function DynamicFormDialog<TValues extends FieldValues>({
  cancelLabel = "Cancel",
  defaultValues,
  description,
  fields,
  formClassName,
  onOpenChange,
  onSubmit,
  open,
  schema,
  submitLabel = "Submit",
  title,
  trigger,
}: DynamicFormDialogProps<TValues>) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open : internalOpen;

  const { form, values, visibleFields } = useDynamicFormController({
    defaultValues,
    fields,
    schema,
  });

  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(nextOpen);
      }

      if (!nextOpen) {
        form.reset(defaultValues);
      }

      onOpenChange?.(nextOpen);
    },
    [defaultValues, form, isControlled, onOpenChange],
  );

  const handleSubmit = form.handleSubmit(async (submittedValues) => {
    await onSubmit(submittedValues);
    handleOpenChange(false);
  });

  return (
    <Dialog open={currentOpen} onOpenChange={handleOpenChange}>
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}

      <DialogContent className="max-w-2xl p-0 sm:max-w-2xl" showCloseButton={false}>
        <Form {...form}>
          <form className="space-y-0" onSubmit={handleSubmit}>
            <div className="space-y-6 p-6">
              <DialogHeader className="space-y-2">
                <DialogTitle>{title}</DialogTitle>
                <DialogDescription className={description ? undefined : "sr-only"}>
                  {description ?? `${title} form dialog`}
                </DialogDescription>
              </DialogHeader>

              <DynamicFormFields
                fields={visibleFields}
                form={form}
                formClassName={cn("grid gap-5", formClassName)}
                values={values}
              />
            </div>

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  {cancelLabel}
                </Button>
              </DialogClose>
              <Button
                disabled={!form.formState.isValid || form.formState.isSubmitting}
                type="submit"
              >
                {submitLabel}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
