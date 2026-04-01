"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useStackState } from "@/features/stack/hooks/use-stack-state";
import {
  createStackFormSchema,
  getStackFormDefaultValues,
} from "@/features/stack/service/stack-form.service";
import {
  getTechnologyOptions,
  mapStackToViewRecord,
} from "@/features/stack/service/stack-relationship.service";
import type {
  StackFormValues,
  StackRecord,
  StackTechnologyOption,
  StackViewRecord,
} from "@/features/stack/types/stack.types";

type UseStackControllerResult = {
  currentPage: number;
  deleteDialogStack: StackRecord | null;
  detailDialogStack: StackViewRecord | null;
  emptyMessage: string;
  filteredStacksCount: number;
  formDefaultValues: StackFormValues;
  formDescription: string;
  formOpen: boolean;
  formSchema: ReturnType<typeof createStackFormSchema>;
  formSubmitLabel: string;
  formTitle: string;
  globalFilter: string;
  isLoading: boolean;
  onConfirmDelete: () => void;
  onCreateStack: () => void;
  onDeleteDialogChange: (open: boolean) => void;
  onDetailDialogChange: (open: boolean) => void;
  onEditStack: (stack: StackRecord) => void;
  onFormOpenChange: (open: boolean) => void;
  onGlobalFilterChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (value: number) => void;
  onRequestDeleteStack: (stack: StackRecord) => void;
  onRequestStackDetails: (stack: StackRecord) => void;
  onSubmitStack: (values: StackFormValues) => Promise<void>;
  onTechnologyFilterChange: (value: string) => void;
  pageCount: number;
  pageSize: number;
  stackTechnologyOptions: StackTechnologyOption[];
  stacks: StackViewRecord[];
  technologyFilter: string;
  totalStacksCount: number;
};

export function useStackController(): UseStackControllerResult {
  const {
    currentPage,
    deleteStack,
    filteredStacksCount,
    globalFilter,
    isLoading,
    pageCount,
    pageSize,
    paginatedStacks,
    setCurrentPage,
    setGlobalFilter,
    setPageSize,
    setTechnologyFilter,
    submitStack,
    technologyFilter,
    totalStacksCount,
  } = useStackState();
  const [formOpen, setFormOpen] = useState(false);
  const [editingStack, setEditingStack] = useState<StackRecord | null>(null);
  const [deleteDialogStack, setDeleteDialogStack] = useState<StackRecord | null>(null);
  const [detailDialogStack, setDetailDialogStack] = useState<StackViewRecord | null>(null);

  async function onSubmitStack(values: StackFormValues) {
    const savedStack = submitStack(values, editingStack?.id);

    if (editingStack) {
      toast.success(`Updated ${savedStack.name}.`);
    } else {
      toast.success(`Created ${savedStack.name}.`);
    }

    setFormOpen(false);
    setEditingStack(null);
  }

  function onCreateStack() {
    setEditingStack(null);
    setFormOpen(true);
  }

  function onEditStack(stack: StackRecord) {
    setEditingStack(stack);
    setFormOpen(true);
  }

  function onRequestDeleteStack(stack: StackRecord) {
    setDeleteDialogStack(stack);
  }

  function onRequestStackDetails(stack: StackRecord) {
    setDetailDialogStack(mapStackToViewRecord(stack));
  }

  function onConfirmDelete() {
    if (!deleteDialogStack) {
      return;
    }

    const didDelete = deleteStack(deleteDialogStack.id);
    if (!didDelete) {
      return;
    }

    toast.success(`Deleted ${deleteDialogStack.name}.`);
    setDeleteDialogStack(null);
  }

  function onFormOpenChange(open: boolean) {
    setFormOpen(open);
    if (!open) {
      setEditingStack(null);
    }
  }

  function onDeleteDialogChange(open: boolean) {
    if (!open) {
      setDeleteDialogStack(null);
    }
  }

  function onDetailDialogChange(open: boolean) {
    if (!open) {
      setDetailDialogStack(null);
    }
  }

  return {
    stacks: paginatedStacks.map((stack) => mapStackToViewRecord(stack)),
    currentPage,
    pageCount,
    pageSize,
    isLoading,
    totalStacksCount,
    filteredStacksCount,
    globalFilter,
    technologyFilter,
    formOpen,
    deleteDialogStack,
    detailDialogStack,
    formSchema: createStackFormSchema(),
    formDefaultValues: getStackFormDefaultValues(editingStack),
    formTitle: editingStack ? "Edit stack" : "Create stack",
    formDescription: editingStack
      ? "Update the stack composition and its associated technologies."
      : "Create a new reusable technology stack from the available technologies.",
    formSubmitLabel: editingStack ? "Save changes" : "Create stack",
    emptyMessage: globalFilter || technologyFilter
      ? "No stacks match the current filters."
      : "No stacks have been created yet.",
    stackTechnologyOptions: getTechnologyOptions(),
    onGlobalFilterChange: setGlobalFilter,
    onTechnologyFilterChange: setTechnologyFilter,
    onPageChange: setCurrentPage,
    onPageSizeChange: setPageSize,
    onSubmitStack,
    onCreateStack,
    onEditStack,
    onRequestDeleteStack,
    onRequestStackDetails,
    onConfirmDelete,
    onFormOpenChange,
    onDeleteDialogChange,
    onDetailDialogChange,
  };
}
