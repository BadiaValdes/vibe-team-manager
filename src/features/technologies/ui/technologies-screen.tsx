"use client";

import { useDebouncedInput } from "@/shared/hooks/use-debounced-input";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Surface } from "@/components/ui/surface";
import { TECHNOLOGY_PAGE_SIZE_OPTIONS } from "@/features/technologies/constants/technology.constants";
import { useTechnologiesController } from "@/features/technologies/controller/use-technologies-controller";
import { TechnologiesTable } from "@/features/technologies/ui/technologies-table";
import { TechnologyDeleteDialog } from "@/features/technologies/ui/technology-delete-dialog";
import { TechnologyFormDialog } from "@/features/technologies/ui/technology-form-dialog";

function TechnologiesLoadingState() {
  return (
    <div className="space-y-4" aria-label="Technologies loading state">
      <Skeleton className="h-14 rounded-2xl" />
      <Skeleton className="h-20 rounded-2xl" />
      <Skeleton className="h-20 rounded-2xl" />
      <Skeleton className="h-20 rounded-2xl" />
    </div>
  );
}

export function TechnologiesScreen() {
  const {
    currentPage,
    deleteDialogTechnology,
    emptyMessage,
    filteredTechnologiesCount,
    formDefaultValues,
    formDescription,
    formFields,
    formOpen,
    formSchema,
    formSubmitLabel,
    formTitle,
    globalFilter,
    isLoading,
    onConfirmDelete,
    onCreateTechnology,
    onDeleteDialogChange,
    onEditTechnology,
    onFormOpenChange,
    onGlobalFilterChange,
    onPageChange,
    onPageSizeChange,
    onRequestDeleteTechnology,
    onSubmitTechnology,
    pageCount,
    pageSize,
    technologies,
  } = useTechnologiesController();
  const debouncedNameFilter = useDebouncedInput({
    onDebouncedChange: onGlobalFilterChange,
    value: globalFilter,
  });

  return (
    <>
      <Surface>
        <div className="flex justify-end">
          <Button className="min-w-40" onClick={onCreateTechnology}>
            <Plus className="h-4 w-4" />
            Create technology
          </Button>
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-border/60 bg-background/80 p-4 md:p-6">
          {isLoading ? (
            <TechnologiesLoadingState />
          ) : (
            <>
              <div className="mb-5 border-b border-border/60 pb-5">
                <div className="w-full max-w-md space-y-2">
                  <label
                    className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                    htmlFor="technologies-global-filter"
                  >
                    Filter by name
                  </label>
                  <Input
                    id="technologies-global-filter"
                    aria-label="Filter technologies by name"
                    placeholder="Search technology name"
                    type="search"
                    value={debouncedNameFilter.inputValue}
                    onChange={(event) => debouncedNameFilter.setInputValue(event.target.value)}
                  />
                </div>
              </div>

              <TechnologiesTable
                emptyMessage={emptyMessage}
                onDelete={onRequestDeleteTechnology}
                onEdit={onEditTechnology}
                technologies={technologies}
              />

              <div className="mt-5 overflow-x-auto border-t border-border/60 pt-5">
                <div className="flex min-w-max items-center justify-between gap-4 rounded-[1.25rem] bg-muted/45 px-4 py-3">
                  <p className="whitespace-nowrap text-sm text-muted-foreground">
                    Page {currentPage} of {pageCount}. {filteredTechnologiesCount} matching{" "}
                    technolog{filteredTechnologiesCount === 1 ? "y" : "ies"}.
                  </p>

                  <div className="flex items-center gap-3">
                    <label
                      className="whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="technologies-page-size"
                    >
                      Rows per page
                    </label>
                    <select
                      id="technologies-page-size"
                      aria-label="Rows per page"
                      className="flex h-9 min-w-20 rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/30"
                      value={String(pageSize)}
                      onChange={(event) => onPageSizeChange(Number(event.target.value))}
                    >
                      {TECHNOLOGY_PAGE_SIZE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      disabled={currentPage === 1}
                      size="sm"
                      variant="outline"
                      onClick={() => onPageChange(currentPage - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Button>
                    <Button
                      disabled={currentPage >= pageCount}
                      size="sm"
                      variant="outline"
                      onClick={() => onPageChange(currentPage + 1)}
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </Surface>

      <TechnologyFormDialog
        defaultValues={formDefaultValues}
        description={formDescription}
        fields={formFields}
        onOpenChange={onFormOpenChange}
        onSubmit={onSubmitTechnology}
        open={formOpen}
        schema={formSchema}
        submitLabel={formSubmitLabel}
        title={formTitle}
      />

      <TechnologyDeleteDialog
        onConfirm={onConfirmDelete}
        onOpenChange={onDeleteDialogChange}
        open={deleteDialogTechnology !== null}
        technology={deleteDialogTechnology}
      />
    </>
  );
}
