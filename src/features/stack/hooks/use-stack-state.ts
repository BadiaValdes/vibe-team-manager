"use client";

import { useEffect, useState } from "react";
import {
  STACK_LOADING_DELAY_MS,
  STACK_PAGE_SIZE,
  STACK_PAGE_SIZE_OPTIONS,
} from "@/features/stack/constants/stack.constants";
import { sanitizeStackText } from "@/features/stack/service/stack-form.service";
import { createStackId, getMockStacks } from "@/features/stack/service/stack-mock.service";
import { stackMatchesTechnologyFilter } from "@/features/stack/service/stack-relationship.service";
import type {
  StackFormValues,
  StackRecord,
} from "@/features/stack/types/stack.types";

type UseStackStateResult = {
  currentPage: number;
  deleteStack: (stackId: string) => boolean;
  filteredStacksCount: number;
  globalFilter: string;
  isLoading: boolean;
  pageCount: number;
  pageSize: number;
  paginatedStacks: StackRecord[];
  setCurrentPage: (page: number) => void;
  setGlobalFilter: (value: string) => void;
  setPageSize: (value: number) => void;
  setTechnologyFilter: (value: string) => void;
  stacks: StackRecord[];
  submitStack: (values: StackFormValues, editingStackId?: string) => StackRecord;
  technologyFilter: string;
  totalStacksCount: number;
};

function createTimestamp() {
  return new Date().toISOString();
}

export function useStackState(): UseStackStateResult {
  const [stacks, setStacks] = useState<StackRecord[]>(() => getMockStacks());
  const [currentPage, setCurrentPage] = useState(1);
  const [globalFilter, setGlobalFilterState] = useState("");
  const [technologyFilter, setTechnologyFilterState] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [pageSize, setPageSizeState] = useState<number>(STACK_PAGE_SIZE);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsLoading(false), STACK_LOADING_DELAY_MS);
    return () => window.clearTimeout(timeoutId);
  }, []);

  const normalizedFilter = globalFilter.trim().toLocaleLowerCase();
  const filteredStacks = stacks.filter((stack) => {
    const matchesName = !normalizedFilter
      || stack.name.toLocaleLowerCase().includes(normalizedFilter);
    const matchesTechnology = stackMatchesTechnologyFilter(stack, technologyFilter);

    return matchesName && matchesTechnology;
  });

  const pageCount = Math.max(1, Math.ceil(filteredStacks.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, pageCount);
  const pageStart = (safeCurrentPage - 1) * pageSize;
  const paginatedStacks = filteredStacks.slice(pageStart, pageStart + pageSize);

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

  function setTechnologyFilter(value: string) {
    setTechnologyFilterState(value);
    resetToFirstPage();
  }

  function setPageSize(value: number) {
    if (!STACK_PAGE_SIZE_OPTIONS.includes(value as (typeof STACK_PAGE_SIZE_OPTIONS)[number])) {
      return;
    }

    setPageSizeState(value);
    resetToFirstPage();
  }

  function submitStack(values: StackFormValues, editingStackId?: string) {
    const timestamp = createTimestamp();
    const existingStack = stacks.find((stack) => stack.id === editingStackId);
    const sanitizedStack: StackRecord = {
      id: editingStackId ?? createStackId(),
      name: sanitizeStackText(values.name),
      description: sanitizeStackText(values.description),
      technologyIds: values.technologyIds,
      createdAt: existingStack?.createdAt ?? timestamp,
      updatedAt: timestamp,
    };

    setStacks((currentStacks) => {
      if (!editingStackId) {
        return [sanitizedStack, ...currentStacks];
      }

      return currentStacks.map((stack) =>
        stack.id === editingStackId ? sanitizedStack : stack,
      );
    });
    resetToFirstPage();
    return sanitizedStack;
  }

  function deleteStack(stackId: string) {
    const exists = stacks.some((stack) => stack.id === stackId);
    if (!exists) {
      return false;
    }

    setStacks((currentStacks) => currentStacks.filter((stack) => stack.id !== stackId));
    resetToFirstPage();
    return true;
  }

  return {
    stacks,
    totalStacksCount: stacks.length,
    paginatedStacks,
    filteredStacksCount: filteredStacks.length,
    globalFilter,
    technologyFilter,
    pageCount,
    pageSize,
    currentPage: safeCurrentPage,
    setCurrentPage: setCurrentPageSafe,
    setGlobalFilter,
    setTechnologyFilter,
    setPageSize,
    submitStack,
    deleteStack,
    isLoading,
  };
}
