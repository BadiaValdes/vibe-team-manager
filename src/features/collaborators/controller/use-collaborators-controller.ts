"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useCollaboratorsState } from "@/features/collaborators/hooks/use-collaborators-state";
import {
  createCollaboratorFormSchema,
  getCollaboratorFormDefaultValues,
} from "@/features/collaborators/service/collaborator-form.service";
import {
  getCollaboratorRoleOptions,
  getCollaboratorStackOptions,
  getCollaboratorTechnologyOptions,
  mapCollaboratorToViewRecord,
} from "@/features/collaborators/service/collaborator-relationship.service";
import type {
  CollaboratorFormValues,
  CollaboratorRecord,
  CollaboratorRelatedOption,
  CollaboratorViewRecord,
} from "@/features/collaborators/types/collaborator.types";

type UseCollaboratorsControllerResult = {
  collaboratorRoleOptions: CollaboratorRelatedOption[];
  collaboratorStackOptions: CollaboratorRelatedOption[];
  collaboratorTechnologyOptions: CollaboratorRelatedOption[];
  collaborators: CollaboratorViewRecord[];
  currentPage: number;
  deleteDialogCollaborator: CollaboratorRecord | null;
  emptyMessage: string;
  filteredCollaboratorsCount: number;
  formDefaultValues: CollaboratorFormValues;
  formDescription: string;
  formOpen: boolean;
  formSchema: ReturnType<typeof createCollaboratorFormSchema>;
  formSubmitLabel: string;
  formTitle: string;
  isLoading: boolean;
  onConfirmDelete: () => void;
  onCreateCollaborator: () => void;
  onDeleteDialogChange: (open: boolean) => void;
  onEditCollaborator: (collaborator: CollaboratorRecord) => void;
  onFormOpenChange: (open: boolean) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (value: number) => void;
  onProfileFilterChange: (value: string) => void;
  onRequestDeleteCollaborator: (collaborator: CollaboratorRecord) => void;
  onRoleFilterChange: (value: string) => void;
  onStackTechnologyFilterChange: (value: string) => void;
  onSubmitCollaborator: (values: CollaboratorFormValues) => Promise<void>;
  pageCount: number;
  pageSize: number;
  profileFilter: string;
  roleFilter: string;
  stackTechnologyFilter: string;
  totalCollaboratorsCount: number;
};

export function useCollaboratorsController(): UseCollaboratorsControllerResult {
  const {
    currentPage,
    deleteCollaborator,
    filteredCollaboratorsCount,
    isLoading,
    pageCount,
    pageSize,
    paginatedCollaborators,
    profileFilter,
    roleFilter,
    setCurrentPage,
    setPageSize,
    setProfileFilter,
    setRoleFilter,
    setStackTechnologyFilter,
    stackTechnologyFilter,
    submitCollaborator,
    totalCollaboratorsCount,
  } = useCollaboratorsState();
  const [formOpen, setFormOpen] = useState(false);
  const [editingCollaborator, setEditingCollaborator] = useState<CollaboratorRecord | null>(null);
  const [deleteDialogCollaborator, setDeleteDialogCollaborator] = useState<CollaboratorRecord | null>(null);

  async function onSubmitCollaborator(values: CollaboratorFormValues) {
    const savedCollaborator = submitCollaborator(values, editingCollaborator?.id);

    if (editingCollaborator) {
      toast.success(`Updated ${savedCollaborator.name}.`);
    } else {
      toast.success(`Created ${savedCollaborator.name}.`);
    }

    setFormOpen(false);
    setEditingCollaborator(null);
  }

  function onCreateCollaborator() {
    setEditingCollaborator(null);
    setFormOpen(true);
  }

  function onEditCollaborator(collaborator: CollaboratorRecord) {
    setEditingCollaborator(collaborator);
    setFormOpen(true);
  }

  function onRequestDeleteCollaborator(collaborator: CollaboratorRecord) {
    setDeleteDialogCollaborator(collaborator);
  }

  function onConfirmDelete() {
    if (!deleteDialogCollaborator) {
      return;
    }

    const didDelete = deleteCollaborator(deleteDialogCollaborator.id);
    if (!didDelete) {
      return;
    }

    toast.success(`Deleted ${deleteDialogCollaborator.name}.`);
    setDeleteDialogCollaborator(null);
  }

  function onFormOpenChange(open: boolean) {
    setFormOpen(open);

    if (!open) {
      setEditingCollaborator(null);
    }
  }

  function onDeleteDialogChange(open: boolean) {
    if (!open) {
      setDeleteDialogCollaborator(null);
    }
  }

  return {
    collaborators: paginatedCollaborators.map((collaborator) =>
      mapCollaboratorToViewRecord(collaborator),
    ),
    currentPage,
    pageCount,
    pageSize,
    isLoading,
    totalCollaboratorsCount,
    filteredCollaboratorsCount,
    profileFilter,
    stackTechnologyFilter,
    roleFilter,
    formOpen,
    deleteDialogCollaborator,
    formSchema: createCollaboratorFormSchema(),
    formDefaultValues: getCollaboratorFormDefaultValues(editingCollaborator),
    formTitle: editingCollaborator ? "Edit collaborator" : "Create collaborator",
    formDescription: editingCollaborator
      ? "Update the collaborator profile, assignments, and experience."
      : "Add a new collaborator to the workspace catalog.",
    formSubmitLabel: editingCollaborator ? "Save changes" : "Create collaborator",
    emptyMessage:
      profileFilter || stackTechnologyFilter || roleFilter
        ? "No existen datos a mostrar."
        : "No collaborators have been created yet.",
    collaboratorTechnologyOptions: getCollaboratorTechnologyOptions(),
    collaboratorStackOptions: getCollaboratorStackOptions(),
    collaboratorRoleOptions: getCollaboratorRoleOptions(),
    onProfileFilterChange: setProfileFilter,
    onStackTechnologyFilterChange: setStackTechnologyFilter,
    onRoleFilterChange: setRoleFilter,
    onPageChange: setCurrentPage,
    onPageSizeChange: setPageSize,
    onSubmitCollaborator,
    onCreateCollaborator,
    onEditCollaborator,
    onRequestDeleteCollaborator,
    onConfirmDelete,
    onFormOpenChange,
    onDeleteDialogChange,
  };
}
