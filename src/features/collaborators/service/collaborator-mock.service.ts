import { sanitizeCollaboratorText } from "@/features/collaborators/service/collaborator-form.service";
import type { CollaboratorRecord } from "@/features/collaborators/types/collaborator.types";

const seedCollaborators = [
  {
    id: "collaborator-alex-rivera",
    name: "Alex Rivera",
    description: "Frontend-oriented technical lead focused on scalable React platforms.",
    phone: "+1 555 0101",
    country: "United States",
    photoUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    age: 31,
    email: "alex.rivera@teman.dev",
    createdAt: "2026-03-10",
    yearsOfExperience: 8,
    technologyAssignments: [
      { technologyId: "technology-react", level: 5 },
      { technologyId: "technology-typescript", level: 4 },
      { technologyId: "technology-nodejs", level: 4 },
    ],
    stackIds: ["stack-mern", "stack-fullstack-web"],
    roleIds: ["role-technical-lead", "role-developer"],
  },
  {
    id: "collaborator-maya-chen",
    name: "Maya Chen",
    description: "Full-stack engineer with strong delivery habits across Angular and Node.js.",
    phone: "+65 6123 4421",
    country: "Singapore",
    photoUrl: "https://randomuser.me/api/portraits/women/44.jpg",
    age: 28,
    email: "maya.chen@teman.dev",
    createdAt: "2026-03-12",
    yearsOfExperience: 5,
    technologyAssignments: [
      { technologyId: "technology-angular", level: 4 },
      { technologyId: "technology-nodejs", level: 4 },
      { technologyId: "technology-postgresql", level: 3 },
    ],
    stackIds: ["stack-mean", "stack-fullstack-web"],
    roleIds: ["role-developer", "role-qa"],
  },
  {
    id: "collaborator-sofia-martin",
    name: "Sofia Martin",
    description: "Product-minded design leader who bridges UX strategy and modern web delivery.",
    phone: "+34 611 223 991",
    country: "Spain",
    photoUrl: "https://randomuser.me/api/portraits/women/68.jpg",
    age: 35,
    email: "sofia.martin@teman.dev",
    createdAt: "2026-03-14",
    yearsOfExperience: 11,
    technologyAssignments: [
      { technologyId: "technology-react", level: 4 },
      { technologyId: "technology-javascript", level: 5 },
      { technologyId: "technology-apis", level: 3 },
    ],
    stackIds: ["stack-jamstack", "stack-mern"],
    roleIds: ["role-project-manager", "role-ux"],
  },
  {
    id: "collaborator-daniel-ortiz",
    name: "Daniel Ortiz",
    description: "Infrastructure and backend specialist experienced in legacy modernization.",
    phone: "+52 55 3344 8899",
    country: "Mexico",
    photoUrl: "https://randomuser.me/api/portraits/men/75.jpg",
    age: 40,
    email: "daniel.ortiz@teman.dev",
    createdAt: "2026-03-16",
    yearsOfExperience: 14,
    technologyAssignments: [
      { technologyId: "technology-linux", level: 5 },
      { technologyId: "technology-apache", level: 4 },
      { technologyId: "technology-mysql", level: 4 },
      { technologyId: "technology-php", level: 3 },
    ],
    stackIds: ["stack-lamp"],
    roleIds: ["role-devops", "role-developer"],
  },
  {
    id: "collaborator-priya-nair",
    name: "Priya Nair",
    description: "Quality-focused collaborator with cloud testing and release automation experience.",
    phone: "+91 98765 44321",
    country: "India",
    photoUrl: "https://randomuser.me/api/portraits/women/52.jpg",
    age: 29,
    email: "priya.nair@teman.dev",
    createdAt: "2026-03-18",
    yearsOfExperience: 6,
    technologyAssignments: [
      { technologyId: "technology-react", level: 4 },
      { technologyId: "technology-docker", level: 3 },
      { technologyId: "technology-gcp", level: 2 },
    ],
    stackIds: ["stack-fullstack-web", "stack-mern"],
    roleIds: ["role-qa", "role-developer"],
  },
];

function mapSeedCollaborator(
  collaborator: (typeof seedCollaborators)[number],
): CollaboratorRecord {
  return {
    ...collaborator,
    name: sanitizeCollaboratorText(collaborator.name),
    description: sanitizeCollaboratorText(collaborator.description),
    phone: sanitizeCollaboratorText(collaborator.phone),
    country: sanitizeCollaboratorText(collaborator.country),
    email: sanitizeCollaboratorText(collaborator.email).toLocaleLowerCase(),
  };
}

export function getMockCollaborators(): CollaboratorRecord[] {
  return seedCollaborators.map(mapSeedCollaborator);
}

export function createCollaboratorId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `collaborator-${Math.random().toString(36).slice(2, 10)}`;
}
