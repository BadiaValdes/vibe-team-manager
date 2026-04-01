import { sanitizeStackText } from "@/features/stack/service/stack-form.service";
import type { StackRecord } from "@/features/stack/types/stack.types";

const seedStacks = [
  {
    id: "stack-mern",
    name: "MERN",
    description: "JavaScript-first stack for modern full-stack web products.",
    technologyIds: [
      "technology-mongodb",
      "technology-express",
      "technology-react",
      "technology-nodejs",
    ],
    createdAt: "2026-03-01T10:00:00.000Z",
    updatedAt: "2026-03-01T10:00:00.000Z",
  },
  {
    id: "stack-mean",
    name: "MEAN",
    description: "Angular-based alternative to MERN for structured enterprise apps.",
    technologyIds: [
      "technology-mongodb",
      "technology-express",
      "technology-angular",
      "technology-nodejs",
    ],
    createdAt: "2026-03-02T10:00:00.000Z",
    updatedAt: "2026-03-02T10:00:00.000Z",
  },
  {
    id: "stack-lamp",
    name: "LAMP",
    description: "Classic open-source stack for server-rendered web platforms.",
    technologyIds: [
      "technology-linux",
      "technology-apache",
      "technology-mysql",
      "technology-php",
    ],
    createdAt: "2026-03-03T10:00:00.000Z",
    updatedAt: "2026-03-03T10:00:00.000Z",
  },
  {
    id: "stack-jamstack",
    name: "JAMstack",
    description: "Static-first delivery model built around frontend rendering and APIs.",
    technologyIds: [
      "technology-javascript",
      "technology-apis",
      "technology-markup",
    ],
    createdAt: "2026-03-04T10:00:00.000Z",
    updatedAt: "2026-03-04T10:00:00.000Z",
  },
  {
    id: "stack-fullstack-web",
    name: "FullStack Web",
    description: "Cloud-ready web stack for frontend, backend, data, and deployment.",
    technologyIds: [
      "technology-angular",
      "technology-nodejs",
      "technology-postgresql",
      "technology-gcp",
    ],
    createdAt: "2026-03-05T10:00:00.000Z",
    updatedAt: "2026-03-05T10:00:00.000Z",
  },
];

function mapSeedStack(stack: (typeof seedStacks)[number]): StackRecord {
  return {
    id: stack.id,
    name: sanitizeStackText(stack.name),
    description: sanitizeStackText(stack.description),
    technologyIds: stack.technologyIds,
    createdAt: stack.createdAt,
    updatedAt: stack.updatedAt,
  };
}

export function getMockStacks(): StackRecord[] {
  return seedStacks.map(mapSeedStack);
}

export function createStackId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `stack-${Math.random().toString(36).slice(2, 10)}`;
}
