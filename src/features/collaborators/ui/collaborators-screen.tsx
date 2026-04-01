"use client";

import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Surface } from "@/components/ui/surface";
import {
  COLLABORATOR_PAGE_SIZE_OPTIONS,
} from "@/features/collaborators/constants/collaborator.constants";
import { useCollaboratorsController } from "@/features/collaborators/controller/use-collaborators-controller";
import { CollaboratorDeleteDialog } from "@/features/collaborators/ui/collaborator-delete-dialog";
import { CollaboratorFormDialog } from "@/features/collaborators/ui/collaborator-form-dialog";
import { CollaboratorsTable } from "@/features/collaborators/ui/collaborators-table";
import { useDebouncedInput } from "@/shared/hooks/use-debounced-input";

function CollaboratorsLoadingState() {
  return (
    <div className="space-y-4" aria-label="Collaborators loading state">
      <Skeleton className="h-14 rounded-2xl" />
      <Skeleton className="h-20 rounded-2xl" />
      <Skeleton className="h-20 rounded-2xl" />
      <Skeleton className="h-20 rounded-2xl" />
    </div>
  );
}

export function CollaboratorsScreen() {
  const {
    collaboratorRoleOptions,
    collaboratorStackOptions,
    collaboratorTechnologyOptions,
    collaborators,
    currentPage,
    deleteDialogCollaborator,
    emptyMessage,
    filteredCollaboratorsCount,
    formDefaultValues,
    formDescription,
    formOpen,
    formSchema,
    formSubmitLabel,
    formTitle,
    isLoading,
    onConfirmDelete,
    onCreateCollaborator,
    onDeleteDialogChange,
    onEditCollaborator,
    onFormOpenChange,
    onPageChange,
    onPageSizeChange,
    onProfileFilterChange,
    onRequestDeleteCollaborator,
    onRoleFilterChange,
    onStackTechnologyFilterChange,
    onSubmitCollaborator,
    pageCount,
    pageSize,
    profileFilter,
    roleFilter,
    stackTechnologyFilter,
  } = useCollaboratorsController();

  const debouncedProfileFilter = useDebouncedInput({
    onDebouncedChange: onProfileFilterChange,
    value: profileFilter,
  });
  const debouncedStackTechnologyFilter = useDebouncedInput({
    onDebouncedChange: onStackTechnologyFilterChange,
    value: stackTechnologyFilter,
  });
  const debouncedRoleFilter = useDebouncedInput({
    onDebouncedChange: onRoleFilterChange,
    value: roleFilter,
  });

  return (
    <>
      <Surface>
        <div className="flex justify-end">
          <Button className="min-w-40" onClick={onCreateCollaborator}>
            <Plus className="h-4 w-4" />
            Create collaborator
          </Button>
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-border/60 bg-background/80 p-4 md:p-6">
          {isLoading ? (
            <CollaboratorsLoadingState />
          ) : (
            <>
              <div className="mb-5 border-b border-border/60 pb-5">
                <div className="grid gap-4 xl:grid-cols-3">
                  <div className="space-y-2">
                    <label
                      className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="collaborators-profile-filter"
                    >
                      Filter by name or email
                    </label>
                    <Input
                      id="collaborators-profile-filter"
                      aria-label="Filter collaborators by name or email"
                      placeholder="Search collaborator or email"
                      type="search"
                      value={debouncedProfileFilter.inputValue}
                      onChange={(event) =>
                        debouncedProfileFilter.setInputValue(event.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="collaborators-stack-technology-filter"
                    >
                      Filter by stack or technology
                    </label>
                    <Input
                      id="collaborators-stack-technology-filter"
                      aria-label="Filter collaborators by stack or technology"
                      placeholder="Search stack or technology"
                      type="search"
                      value={debouncedStackTechnologyFilter.inputValue}
                      onChange={(event) =>
                        debouncedStackTechnologyFilter.setInputValue(event.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="collaborators-role-filter"
                    >
                      Filter by role
                    </label>
                    <Input
                      id="collaborators-role-filter"
                      aria-label="Filter collaborators by role"
                      placeholder="Search role"
                      type="search"
                      value={debouncedRoleFilter.inputValue}
                      onChange={(event) => debouncedRoleFilter.setInputValue(event.target.value)}
                    />
                  </div>
                </div>
              </div>

              <CollaboratorsTable
                collaborators={collaborators}
                emptyMessage={emptyMessage}
                onDelete={onRequestDeleteCollaborator}
                onEdit={onEditCollaborator}
              />

              <div className="mt-5 overflow-x-auto border-t border-border/60 pt-5">
                <div className="flex min-w-max items-center justify-between gap-4 rounded-[1.25rem] bg-muted/45 px-4 py-3">
                  <p className="whitespace-nowrap text-sm text-muted-foreground">
                    Page {currentPage} of {pageCount}. {filteredCollaboratorsCount} matching
                    {" "}collaborator{filteredCollaboratorsCount === 1 ? "" : "s"}.
                  </p>

                  <div className="flex items-center gap-3">
                    <label
                      className="whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground"
                      htmlFor="collaborators-page-size"
                    >
                      Rows per page
                    </label>
                    <select
                      id="collaborators-page-size"
                      aria-label="Rows per page"
                      className="flex h-9 min-w-20 rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/30"
                      value={String(pageSize)}
                      onChange={(event) => onPageSizeChange(Number(event.target.value))}
                    >
                      {COLLABORATOR_PAGE_SIZE_OPTIONS.map((option) => (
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

      <CollaboratorFormDialog
        key={`${formTitle}-${JSON.stringify(formDefaultValues)}`}
        defaultValues={formDefaultValues}
        description={formDescription}
        onOpenChange={onFormOpenChange}
        onSubmit={onSubmitCollaborator}
        open={formOpen}
        roleOptions={collaboratorRoleOptions}
        schema={formSchema}
        stackOptions={collaboratorStackOptions}
        submitLabel={formSubmitLabel}
        technologyOptions={collaboratorTechnologyOptions}
        title={formTitle}
      />

      <CollaboratorDeleteDialog
        collaborator={deleteDialogCollaborator}
        onConfirm={onConfirmDelete}
        onOpenChange={onDeleteDialogChange}
        open={deleteDialogCollaborator !== null}
      />
    </>
  );
}
