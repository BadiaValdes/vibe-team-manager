"use client";

import { Check, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { type Control, type UseFormReturn, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  FormControl,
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

type CollaboratorSelectorName = "roleIds" | "stackIds";

type CollaboratorMultiSelectFieldProps = {
  control: Control<CollaboratorFormValues>;
  form: UseFormReturn<CollaboratorFormValues>;
  label: string;
  name: CollaboratorSelectorName;
  options: CollaboratorRelatedOption[];
  searchLabel: string;
};

export function CollaboratorMultiSelectField({
  control,
  form,
  label,
  name,
  options,
  searchLabel,
}: CollaboratorMultiSelectFieldProps) {
  const [searchValue, setSearchValue] = useState("");
  const selectedIds = useWatch({ control, name }) ?? [];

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
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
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

            <div className="flex flex-wrap gap-2">
              {selectedIds.map((selectedId) => {
                const selectedOption = options.find((option) => option.id === selectedId);

                if (!selectedOption) {
                  return null;
                }

                return (
                  <Button
                    key={selectedId}
                    size="sm"
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      const nextIds = selectedIds.filter((id) => id !== selectedId);

                      field.onChange(nextIds);
                      void form.trigger(name);
                    }}
                  >
                    {selectedOption.name}
                    <X className="h-3.5 w-3.5" />
                  </Button>
                );
              })}
            </div>

            <div className="grid max-h-56 gap-2 overflow-y-auto rounded-2xl border border-border/60 bg-background/80 p-3">
              {filteredOptions.map((option) => {
                const isSelected = selectedIds.includes(option.id);

                return (
                  <Button
                    key={option.id}
                    aria-pressed={isSelected}
                    className="h-auto justify-start px-3 py-3 text-left"
                    size="sm"
                    type="button"
                    variant={isSelected ? "secondary" : "outline"}
                    onClick={() => {
                      const nextIds = isSelected
                        ? selectedIds.filter((id) => id !== option.id)
                        : [...selectedIds, option.id];

                      field.onChange(nextIds);
                      void form.trigger(name);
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
          <FormControl>
            <input type="hidden" value={selectedIds.join(",")} onChange={() => undefined} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
