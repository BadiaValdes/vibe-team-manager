"use client";

import { useEffect, useState } from "react";
import {
  COLLABORATOR_LOADING_DELAY_MS,
  COLLABORATOR_PAGE_SIZE,
  COLLABORATOR_PAGE_SIZE_OPTIONS,
} from "@/features/collaborators/constants/collaborator.constants";
import {
} from "@/features/collaborators/service/collaborator-form.service";
import {
  collaboratorMatchesRoleFilter,
  collaboratorMatchesStackTechnologyFilter,
} from "@/features/collaborators/service/collaborator-relationship.service";
import {
  deleteCollaboratorById,
  getCollaboratorStoreSnapshot,
  subscribeToCollaboratorStore,
  upsertCollaboratorFromFormValues,
} from "@/features/collaborators/service/collaborator-store.service";
import type {
  CollaboratorFormValues,
  CollaboratorRecord,
} from "@/features/collaborators/types/collaborator.types";

type UseCollaboratorsStateResult = {
  collaborators: CollaboratorRecord[];
  currentPage: number;
  deleteCollaborator: (collaboratorId: string) => boolean;
  filteredCollaboratorsCount: number;
  isLoading: boolean;
  pageCount: number;
  pageSize: number;
  paginatedCollaborators: CollaboratorRecord[];
  profileFilter: string;
  roleFilter: string;
  setCurrentPage: (page: number) => void;
  setPageSize: (value: number) => void;
  setProfileFilter: (value: string) => void;
  setRoleFilter: (value: string) => void;
  setStackTechnologyFilter: (value: string) => void;
  stackTechnologyFilter: string;
  submitCollaborator: (
    values: CollaboratorFormValues,
    editingCollaboratorId?: string,
  ) => CollaboratorRecord;
  totalCollaboratorsCount: number;
};

export function useCollaboratorsState(): UseCollaboratorsStateResult {
  const [collaborators, setCollaborators] = useState<CollaboratorRecord[]>(() =>
    getCollaboratorStoreSnapshot(),
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [profileFilter, setProfileFilterState] = useState("");
  const [stackTechnologyFilter, setStackTechnologyFilterState] = useState("");
  const [roleFilter, setRoleFilterState] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [pageSize, setPageSizeState] = useState<number>(COLLABORATOR_PAGE_SIZE);

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setIsLoading(false),
      COLLABORATOR_LOADING_DELAY_MS,
    );

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(
    () => subscribeToCollaboratorStore(() => setCollaborators(getCollaboratorStoreSnapshot())),
    [],
  );

  const normalizedProfileFilter = profileFilter.trim().toLocaleLowerCase();
  const filteredCollaborators = collaborators.filter((collaborator) => {
    const matchesProfile = !normalizedProfileFilter
      || collaborator.name.toLocaleLowerCase().includes(normalizedProfileFilter)
      || collaborator.email.toLocaleLowerCase().includes(normalizedProfileFilter);

    return (
      matchesProfile
      && collaboratorMatchesStackTechnologyFilter(collaborator, stackTechnologyFilter)
      && collaboratorMatchesRoleFilter(collaborator, roleFilter)
    );
  });

  const pageCount = Math.max(1, Math.ceil(filteredCollaborators.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, pageCount);
  const pageStart = (safeCurrentPage - 1) * pageSize;
  const paginatedCollaborators = filteredCollaborators.slice(pageStart, pageStart + pageSize);

  function resetToFirstPage() {
    setCurrentPage(1);
  }

  function setCurrentPageSafe(page: number) {
    setCurrentPage(Math.max(1, page));
  }

  function setProfileFilter(value: string) {
    setProfileFilterState(value);
    resetToFirstPage();
  }

  function setStackTechnologyFilter(value: string) {
    setStackTechnologyFilterState(value);
    resetToFirstPage();
  }

  function setRoleFilter(value: string) {
    setRoleFilterState(value);
    resetToFirstPage();
  }

  function setPageSize(value: number) {
    if (
      !COLLABORATOR_PAGE_SIZE_OPTIONS.includes(
        value as (typeof COLLABORATOR_PAGE_SIZE_OPTIONS)[number],
      )
    ) {
      return;
    }

    setPageSizeState(value);
    resetToFirstPage();
  }

  function submitCollaborator(
    values: CollaboratorFormValues,
    editingCollaboratorId?: string,
  ) {
    const sanitizedCollaborator = upsertCollaboratorFromFormValues(values, editingCollaboratorId);
    resetToFirstPage();

    return sanitizedCollaborator;
  }

  function deleteCollaborator(collaboratorId: string) {
    const didDelete = deleteCollaboratorById(collaboratorId);

    if (!didDelete) {
      return false;
    }

    resetToFirstPage();
    return true;
  }

  return {
    collaborators,
    totalCollaboratorsCount: collaborators.length,
    paginatedCollaborators,
    filteredCollaboratorsCount: filteredCollaborators.length,
    profileFilter,
    stackTechnologyFilter,
    roleFilter,
    pageCount,
    pageSize,
    currentPage: safeCurrentPage,
    setCurrentPage: setCurrentPageSafe,
    setProfileFilter,
    setStackTechnologyFilter,
    setRoleFilter,
    setPageSize,
    submitCollaborator,
    deleteCollaborator,
    isLoading,
  };
}
