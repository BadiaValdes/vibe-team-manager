"use client";

import { useDebouncedInput } from "@/shared/hooks/use-debounced-input";
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Surface } from "@/components/ui/surface";
import { ROLE_PAGE_SIZE_OPTIONS } from "@/features/roles/constants/role.constants";
import { useRolesController } from "@/features/roles/controller/use-roles-controller";
import { RoleDeleteDialog } from "@/features/roles/ui/role-delete-dialog";
import { RoleFormDialog } from "@/features/roles/ui/role-form-dialog";
import { RolesTable } from "@/features/roles/ui/roles-table";

function RolesLoadingState() {
  return (
    <div className="space-y-4" aria-label="Member roles loading state">
      <Skeleton className="h-14 rounded-xl" />
      <Skeleton className="h-20 rounded-xl" />
      <Skeleton className="h-20 rounded-xl" />
      <Skeleton className="h-20 rounded-xl" />
    </div>
  );
}

export function RolesScreen() {
  const {
    currentPage,
    deleteDialogRole,
    emptyMessage,
    filteredRolesCount,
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
    onCreateRole,
    onDeleteDialogChange,
    onEditRole,
    onFormOpenChange,
    onGlobalFilterChange,
    onPageChange,
    onPageSizeChange,
    onRequestDeleteRole,
    onSubmitRole,
    pageCount,
    pageSize,
    roles,
  } = useRolesController();
  const debouncedNameFilter = useDebouncedInput({
    onDebouncedChange: onGlobalFilterChange,
    value: globalFilter,
  });

  return (
    <>
      <Surface>
        <div className="flex justify-end">
          <Button className="min-w-40" onClick={onCreateRole}>
            <Plus className="h-4 w-4" />
            Create role
          </Button>
        </div>

        <div className="mt-8 rounded-xl border border-border/60 bg-background/80 p-4 md:p-6">
          {isLoading ? (
            <RolesLoadingState />
          ) : (
            <>
              <div className="mb-5 border-b border-border/60 pb-5">
                <div className="w-full max-w-md space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Search className="h-4 w-4" />
                    <label
                      className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="roles-global-filter"
                    >
                      Filter by name
                    </label>
                  </div>
                  <Input
                    id="roles-global-filter"
                    aria-label="Filter roles by name"
                    placeholder="Search role name"
                    type="search"
                    value={debouncedNameFilter.inputValue}
                    onChange={(event) => debouncedNameFilter.setInputValue(event.target.value)}
                  />
                </div>
              </div>

              <RolesTable
                emptyMessage={emptyMessage}
                onDelete={onRequestDeleteRole}
                onEdit={onEditRole}
                roles={roles}
              />

              <div className="mt-5 overflow-x-auto border-t border-border/60 pt-5">
                <div className="flex min-w-max items-center justify-between gap-4 rounded-lg bg-muted/45 px-4 py-3">
                  <p className="whitespace-nowrap text-sm text-muted-foreground">
                    Page {currentPage} of {pageCount}. {filteredRolesCount} matching role
                    {filteredRolesCount === 1 ? "" : "s"}.
                  </p>

                  <div className="flex items-center gap-3">
                    <label
                      className="whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="roles-page-size"
                    >
                      Rows per page
                    </label>
                    <select
                      id="roles-page-size"
                      aria-label="Rows per page"
                      className="flex h-9 min-w-20 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/30"
                      value={String(pageSize)}
                      onChange={(event) => onPageSizeChange(Number(event.target.value))}
                    >
                      {ROLE_PAGE_SIZE_OPTIONS.map((option) => (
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

      <RoleFormDialog
        defaultValues={formDefaultValues}
        description={formDescription}
        fields={formFields}
        onOpenChange={onFormOpenChange}
        onSubmit={onSubmitRole}
        open={formOpen}
        schema={formSchema}
        submitLabel={formSubmitLabel}
        title={formTitle}
      />

      <RoleDeleteDialog
        onConfirm={onConfirmDelete}
        onOpenChange={onDeleteDialogChange}
        open={deleteDialogRole !== null}
        role={deleteDialogRole}
      />
    </>
  );
}
