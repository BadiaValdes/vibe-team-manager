import type { RoleRecord } from "@/features/roles/types/role.types";
import { sanitizeRoleText } from "@/features/roles/service/role-form.service";

const seedRoles = [
  {
    id: "role-technical-lead",
    name: "Technical Lead",
    description: "Guides technical direction, delivery sequencing, and implementation quality.",
    memberCount: 4,
  },
  {
    id: "role-qa",
    name: "QA",
    description: "Owns test planning, regression coverage, and release confidence.",
    memberCount: 3,
  },
  {
    id: "role-project-manager",
    name: "Project Manager",
    description: "Coordinates scope, deadlines, risks, and stakeholder communication.",
    memberCount: 2,
  },
  {
    id: "role-developer",
    name: "Developer",
    description: "Builds product features, resolves defects, and maintains code quality.",
    memberCount: 12,
  },
  {
    id: "role-devops",
    name: "DevOps Engineer",
    description: "Maintains delivery pipelines, cloud infrastructure, and observability tooling.",
    memberCount: 1,
  },
  {
    id: "role-ux",
    name: "UX Designer",
    description: "Shapes flows, interaction quality, and interface coherence.",
    memberCount: 0,
  },
];

function mapSeedRole(role: (typeof seedRoles)[number]): RoleRecord {
  return {
    id: role.id,
    name: sanitizeRoleText(role.name),
    description: sanitizeRoleText(role.description),
    memberCount: role.memberCount,
    isInUse: role.memberCount > 0,
  };
}

export function getMockRoles(): RoleRecord[] {
  return seedRoles.map(mapSeedRole);
}

export function createRoleId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `role-${Math.random().toString(36).slice(2, 10)}`;
}
