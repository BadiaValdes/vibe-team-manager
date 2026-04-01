"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ChevronDown, LoaderCircle, Search } from "lucide-react";
import * as React from "react";
import type {
  ControllerRenderProps,
  DefaultValues,
  FieldPath,
  FieldValues,
  Resolver,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

type FieldOptionValue = string | boolean | number;

type FieldOption = {
  label: string;
  value: FieldOptionValue;
};

type ComboboxItem = {
  label: string;
  value: string;
};

type VisiblePredicate<TValues extends FieldValues> = (values: TValues) => boolean;
type DisabledPredicate<TValues extends FieldValues> = boolean | ((values: TValues) => boolean);

export type FieldConfig<TValues extends FieldValues = FieldValues> = {
  name: FieldPath<TValues>;
  label?: string;
  type?:
    | "text"
    | "date"
    | "select"
    | "selectSearchable"
    | "multiselect"
    | "number"
    | "combobox";
  options?: FieldOption[];
  placeholder?: string;
  disabled?: DisabledPredicate<TValues>;
  visible?: VisiblePredicate<TValues>;
  maxSelections?: number;
  minSelections?: number;
  min?: number;
  max?: number;
  inputMode?: "none" | "decimal" | "url" | "search" | "tel" | "email" | "numeric";
  formatOnBlur?: (value: string) => string | undefined;
  formatOnInput?: (value: string) => string;
  formatOnInputMaxLength?: number;
  comboboxOptions?: {
    items?: ComboboxItem[];
    searchPlaceholder?: string;
    emptyMessage?: string;
    loadingMessage?: string;
    searchingMessage?: string;
    loadMore?: (
      page: number,
      searchTerm?: string,
      pageSize?: number,
    ) => Promise<ComboboxItem[]>;
    page?: number;
    totalPages?: number;
    hasMore?: boolean;
    isLoading?: boolean;
    isSearching?: boolean;
    disabled?: boolean;
    pageSize?: number;
    displayValue?: (item: ComboboxItem) => string;
    getValue?: (item: ComboboxItem) => string;
  };
};

type DynamicFormProps<TValues extends FieldValues> = {
  className?: string;
  defaultValues: DefaultValues<TValues>;
  fields: FieldConfig<TValues>[];
  formClassName?: string;
  onSubmit: SubmitHandler<TValues>;
  schema: z.ZodType<TValues>;
  submitLabel?: string;
  submitButtonClassName?: string;
};

type DynamicFormControllerOptions<TValues extends FieldValues> = Pick<
  DynamicFormProps<TValues>,
  "defaultValues" | "fields" | "schema"
>;

type SelectControlProps = {
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  disabled?: boolean;
  id?: string;
  onChange: (value: FieldOptionValue | "") => void;
  options: FieldOption[];
  placeholder?: string;
  value: string;
};

type SearchableSelectControlProps = {
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  comboboxOptions?: FieldConfig["comboboxOptions"];
  disabled?: boolean;
  id?: string;
  onChange: (value: FieldOptionValue) => void;
  options: SearchableItem[];
  placeholder?: string;
  value: FieldOptionValue | "";
};

type MultiSelectControlProps = {
  disabled?: boolean;
  maxSelections?: number;
  onChange: (value: FieldOptionValue[]) => void;
  options: FieldOption[];
  value: FieldOptionValue[];
};

type FormRendererProps<TValues extends FieldValues> = {
  config: FieldConfig<TValues>;
  form: UseFormReturn<TValues>;
  values: TValues;
};

const fieldShellClassName = "space-y-2";
const controlBaseClassName =
  "h-11 w-full rounded-2xl border border-transparent bg-input px-3.5 py-2 text-left text-sm text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] transition-all outline-none focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/60 disabled:opacity-50 dark:bg-input/30 dark:disabled:bg-input/80";

type SearchableItem = {
  label: string;
  value: FieldOptionValue;
};

function resolveDisabled<TValues extends FieldValues>(
  disabled: DisabledPredicate<TValues> | undefined,
  values: TValues,
) {
  if (typeof disabled === "function") {
    return disabled(values);
  }

  return Boolean(disabled);
}

function resolveVisible<TValues extends FieldValues>(
  visible: VisiblePredicate<TValues> | undefined,
  values: TValues,
) {
  if (!visible) {
    return true;
  }

  return visible(values);
}

function normalizeStringValue(value: unknown) {
  if (value == null) {
    return "";
  }

  return String(value);
}

function normalizeStringArray(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value as FieldOptionValue[];
}

function renderFieldControl<TValues extends FieldValues>(
  config: FieldConfig<TValues>,
  field: ControllerRenderProps<TValues, FieldPath<TValues>>,
  isDisabled: boolean,
) {
  const fieldType = config.type ?? "text";

  if (fieldType === "select") {
    return (
      <NativeSelectControl
        disabled={isDisabled}
        onChange={field.onChange}
        options={config.options ?? []}
        placeholder={config.placeholder}
        value={normalizeStringValue(field.value)}
      />
    );
  }

  if (fieldType === "selectSearchable") {
    return (
      <SearchableSelectControl
        disabled={isDisabled}
        onChange={field.onChange}
        options={(config.options ?? []).map((option) => ({
          label: option.label,
          value: option.value,
        }))}
        placeholder={config.placeholder}
        value={(field.value as FieldOptionValue | "") ?? ""}
      />
    );
  }

  if (fieldType === "combobox") {
    return (
      <SearchableSelectControl
        comboboxOptions={config.comboboxOptions}
        disabled={isDisabled}
        onChange={field.onChange}
        options={(config.comboboxOptions?.items ?? []).map((item) => ({
          label: item.label,
          value: item.value,
        }))}
        placeholder={config.placeholder}
        value={(field.value as FieldOptionValue | "") ?? ""}
      />
    );
  }

  if (fieldType === "multiselect") {
    return (
      <MultiSelectControl
        disabled={isDisabled}
        maxSelections={config.maxSelections}
        onChange={field.onChange}
        options={config.options ?? []}
        value={normalizeStringArray(field.value)}
      />
    );
  }

  if (fieldType === "number") {
    return (
      <Input
        disabled={isDisabled}
        inputMode={config.inputMode ?? "numeric"}
        max={config.max}
        min={config.min}
        placeholder={config.placeholder}
        type="number"
        value={field.value === undefined || field.value === null ? "" : String(field.value)}
        onBlur={(event) => {
          field.onBlur();

          if (!config.formatOnBlur) {
            return;
          }

          const formattedValue = config.formatOnBlur(event.target.value);
          if (formattedValue === undefined) {
            return;
          }

          field.onChange(formattedValue === "" ? undefined : Number(formattedValue));
        }}
        onChange={(event) => {
          let nextValue = event.target.value;

          if (config.formatOnInput) {
            nextValue = config.formatOnInput(nextValue);
          }

          if (config.formatOnInputMaxLength) {
            nextValue = nextValue.slice(0, config.formatOnInputMaxLength);
          }

          field.onChange(nextValue === "" ? undefined : Number(nextValue));
        }}
      />
    );
  }

  if (fieldType === "date") {
    return (
      <Input
        disabled={isDisabled}
        placeholder={config.placeholder}
        type="date"
        value={normalizeStringValue(field.value)}
        onBlur={(event) => {
          field.onBlur();

          if (!config.formatOnBlur) {
            return;
          }

          const formattedValue = config.formatOnBlur(event.target.value);
          if (formattedValue === undefined) {
            return;
          }

          field.onChange(formattedValue);
        }}
        onChange={(event) => {
          let nextValue = event.target.value;

          if (config.formatOnInput) {
            nextValue = config.formatOnInput(nextValue);
          }

          if (config.formatOnInputMaxLength) {
            nextValue = nextValue.slice(0, config.formatOnInputMaxLength);
          }

          field.onChange(nextValue);
        }}
      />
    );
  }

  return (
    <Input
      disabled={isDisabled}
      inputMode={config.inputMode}
      placeholder={config.placeholder}
      type="text"
      value={normalizeStringValue(field.value)}
      onBlur={(event) => {
        field.onBlur();

        if (!config.formatOnBlur) {
          return;
        }

        const formattedValue = config.formatOnBlur(event.target.value);
        if (formattedValue === undefined) {
          return;
        }

        field.onChange(formattedValue);
      }}
      onChange={(event) => {
        let nextValue = event.target.value;

        if (config.formatOnInput) {
          nextValue = config.formatOnInput(nextValue);
        }

        if (config.formatOnInputMaxLength) {
          nextValue = nextValue.slice(0, config.formatOnInputMaxLength);
        }

        field.onChange(nextValue);
      }}
    />
  );
}

function DynamicFormField<TValues extends FieldValues>({
  config,
  form,
  values,
}: FormRendererProps<TValues>) {
  const isDisabled =
    resolveDisabled(config.disabled, values) || config.comboboxOptions?.disabled === true;

  return (
    <FormField
      control={form.control}
      name={config.name}
      render={({ field }) => (
        <FormItem className={fieldShellClassName}>
          {config.label ? <FormLabel>{config.label}</FormLabel> : null}
          <FormControl>{renderFieldControl(config, field, isDisabled)}</FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

function NativeSelectControl({
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  disabled,
  id,
  onChange,
  options,
  placeholder,
  value,
}: SelectControlProps) {
  return (
    <select
      aria-describedby={ariaDescribedBy}
      aria-invalid={ariaInvalid}
      className={cn(controlBaseClassName, "appearance-none")}
      disabled={disabled}
      id={id}
      value={value}
      onChange={(event) => {
        const nextValue = event.target.value;

        if (nextValue === "") {
          onChange("");
          return;
        }

        const selectedOption = options.find(
          (option) => String(option.value) === nextValue,
        );

        onChange(selectedOption?.value ?? nextValue);
      }}
    >
      <option value="">{placeholder ?? "Select an option"}</option>
      {options.map((option) => (
        <option key={`${option.label}-${String(option.value)}`} value={String(option.value)}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function MultiSelectControl({
  disabled,
  maxSelections,
  onChange,
  options,
  value,
}: MultiSelectControlProps) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((option) => {
        const optionValue = option.value;
        const isSelected = value.some((entry) => entry === optionValue);
        const hasReachedLimit =
          !isSelected && maxSelections !== undefined && value.length >= maxSelections;

        return (
          <Button
            key={`${option.label}-${String(optionValue)}`}
            aria-pressed={isSelected}
            className="justify-start"
            disabled={disabled || hasReachedLimit}
            size="sm"
            type="button"
            variant={isSelected ? "default" : "outline"}
            onClick={() => {
              const nextValue = isSelected
                ? value.filter((entry) => entry !== optionValue)
                : [...value, optionValue];

              onChange(nextValue);
            }}
          >
            <span className="inline-flex min-w-0 flex-1 items-center gap-2">
              {isSelected ? <Check className="size-4" /> : null}
              <span className="truncate">{option.label}</span>
            </span>
          </Button>
        );
      })}
    </div>
  );
}

function SearchableSelectControl({
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  comboboxOptions,
  disabled,
  id,
  onChange,
  options,
  placeholder,
  value,
}: SearchableSelectControlProps) {
  const [open, setOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [loadedItems, setLoadedItems] = React.useState<SearchableItem[]>(options);
  const [page, setPage] = React.useState(comboboxOptions?.page ?? 1);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSearching, setIsSearching] = React.useState(false);
  const [hasMore, setHasMore] = React.useState(comboboxOptions?.hasMore ?? false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const loadMore = comboboxOptions?.loadMore;
  const pageSize = comboboxOptions?.pageSize ?? 20;

  React.useEffect(() => {
    setLoadedItems(options);
  }, [options]);

  React.useEffect(() => {
    setHasMore(comboboxOptions?.hasMore ?? false);
  }, [comboboxOptions?.hasMore]);

  React.useEffect(() => {
    if (!open) {
      return;
    }

    function handleClickOutside(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  React.useEffect(() => {
    if (!loadMore || !open) {
      return;
    }

    const loadMoreAction = loadMore;
    let cancelled = false;

    async function fetchItems() {
      setIsLoading(true);
      setIsSearching(Boolean(searchTerm));

      try {
        const nextItems = await loadMoreAction(1, searchTerm || undefined, pageSize);
        if (cancelled) {
          return;
        }

        setLoadedItems(nextItems);
        setPage(1);

        if (comboboxOptions?.totalPages !== undefined) {
          setHasMore(1 < comboboxOptions.totalPages);
          return;
        }

        if (comboboxOptions?.hasMore !== undefined) {
          setHasMore(comboboxOptions.hasMore);
          return;
        }

        setHasMore(nextItems.length >= pageSize);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
          setIsSearching(false);
        }
      }
    }

    void fetchItems();

    return () => {
      cancelled = true;
    };
  }, [comboboxOptions?.hasMore, comboboxOptions?.totalPages, loadMore, open, pageSize, searchTerm]);

  const selectedItem = loadedItems.find((item) => item.value === value);

  const staticFilteredItems = React.useMemo(() => {
    if (loadMore) {
      return loadedItems;
    }

    const normalizedSearchTerm = searchTerm.trim().toLowerCase();
    if (!normalizedSearchTerm) {
      return loadedItems;
    }

    return loadedItems.filter((item) =>
      item.label.toLowerCase().includes(normalizedSearchTerm),
    );
  }, [loadMore, loadedItems, searchTerm]);

  const items = loadMore ? loadedItems : staticFilteredItems;
  const emptyMessage = comboboxOptions?.emptyMessage ?? "No matches found.";
  const searchPlaceholder = comboboxOptions?.searchPlaceholder ?? "Search...";
  const loadingMessage = comboboxOptions?.loadingMessage ?? "Loading options...";
  const searchingMessage = comboboxOptions?.searchingMessage ?? "Searching...";

  async function handleLoadMore() {
    if (!loadMore || !hasMore || isLoading) {
      return;
    }

    const nextPage = page + 1;
    setIsLoading(true);

    try {
      const nextItems = await loadMore(nextPage, searchTerm || undefined, pageSize);
      setLoadedItems((currentItems) => {
        const dedupedEntries = new Map(
          currentItems.map((item) => [
            typeof item.value === "string"
              ? comboboxOptions?.getValue?.({
                  label: item.label,
                  value: item.value,
                }) ?? item.value
              : String(item.value),
            item,
          ]),
        );

        nextItems.forEach((item) => {
          dedupedEntries.set(comboboxOptions?.getValue?.(item) ?? item.value, item);
        });

        return Array.from(dedupedEntries.values());
      });
      setPage(nextPage);

      if (comboboxOptions?.totalPages !== undefined) {
        setHasMore(nextPage < comboboxOptions.totalPages);
        return;
      }

      if (comboboxOptions?.hasMore !== undefined) {
        setHasMore(comboboxOptions.hasMore);
        return;
      }

      setHasMore(nextItems.length >= pageSize);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <Button
        aria-describedby={ariaDescribedBy}
        aria-expanded={open}
        aria-invalid={ariaInvalid}
        className="h-11 w-full justify-between rounded-2xl"
        disabled={disabled}
        id={id}
        type="button"
        variant="outline"
        onClick={() => setOpen((currentValue) => !currentValue)}
      >
        <span className="truncate">
          {selectedItem
          ? typeof selectedItem.value === "string"
            ? comboboxOptions?.displayValue?.({
                label: selectedItem.label,
                value: selectedItem.value,
              }) ?? selectedItem.label
            : selectedItem.label
            : placeholder ?? "Select an option"}
        </span>
        <ChevronDown className="size-4 opacity-70" />
      </Button>

      {open ? (
        <div className="absolute left-0 z-20 mt-2 w-full rounded-2xl border border-border/70 bg-card p-3 shadow-[0_24px_60px_-28px_rgba(17,48,105,0.45)]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder={searchPlaceholder}
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="mt-3 max-h-64 space-y-1 overflow-y-auto">
            {!isLoading && !items.length ? (
              <p className="rounded-xl px-3 py-2 text-sm text-muted-foreground">
                {emptyMessage}
              </p>
            ) : null}

            {items.map((item) => {
              const optionValue = item.value;
              const isSelected = optionValue === value;

              return (
                <Button
                  key={String(optionValue)}
                  aria-pressed={isSelected}
                  className="w-full justify-start"
                  size="sm"
                  type="button"
                  variant={isSelected ? "secondary" : "ghost"}
                  onClick={() => {
                    onChange(optionValue);
                    setOpen(false);
                  }}
                >
                  <span className="inline-flex min-w-0 flex-1 items-center gap-2">
                    {isSelected ? <Check className="size-4" /> : null}
                    <span className="truncate">{item.label}</span>
                  </span>
                </Button>
              );
            })}
          </div>

          {isLoading ? (
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
              <LoaderCircle className="size-4 animate-spin" />
              <span>{isSearching ? searchingMessage : loadingMessage}</span>
            </div>
          ) : null}

          {loadMore && hasMore ? (
            <Button
              className="mt-3 w-full"
              disabled={isLoading}
              size="sm"
              type="button"
              variant="outline"
              onClick={() => void handleLoadMore()}
            >
              Load more
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function DynamicForm<TValues extends FieldValues>({
  className,
  defaultValues,
  fields,
  formClassName,
  onSubmit,
  schema,
  submitButtonClassName,
  submitLabel = "Submit",
}: DynamicFormProps<TValues>) {
  const { form, visibleFields, values } = useDynamicFormController({
    defaultValues,
    fields,
    schema,
  });

  return (
    <Form {...form}>
      <form className={cn("space-y-6", className)} onSubmit={form.handleSubmit(onSubmit)}>
        <DynamicFormFields
          fields={visibleFields}
          form={form}
          formClassName={formClassName}
          values={values}
        />

        <Button
          className={cn("w-full sm:w-auto", submitButtonClassName)}
          disabled={!form.formState.isValid || form.formState.isSubmitting}
          type="submit"
        >
          {submitLabel}
        </Button>
      </form>
    </Form>
  );
}

export function useDynamicFormController<TValues extends FieldValues>({
  defaultValues,
  fields,
  schema,
}: DynamicFormControllerOptions<TValues>) {
  const typedResolver = zodResolver as unknown as (
    currentSchema: z.ZodType<TValues>,
  ) => Resolver<TValues>;
  const form = useForm<TValues, undefined, TValues>({
    defaultValues,
    mode: "onChange",
    reValidateMode: "onChange",
    resolver: typedResolver(schema),
    shouldUnregister: true,
  });

  React.useEffect(() => {
    void form.trigger();
  }, [form]);

  const values = (useWatch({ control: form.control }) ?? defaultValues) as TValues;
  const visibleFields = fields.filter((field) => resolveVisible(field.visible, values));

  return {
    form,
    values,
    visibleFields,
  };
}

type DynamicFormFieldsProps<TValues extends FieldValues> = {
  fields: FieldConfig<TValues>[];
  form: UseFormReturn<TValues>;
  formClassName?: string;
  values: TValues;
};

export function DynamicFormFields<TValues extends FieldValues>({
  fields,
  form,
  formClassName,
  values,
}: DynamicFormFieldsProps<TValues>) {
  return (
    <div className={cn("grid gap-5", formClassName)}>
      {fields.map((field) => (
        <DynamicFormField
          key={field.name}
          config={field}
          form={form}
          values={values}
        />
      ))}
    </div>
  );
}
