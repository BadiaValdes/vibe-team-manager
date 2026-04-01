import type { TechnologyRecord } from "@/features/technologies/types/technology.types";

export type StackRecord = {
  createdAt: string;
  description: string;
  id: string;
  name: string;
  technologyIds: string[];
  updatedAt: string;
};

export type StackFormValues = {
  description: string;
  name: string;
  technologyIds: string[];
};

export type StackTechnologyOption = {
  description: string;
  id: string;
  name: string;
};

export type StackViewRecord = StackRecord & {
  technologies: TechnologyRecord[];
};
