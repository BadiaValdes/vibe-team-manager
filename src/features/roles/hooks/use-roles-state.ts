"use client";

import { useEffect, useState } from "react";
import {
  ROLE_LOADING_DELAY_MS,
  ROLE_PAGE_SIZE,
  ROLE_PAGE_SIZE_OPTIONS,
} from "@/features/roles/constants/role.constants";
import { createRoleId, getMockRoles } from "@/features/roles/service/role-mock.service";
import { sanitizeRoleText } from "@/features/roles/service/role-form.service";
import type { RoleFormValues, RoleRecord } from "@/features/roles/types/role.types";

type UseRolesStateResult = {
  currentPage: number;
  deleteRole: (roleId: string) => boolean;
  filteredRolesCount: number;
  globalFilter: string;
  isLoading: boolean;
  paginatedRoles: RoleRecord[];
  pageCount: number;
  pageSize: number;
  roles: RoleRecord[];
  setCurrentPage: (page: number) => void;
  setGlobalFilter: (value: string) => void;
  setPageSize: (value: number) => void;
  totalRolesCount: number;
  submitRole: (values: RoleFormValues, editingRoleId?: string) => RoleRecord;
};

export function useRolesState(): UseRolesStateResult {
  const [roles, setRoles] = useState<RoleRecord[]>(() => getMockRoles());
  const [currentPage, setCurrentPage] = useState(1);
  const [globalFilter, setGlobalFilterState] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [pageSize, setPageSizeState] = useState<number>(ROLE_PAGE_SIZE);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsLoading(false), ROLE_LOADING_DELAY_MS);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const normalizedFilter = globalFilter.trim().toLocaleLowerCase();
  const filteredRoles = roles.filter((role) => {
    if (!normalizedFilter) {
      return true;
    }

    return role.name.toLocaleLowerCase().includes(normalizedFilter);
  });

  const pageCount = Math.max(1, Math.ceil(filteredRoles.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, pageCount);
  const pageStart = (safeCurrentPage - 1) * pageSize;
  const paginatedRoles = filteredRoles.slice(pageStart, pageStart + pageSize);

  function resetToFirstPage() {
    setCurrentPage(1);
  }

  function setCurrentPageSafe(page: number) {
    setCurrentPage(Math.max(1, page));
  }

  function setGlobalFilter(value: string) {
    setGlobalFilterState(value);
    resetToFirstPage();
  }

  function setPageSize(value: number) {
    if (!ROLE_PAGE_SIZE_OPTIONS.includes(value as (typeof ROLE_PAGE_SIZE_OPTIONS)[number])) {
      return;
    }

    setPageSizeState(value);
    resetToFirstPage();
  }

  function submitRole(values: RoleFormValues, editingRoleId?: string) {
    const existingRole = roles.find((role) => role.id === editingRoleId);
    const sanitizedRole: RoleRecord = {
      id: editingRoleId ?? createRoleId(),
      name: sanitizeRoleText(values.name),
      description: sanitizeRoleText(values.description),
      memberCount: existingRole?.memberCount ?? 0,
      isInUse: existingRole?.isInUse ?? false,
    };

    setRoles((currentRoles) => {
      if (!editingRoleId) {
        return [sanitizedRole, ...currentRoles];
      }

      return currentRoles.map((role) => (role.id === editingRoleId ? sanitizedRole : role));
    });
    resetToFirstPage();

    return sanitizedRole;
  }

  function deleteRole(roleId: string) {
    const role = roles.find((currentRole) => currentRole.id === roleId);

    if (!role || role.isInUse) {
      return false;
    }

    setRoles((currentRoles) => currentRoles.filter((currentRole) => currentRole.id !== roleId));
    resetToFirstPage();
    return true;
  }

  return {
    roles,
    totalRolesCount: roles.length,
    paginatedRoles,
    filteredRolesCount: filteredRoles.length,
    globalFilter,
    pageCount,
    pageSize,
    currentPage: safeCurrentPage,
    setCurrentPage: setCurrentPageSafe,
    setGlobalFilter,
    setPageSize,
    submitRole,
    deleteRole,
    isLoading,
  };
}
