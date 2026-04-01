"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type {
  StackFormValues,
  StackTechnologyOption,
} from "@/features/stack/types/stack.types";

type StackFormDialogProps = {
  defaultValues: StackFormValues;
  description: string;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: StackFormValues) => Promise<void>;
  open: boolean;
  schema: z.ZodType<StackFormValues>;
  submitLabel: string;
  technologyOptions: StackTechnologyOption[];
  title: string;
};

export function StackFormDialog({
  defaultValues,
  description,
  onOpenChange,
  onSubmit,
  open,
  schema,
  submitLabel,
  technologyOptions,
  title,
}: StackFormDialogProps) {
  const [searchValue, setSearchValue] = useState("");
  const form = useForm<StackFormValues>({
    defaultValues,
    mode: "onChange",
    resolver: zodResolver(schema),
  });

  const selectedTechnologyIds =
    useWatch({
      control: form.control,
      name: "technologyIds",
    }) ?? [];
  const filteredOptions = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLocaleLowerCase();

    return technologyOptions.filter((option) => {
      if (!normalizedSearch) {
        return true;
      }

      return (
        option.name.toLocaleLowerCase().includes(normalizedSearch) ||
        option.description.toLocaleLowerCase().includes(normalizedSearch)
      );
    });
  }, [searchValue, technologyOptions]);

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      form.reset(defaultValues);
      setSearchValue("");
    }

    onOpenChange(nextOpen);
  }

  async function handleSubmit(values: StackFormValues) {
    await onSubmit(values);
    setSearchValue("");
    form.reset(defaultValues);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-3xl p-0 sm:max-w-3xl" showCloseButton={false}>
        <Form {...form}>
          <form className="space-y-0" onSubmit={form.handleSubmit(handleSubmit)}>
            <div className="space-y-6 p-6">
              <DialogHeader className="space-y-2">
                <DialogTitle>{title}</DialogTitle>
                <DialogDescription>{description}</DialogDescription>
              </DialogHeader>

              <div className="grid gap-5">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. MERN" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <textarea
                          className="min-h-28 w-full rounded-2xl border border-transparent bg-input px-3.5 py-3 text-sm text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] outline-none transition-all focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/60 disabled:opacity-50 dark:bg-input/30 dark:disabled:bg-input/80"
                          placeholder="Summarize what this stack is used for."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="technologyIds"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Technologies</FormLabel>
                      <div className="space-y-4">
                        <div className="relative">
                          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            aria-label="Search technologies"
                            className="pl-10"
                            placeholder="Search technologies"
                            type="search"
                            value={searchValue}
                            onChange={(event) => setSearchValue(event.target.value)}
                          />
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {selectedTechnologyIds.map((technologyId) => {
                            const selectedTechnology = technologyOptions.find(
                              (option) => option.id === technologyId,
                            );

                            if (!selectedTechnology) {
                              return null;
                            }

                            return (
                              <Button
                                key={technologyId}
                                size="sm"
                                type="button"
                                variant="secondary"
                                onClick={() => {
                                  const nextTechnologyIds = selectedTechnologyIds.filter(
                                    (id) => id !== technologyId,
                                  );

                                  field.onChange(nextTechnologyIds);
                                  void form.trigger("technologyIds");
                                }}
                              >
                                {selectedTechnology.name}
                                <X className="h-3.5 w-3.5" />
                              </Button>
                            );
                          })}
                        </div>

                        <div className="grid max-h-64 gap-2 overflow-y-auto rounded-2xl border border-border/60 bg-background/80 p-3">
                          {filteredOptions.map((option) => {
                            const isSelected = selectedTechnologyIds.includes(option.id);

                            return (
                              <Button
                                key={option.id}
                                aria-pressed={isSelected}
                                className="h-auto justify-start px-3 py-3 text-left"
                                size="sm"
                                type="button"
                                variant={isSelected ? "secondary" : "outline"}
                                onClick={() => {
                                  const nextTechnologyIds = isSelected
                                    ? selectedTechnologyIds.filter((id) => id !== option.id)
                                    : [...selectedTechnologyIds, option.id];

                                  field.onChange(nextTechnologyIds);
                                  void form.trigger("technologyIds");

                                  if (isSelected) {
                                    return;
                                  }
                                }}
                              >
                                <span className="flex min-w-0 flex-1 items-start gap-3">
                                  {isSelected ? <Check className="mt-0.5 h-4 w-4 shrink-0" /> : null}
                                  <span className="min-w-0">
                                    <span className="block font-semibold text-foreground">
                                      {option.name}
                                    </span>
                                    <span className="block whitespace-normal text-xs text-muted-foreground">
                                      {option.description}
                                    </span>
                                  </span>
                                </span>
                              </Button>
                            );
                          })}
                        </div>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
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
