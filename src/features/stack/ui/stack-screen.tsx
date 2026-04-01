"use client";

import { useDebouncedInput } from "@/shared/hooks/use-debounced-input";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Surface } from "@/components/ui/surface";
import { STACK_PAGE_SIZE_OPTIONS } from "@/features/stack/constants/stack.constants";
import { useStackController } from "@/features/stack/controller/use-stack-controller";
import { StackDeleteDialog } from "@/features/stack/ui/stack-delete-dialog";
import { StackDetailsDialog } from "@/features/stack/ui/stack-details-dialog";
import { StackFormDialog } from "@/features/stack/ui/stack-form-dialog";
import { StackTable } from "@/features/stack/ui/stack-table";

function StackLoadingState() {
  return (
    <div className="space-y-4" aria-label="Stack loading state">
      <Skeleton className="h-14 rounded-2xl" />
      <Skeleton className="h-20 rounded-2xl" />
      <Skeleton className="h-20 rounded-2xl" />
      <Skeleton className="h-20 rounded-2xl" />
    </div>
  );
}

export function StackScreen() {
  const {
    currentPage,
    deleteDialogStack,
    detailDialogStack,
    emptyMessage,
    filteredStacksCount,
    formDefaultValues,
    formDescription,
    formOpen,
    formSchema,
    formSubmitLabel,
    formTitle,
    globalFilter,
    isLoading,
    onConfirmDelete,
    onCreateStack,
    onDeleteDialogChange,
    onDetailDialogChange,
    onEditStack,
    onFormOpenChange,
    onGlobalFilterChange,
    onPageChange,
    onPageSizeChange,
    onRequestDeleteStack,
    onRequestStackDetails,
    onSubmitStack,
    onTechnologyFilterChange,
    pageCount,
    pageSize,
    stackTechnologyOptions,
    stacks,
    technologyFilter,
  } = useStackController();
  const debouncedNameFilter = useDebouncedInput({
    onDebouncedChange: onGlobalFilterChange,
    value: globalFilter,
  });
  const debouncedTechnologyFilter = useDebouncedInput({
    onDebouncedChange: onTechnologyFilterChange,
    value: technologyFilter,
  });

  return (
    <>
      <Surface>
        <div className="flex justify-end">
          <Button className="min-w-40" onClick={onCreateStack}>
            <Plus className="h-4 w-4" />
            Create stack
          </Button>
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-border/60 bg-background/80 p-4 md:p-6">
          {isLoading ? (
            <StackLoadingState />
          ) : (
            <>
              <div className="mb-5 border-b border-border/60 pb-5">
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="w-full max-w-md space-y-2">
                    <label
                      className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="stack-global-filter"
                    >
                      Filter by name
                    </label>
                    <Input
                      id="stack-global-filter"
                      aria-label="Filter stacks by name"
                      placeholder="Search stack name"
                      type="search"
                      value={debouncedNameFilter.inputValue}
                      onChange={(event) => debouncedNameFilter.setInputValue(event.target.value)}
                    />
                  </div>

                  <div className="w-full max-w-md space-y-2">
                    <label
                      className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="stack-technology-filter"
                    >
                      Filter by technology
                    </label>
                    <Input
                      id="stack-technology-filter"
                      aria-label="Filter stacks by technology"
                      placeholder="Search associated technology"
                      type="search"
                      value={debouncedTechnologyFilter.inputValue}
                      onChange={(event) =>
                        debouncedTechnologyFilter.setInputValue(event.target.value)
                      }
                    />
                  </div>
                </div>
              </div>

              <StackTable
                emptyMessage={emptyMessage}
                onDelete={onRequestDeleteStack}
                onDetails={onRequestStackDetails}
                onEdit={onEditStack}
                stacks={stacks}
              />

              <div className="mt-5 overflow-x-auto border-t border-border/60 pt-5">
                <div className="flex min-w-max items-center justify-between gap-4 rounded-[1.25rem] bg-muted/45 px-4 py-3">
                  <p className="whitespace-nowrap text-sm text-muted-foreground">
                    Page {currentPage} of {pageCount}. {filteredStacksCount} matching stack
                    {filteredStacksCount === 1 ? "" : "s"}.
                  </p>

                  <div className="flex items-center gap-3">
                    <label
                      className="whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="stack-page-size"
                    >
                      Rows per page
                    </label>
                    <select
                      id="stack-page-size"
                      aria-label="Rows per page"
                      className="flex h-9 min-w-20 rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/30"
                      value={String(pageSize)}
                      onChange={(event) => onPageSizeChange(Number(event.target.value))}
                    >
                      {STACK_PAGE_SIZE_OPTIONS.map((option) => (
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

      <StackFormDialog
        key={`${formTitle}-${formDefaultValues.name}-${formDefaultValues.technologyIds.join(",")}`}
        defaultValues={formDefaultValues}
        description={formDescription}
        onOpenChange={onFormOpenChange}
        onSubmit={onSubmitStack}
        open={formOpen}
        schema={formSchema}
        submitLabel={formSubmitLabel}
        technologyOptions={stackTechnologyOptions}
        title={formTitle}
      />

      <StackDetailsDialog
        onOpenChange={onDetailDialogChange}
        open={detailDialogStack !== null}
        stack={detailDialogStack}
      />

      <StackDeleteDialog
        onConfirm={onConfirmDelete}
        onOpenChange={onDeleteDialogChange}
        open={deleteDialogStack !== null}
        stack={deleteDialogStack}
      />
    </>
  );
}
