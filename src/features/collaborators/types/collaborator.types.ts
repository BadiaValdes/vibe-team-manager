import type { RoleRecord } from "@/features/roles/types/role.types";
import type { StackRecord } from "@/features/stack/types/stack.types";
import type { TechnologyRecord } from "@/features/technologies/types/technology.types";

export type CollaboratorTechnologyAssignment = {
  level: number;
  technologyId: string;
};

export type CollaboratorTechnologyAssignmentFormValue = {
  level: string;
  technologyId: string;
};

export type CollaboratorTechnologyViewRecord = TechnologyRecord & {
  level: number;
  levelLabel: string;
};

export type CollaboratorRecord = {
  age: number;
  country: string;
  createdAt: string;
  description: string;
  email: string;
  id: string;
  name: string;
  phone: string;
  photoUrl: string;
  roleIds: string[];
  stackIds: string[];
  technologyAssignments: CollaboratorTechnologyAssignment[];
  yearsOfExperience: number;
};

export type CollaboratorFormValues = {
  age: string;
  country: string;
  createdAt: string;
  description: string;
  email: string;
  name: string;
  phone: string;
  roleIds: string[];
  stackIds: string[];
  technologyAssignments: CollaboratorTechnologyAssignmentFormValue[];
  yearsOfExperience: string;
};

export type CollaboratorRelatedOption = {
  description: string;
  id: string;
  name: string;
};

export type CollaboratorViewRecord = CollaboratorRecord & {
  createdAtLabel: string;
  roles: RoleRecord[];
  stacks: StackRecord[];
  technologies: CollaboratorTechnologyViewRecord[];
  yearsOfExperienceLabel: string;
};
