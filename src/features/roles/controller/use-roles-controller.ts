"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { FieldConfig } from "@/components/ui/dynamic-form";
import { useRolesState } from "@/features/roles/hooks/use-roles-state";
import { createRoleFormSchema, getRoleFormDefaultValues } from "@/features/roles/service/role-form.service";
import type { RoleFormValues, RoleRecord } from "@/features/roles/types/role.types";

type UseRolesControllerResult = {
  currentPage: number;
  deleteDialogRole: RoleRecord | null;
  emptyMessage: string;
  filteredRolesCount: number;
  formDefaultValues: RoleFormValues;
  formDescription: string;
  formFields: FieldConfig<RoleFormValues>[];
  formOpen: boolean;
  formSchema: ReturnType<typeof createRoleFormSchema>;
  formSubmitLabel: string;
  formTitle: string;
  globalFilter: string;
  isLoading: boolean;
  onConfirmDelete: () => void;
  onCreateRole: () => void;
  onDeleteDialogChange: (open: boolean) => void;
  onEditRole: (role: RoleRecord) => void;
  onFormOpenChange: (open: boolean) => void;
  onGlobalFilterChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (value: number) => void;
  onRequestDeleteRole: (role: RoleRecord) => void;
  onSubmitRole: (values: RoleFormValues) => Promise<void>;
  pageCount: number;
  pageSize: number;
  roles: RoleRecord[];
  totalRolesCount: number;
};

const roleFormFields: FieldConfig<RoleFormValues>[] = [
  {
    name: "name",
    label: "Name",
    placeholder: "e.g. Technical Lead",
  },
  {
    name: "description",
    label: "Description",
    placeholder: "Summarize what this role is responsible for.",
  },
];

export function useRolesController(): UseRolesControllerResult {
  const {
    currentPage,
    deleteRole,
    filteredRolesCount,
    globalFilter,
    isLoading,
    paginatedRoles,
    pageCount,
    pageSize,
    roles,
    setCurrentPage,
    setGlobalFilter,
    setPageSize,
    totalRolesCount,
    submitRole,
  } = useRolesState();
  const [formOpen, setFormOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<RoleRecord | null>(null);
  const [deleteDialogRole, setDeleteDialogRole] = useState<RoleRecord | null>(null);

  const formSchema = createRoleFormSchema(roles, editingRole?.id);

  async function onSubmitRole(values: RoleFormValues) {
    const savedRole = submitRole(values, editingRole?.id);

    if (editingRole) {
      toast.success(`Updated ${savedRole.name}.`);
    } else {
      toast.success(`Created ${savedRole.name}.`);
    }

    setFormOpen(false);
    setEditingRole(null);
  }

  function onCreateRole() {
    setEditingRole(null);
    setFormOpen(true);
  }

  function onEditRole(role: RoleRecord) {
    setEditingRole(role);
    setFormOpen(true);
  }

  function onRequestDeleteRole(role: RoleRecord) {
    if (role.isInUse) {
      toast.error(`${role.name} cannot be deleted while assigned to team members.`);
      return;
    }

    setDeleteDialogRole(role);
  }

  function onConfirmDelete() {
    if (!deleteDialogRole) {
      return;
    }

    const didDelete = deleteRole(deleteDialogRole.id);

    if (!didDelete) {
      toast.error(`${deleteDialogRole.name} cannot be deleted while assigned to team members.`);
      return;
    }

    toast.success(`Deleted ${deleteDialogRole.name}.`);
    setDeleteDialogRole(null);
  }

  function onFormOpenChange(open: boolean) {
    setFormOpen(open);

    if (!open) {
      setEditingRole(null);
    }
  }

  function onDeleteDialogChange(open: boolean) {
    if (!open) {
      setDeleteDialogRole(null);
    }
  }

  return {
    roles: paginatedRoles,
    currentPage,
    pageCount,
    pageSize,
    isLoading,
    totalRolesCount,
    filteredRolesCount,
    globalFilter,
    formOpen,
    deleteDialogRole,
    formFields: roleFormFields,
    formSchema,
    formDefaultValues: getRoleFormDefaultValues(editingRole),
    formTitle: editingRole ? "Edit member role" : "Create member role",
    formDescription: editingRole
      ? "Update the global role details used across the workspace."
      : "Add a new global role to the nomenclators catalog.",
    formSubmitLabel: editingRole ? "Save changes" : "Create role",
    emptyMessage: globalFilter
      ? "No member roles match the current name filter."
      : "No member roles have been created yet.",
    onGlobalFilterChange: setGlobalFilter,
    onPageChange: setCurrentPage,
    onPageSizeChange: setPageSize,
    onSubmitRole,
    onCreateRole,
    onEditRole,
    onRequestDeleteRole,
    onConfirmDelete,
    onFormOpenChange,
    onDeleteDialogChange,
  };
}
