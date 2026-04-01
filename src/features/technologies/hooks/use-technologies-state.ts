"use client";

import { useEffect, useState } from "react";
import {
  TECHNOLOGY_LOADING_DELAY_MS,
  TECHNOLOGY_PAGE_SIZE,
  TECHNOLOGY_PAGE_SIZE_OPTIONS,
} from "@/features/technologies/constants/technology.constants";
import {
  sanitizeTechnologyText,
} from "@/features/technologies/service/technology-form.service";
import {
  createTechnologyId,
  getMockTechnologies,
} from "@/features/technologies/service/technology-mock.service";
import type {
  TechnologyFormValues,
  TechnologyRecord,
} from "@/features/technologies/types/technology.types";

type UseTechnologiesStateResult = {
  currentPage: number;
  deleteTechnology: (technologyId: string) => boolean;
  filteredTechnologiesCount: number;
  globalFilter: string;
  isLoading: boolean;
  pageCount: number;
  pageSize: number;
  paginatedTechnologies: TechnologyRecord[];
  setCurrentPage: (page: number) => void;
  setGlobalFilter: (value: string) => void;
  setPageSize: (value: number) => void;
  submitTechnology: (
    values: TechnologyFormValues,
    editingTechnologyId?: string,
  ) => TechnologyRecord;
  technologies: TechnologyRecord[];
  totalTechnologiesCount: number;
};

export function useTechnologiesState(): UseTechnologiesStateResult {
  const [technologies, setTechnologies] = useState<TechnologyRecord[]>(() =>
    getMockTechnologies(),
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [globalFilter, setGlobalFilterState] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [pageSize, setPageSizeState] = useState<number>(TECHNOLOGY_PAGE_SIZE);

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setIsLoading(false),
      TECHNOLOGY_LOADING_DELAY_MS,
    );

    return () => window.clearTimeout(timeoutId);
  }, []);

  const normalizedFilter = globalFilter.trim().toLocaleLowerCase();
  const filteredTechnologies = technologies.filter((technology) => {
    if (!normalizedFilter) {
      return true;
    }

    return technology.name.toLocaleLowerCase().includes(normalizedFilter);
  });

  const pageCount = Math.max(1, Math.ceil(filteredTechnologies.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, pageCount);
  const pageStart = (safeCurrentPage - 1) * pageSize;
  const paginatedTechnologies = filteredTechnologies.slice(
    pageStart,
    pageStart + pageSize,
  );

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
    if (
      !TECHNOLOGY_PAGE_SIZE_OPTIONS.includes(
        value as (typeof TECHNOLOGY_PAGE_SIZE_OPTIONS)[number],
      )
    ) {
      return;
    }

    setPageSizeState(value);
    resetToFirstPage();
  }

  function submitTechnology(
    values: TechnologyFormValues,
    editingTechnologyId?: string,
  ) {
    const sanitizedTechnology: TechnologyRecord = {
      id: editingTechnologyId ?? createTechnologyId(),
      name: sanitizeTechnologyText(values.name),
      description: sanitizeTechnologyText(values.description),
      launchDate: values.launchDate.trim() || undefined,
    };

    setTechnologies((currentTechnologies) => {
      if (!editingTechnologyId) {
        return [sanitizedTechnology, ...currentTechnologies];
      }

      return currentTechnologies.map((technology) =>
        technology.id === editingTechnologyId ? sanitizedTechnology : technology,
      );
    });
    resetToFirstPage();

    return sanitizedTechnology;
  }

  function deleteTechnology(technologyId: string) {
    const exists = technologies.some((technology) => technology.id === technologyId);

    if (!exists) {
      return false;
    }

    setTechnologies((currentTechnologies) =>
      currentTechnologies.filter((technology) => technology.id !== technologyId),
    );
    resetToFirstPage();

    return true;
  }

  return {
    technologies,
    totalTechnologiesCount: technologies.length,
    paginatedTechnologies,
    filteredTechnologiesCount: filteredTechnologies.length,
    globalFilter,
    pageCount,
    pageSize,
    currentPage: safeCurrentPage,
    setCurrentPage: setCurrentPageSafe,
    setGlobalFilter,
    setPageSize,
    submitTechnology,
    deleteTechnology,
    isLoading,
  };
}
