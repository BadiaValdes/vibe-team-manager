"use client";

import { Check, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { type Control, type UseFormReturn, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type {
  CollaboratorFormValues,
  CollaboratorRelatedOption,
} from "@/features/collaborators/types/collaborator.types";

type CollaboratorTechnologyLevelFieldProps = {
  control: Control<CollaboratorFormValues>;
  form: UseFormReturn<CollaboratorFormValues>;
  options: CollaboratorRelatedOption[];
  searchLabel: string;
};

export function CollaboratorTechnologyLevelField({
  control,
  form,
  options,
  searchLabel,
}: CollaboratorTechnologyLevelFieldProps) {
  const [searchValue, setSearchValue] = useState("");
  const selectedAssignments = useWatch({ control, name: "technologyAssignments" }) ?? [];

  const filteredOptions = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLocaleLowerCase();

    return options.filter((option) => {
      if (!normalizedSearch) {
        return true;
      }

      return (
        option.name.toLocaleLowerCase().includes(normalizedSearch)
        || option.description.toLocaleLowerCase().includes(normalizedSearch)
      );
    });
  }, [options, searchValue]);

  return (
    <FormField
      control={control}
      name="technologyAssignments"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Technologies</FormLabel>
          <div className="space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                aria-label={searchLabel}
                className="pl-10"
                placeholder={searchLabel}
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
              />
            </div>

            <div className="grid gap-3">
              {selectedAssignments.map((assignment, index) => {
                const selectedOption = options.find(
                  (option) => option.id === assignment.technologyId,
                );

                if (!selectedOption) {
                  return null;
                }

                return (
                  <div
                    key={assignment.technologyId}
                    className="rounded-2xl border border-border/60 bg-background/80 p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground">{selectedOption.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {selectedOption.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="space-y-1">
                          <label
                            className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground"
                            htmlFor={`technology-level-${assignment.technologyId}`}
                          >
                            Level
                          </label>
                          <select
                            id={`technology-level-${assignment.technologyId}`}
                            aria-label={`Level for ${selectedOption.name}`}
                            className="flex h-9 min-w-24 rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/30"
                            value={assignment.level}
                            onChange={(event) => {
                              const nextAssignments = selectedAssignments.map((item, itemIndex) =>
                                itemIndex === index
                                  ? { ...item, level: event.target.value }
                                  : item,
                              );

                              field.onChange(nextAssignments);
                              void form.trigger("technologyAssignments");
                            }}
                          >
                            {[0, 1, 2, 3, 4, 5].map((level) => (
                              <option key={level} value={String(level)}>
                                {level}
                              </option>
                            ))}
                          </select>
                        </div>

                        <Button
                          size="icon-sm"
                          type="button"
                          variant="ghost"
                          onClick={() => {
                            const nextAssignments = selectedAssignments.filter(
                              (_, itemIndex) => itemIndex !== index,
                            );

                            field.onChange(nextAssignments);
                            void form.trigger("technologyAssignments");
                          }}
                        >
                          <X className="h-4 w-4" />
                          <span className="sr-only">Remove {selectedOption.name}</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid max-h-56 gap-2 overflow-y-auto rounded-2xl border border-border/60 bg-background/80 p-3">
              {filteredOptions.map((option) => {
                const isSelected = selectedAssignments.some(
                  (assignment) => assignment.technologyId === option.id,
                );

                return (
                  <Button
                    key={option.id}
                    aria-pressed={isSelected}
                    className="h-auto justify-start px-3 py-3 text-left"
                    size="sm"
                    type="button"
                    variant={isSelected ? "secondary" : "outline"}
                    onClick={() => {
                      const nextAssignments = isSelected
                        ? selectedAssignments.filter(
                            (assignment) => assignment.technologyId !== option.id,
                          )
                        : [
                            ...selectedAssignments,
                            {
                              technologyId: option.id,
                              level: "0",
                            },
                          ];

                      field.onChange(nextAssignments);
                      void form.trigger("technologyAssignments");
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
  );
}
