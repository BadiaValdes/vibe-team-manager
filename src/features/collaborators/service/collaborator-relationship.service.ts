import { getMockRoles } from "@/features/roles/service/role-mock.service";
import type { RoleRecord } from "@/features/roles/types/role.types";
import { getMockStacks } from "@/features/stack/service/stack-mock.service";
import type { StackRecord } from "@/features/stack/types/stack.types";
import { getMockTechnologies } from "@/features/technologies/service/technology-mock.service";
import type {
  CollaboratorRecord,
  CollaboratorRelatedOption,
  CollaboratorTechnologyViewRecord,
  CollaboratorViewRecord,
} from "@/features/collaborators/types/collaborator.types";

function mapRecordsById<T extends { id: string }>(records: T[]) {
  return new Map(records.map((record) => [record.id, record]));
}

function formatCollaboratorDate(createdAt: string) {
  const [year, month, day] = createdAt.split("-").map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  }).format(utcDate);
}

export function getCollaboratorTechnologyOptions(): CollaboratorRelatedOption[] {
  return getMockTechnologies().map((technology) => ({
    id: technology.id,
    name: technology.name,
    description: technology.description,
  }));
}

export function getCollaboratorStackOptions(): CollaboratorRelatedOption[] {
  return getMockStacks().map((stack) => ({
    id: stack.id,
    name: stack.name,
    description: stack.description,
  }));
}

export function getCollaboratorRoleOptions(): CollaboratorRelatedOption[] {
  return getMockRoles().map((role) => ({
    id: role.id,
    name: role.name,
    description: role.description,
  }));
}

export function mapCollaboratorTechnologyAssignments(
  assignments: CollaboratorRecord["technologyAssignments"],
  technologies = getMockTechnologies(),
): CollaboratorTechnologyViewRecord[] {
  const technologyMap = mapRecordsById(technologies);

  return assignments
    .map((assignment) => {
      const technology = technologyMap.get(assignment.technologyId);

      if (!technology) {
        return null;
      }

      return {
        ...technology,
        level: assignment.level,
        levelLabel: `Level ${assignment.level}/5`,
      };
    })
    .filter((technology): technology is CollaboratorTechnologyViewRecord => Boolean(technology));
}

export function mapCollaboratorStackIds(
  stackIds: string[],
  stacks = getMockStacks(),
): StackRecord[] {
  const stackMap = mapRecordsById(stacks);

  return stackIds
    .map((stackId) => stackMap.get(stackId))
    .filter((stack): stack is StackRecord => Boolean(stack));
}

export function mapCollaboratorRoleIds(
  roleIds: string[],
  roles = getMockRoles(),
): RoleRecord[] {
  const roleMap = mapRecordsById(roles);

  return roleIds
    .map((roleId) => roleMap.get(roleId))
    .filter((role): role is RoleRecord => Boolean(role));
}

export function mapCollaboratorToViewRecord(
  collaborator: CollaboratorRecord,
  technologies = getMockTechnologies(),
  stacks = getMockStacks(),
  roles = getMockRoles(),
): CollaboratorViewRecord {
  return {
    ...collaborator,
    createdAtLabel: formatCollaboratorDate(collaborator.createdAt),
    yearsOfExperienceLabel: `${collaborator.yearsOfExperience} year${
      collaborator.yearsOfExperience === 1 ? "" : "s"
    }`,
    technologies: mapCollaboratorTechnologyAssignments(
      collaborator.technologyAssignments,
      technologies,
    ),
    stacks: mapCollaboratorStackIds(collaborator.stackIds, stacks),
    roles: mapCollaboratorRoleIds(collaborator.roleIds, roles),
  };
}

export function collaboratorMatchesStackTechnologyFilter(
  collaborator: CollaboratorRecord,
  filterValue: string,
  technologies = getMockTechnologies(),
  stacks = getMockStacks(),
) {
  const normalizedFilter = filterValue.trim().toLocaleLowerCase();

  if (!normalizedFilter) {
    return true;
  }

  const hasMatchingTechnology = mapCollaboratorTechnologyAssignments(
    collaborator.technologyAssignments,
    technologies,
  ).some((technology) => technology.name.toLocaleLowerCase().includes(normalizedFilter));
  const hasMatchingStack = mapCollaboratorStackIds(collaborator.stackIds, stacks).some((stack) =>
    stack.name.toLocaleLowerCase().includes(normalizedFilter),
  );

  return hasMatchingTechnology || hasMatchingStack;
}

export function collaboratorMatchesRoleFilter(
  collaborator: CollaboratorRecord,
  filterValue: string,
  roles = getMockRoles(),
) {
  const normalizedFilter = filterValue.trim().toLocaleLowerCase();

  if (!normalizedFilter) {
    return true;
  }

  return mapCollaboratorRoleIds(collaborator.roleIds, roles).some((role) =>
    role.name.toLocaleLowerCase().includes(normalizedFilter),
  );
}
