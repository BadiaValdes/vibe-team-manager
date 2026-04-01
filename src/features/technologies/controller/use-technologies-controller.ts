"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { FieldConfig } from "@/components/ui/dynamic-form";
import { useTechnologiesState } from "@/features/technologies/hooks/use-technologies-state";
import {
  createTechnologyFormSchema,
  getTechnologyFormDefaultValues,
} from "@/features/technologies/service/technology-form.service";
import { mapTechnologyToTableRecord } from "@/features/technologies/service/technology-years.service";
import type {
  TechnologyFormValues,
  TechnologyRecord,
  TechnologyTableRecord,
} from "@/features/technologies/types/technology.types";

type UseTechnologiesControllerResult = {
  currentPage: number;
  deleteDialogTechnology: TechnologyRecord | null;
  emptyMessage: string;
  filteredTechnologiesCount: number;
  formDefaultValues: TechnologyFormValues;
  formDescription: string;
  formFields: FieldConfig<TechnologyFormValues>[];
  formOpen: boolean;
  formSchema: ReturnType<typeof createTechnologyFormSchema>;
  formSubmitLabel: string;
  formTitle: string;
  globalFilter: string;
  isLoading: boolean;
  onConfirmDelete: () => void;
  onCreateTechnology: () => void;
  onDeleteDialogChange: (open: boolean) => void;
  onEditTechnology: (technology: TechnologyRecord) => void;
  onFormOpenChange: (open: boolean) => void;
  onGlobalFilterChange: (value: string) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (value: number) => void;
  onRequestDeleteTechnology: (technology: TechnologyRecord) => void;
  onSubmitTechnology: (values: TechnologyFormValues) => Promise<void>;
  pageCount: number;
  pageSize: number;
  technologies: TechnologyTableRecord[];
  totalTechnologiesCount: number;
};

const technologyFormFields: FieldConfig<TechnologyFormValues>[] = [
  {
    name: "name",
    label: "Name",
    placeholder: "e.g. React",
  },
  {
    name: "description",
    label: "Description",
    placeholder: "Summarize what the technology is used for.",
  },
  {
    name: "launchDate",
    label: "Launch date",
    type: "date",
    placeholder: "YYYY-MM-DD",
  },
];

export function useTechnologiesController(): UseTechnologiesControllerResult {
  const {
    currentPage,
    deleteTechnology,
    filteredTechnologiesCount,
    globalFilter,
    isLoading,
    pageCount,
    pageSize,
    paginatedTechnologies,
    setCurrentPage,
    setGlobalFilter,
    setPageSize,
    submitTechnology,
    technologies,
    totalTechnologiesCount,
  } = useTechnologiesState();
  const [formOpen, setFormOpen] = useState(false);
  const [editingTechnology, setEditingTechnology] =
    useState<TechnologyRecord | null>(null);
  const [deleteDialogTechnology, setDeleteDialogTechnology] =
    useState<TechnologyRecord | null>(null);

  const formSchema = createTechnologyFormSchema(
    technologies,
    editingTechnology?.id,
  );

  async function onSubmitTechnology(values: TechnologyFormValues) {
    const savedTechnology = submitTechnology(values, editingTechnology?.id);

    if (editingTechnology) {
      toast.success(`Updated ${savedTechnology.name}.`);
    } else {
      toast.success(`Created ${savedTechnology.name}.`);
    }

    setFormOpen(false);
    setEditingTechnology(null);
  }

  function onCreateTechnology() {
    setEditingTechnology(null);
    setFormOpen(true);
  }

  function onEditTechnology(technology: TechnologyRecord) {
    setEditingTechnology(technology);
    setFormOpen(true);
  }

  function onRequestDeleteTechnology(technology: TechnologyRecord) {
    setDeleteDialogTechnology(technology);
  }

  function onConfirmDelete() {
    if (!deleteDialogTechnology) {
      return;
    }

    const didDelete = deleteTechnology(deleteDialogTechnology.id);

    if (!didDelete) {
      return;
    }

    toast.success(`Deleted ${deleteDialogTechnology.name}.`);
    setDeleteDialogTechnology(null);
  }

  function onFormOpenChange(open: boolean) {
    setFormOpen(open);

    if (!open) {
      setEditingTechnology(null);
    }
  }

  function onDeleteDialogChange(open: boolean) {
    if (!open) {
      setDeleteDialogTechnology(null);
    }
  }

  return {
    technologies: paginatedTechnologies.map((technology) =>
      mapTechnologyToTableRecord(technology),
    ),
    currentPage,
    pageCount,
    pageSize,
    isLoading,
    totalTechnologiesCount,
    filteredTechnologiesCount,
    globalFilter,
    formOpen,
    deleteDialogTechnology,
    formFields: technologyFormFields,
    formSchema,
    formDefaultValues: getTechnologyFormDefaultValues(editingTechnology),
    formTitle: editingTechnology ? "Edit technology" : "Create technology",
    formDescription: editingTechnology
      ? "Update the shared technology details used across the workspace."
      : "Add a new language, framework, or tool to the nomenclators catalog.",
    formSubmitLabel: editingTechnology ? "Save changes" : "Create technology",
    emptyMessage: globalFilter
      ? "No technologies match the current name filter."
      : "No technologies have been created yet.",
    onGlobalFilterChange: setGlobalFilter,
    onPageChange: setCurrentPage,
    onPageSizeChange: setPageSize,
    onSubmitTechnology,
    onCreateTechnology,
    onEditTechnology,
    onRequestDeleteTechnology,
    onConfirmDelete,
    onFormOpenChange,
    onDeleteDialogChange,
  };
}
