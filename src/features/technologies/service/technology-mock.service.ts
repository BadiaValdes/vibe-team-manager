import type { TechnologyRecord } from "@/features/technologies/types/technology.types";
import { sanitizeTechnologyText } from "@/features/technologies/service/technology-form.service";

const seedTechnologies = [
  {
    id: "technology-react",
    name: "React",
    description: "Builds component-driven user interfaces for complex web applications.",
    launchDate: "2013-05-29",
  },
  {
    id: "technology-nextjs",
    name: "Next.js",
    description: "Provides routing, rendering, and delivery primitives for React products.",
    launchDate: "2016-10-25",
  },
  {
    id: "technology-typescript",
    name: "TypeScript",
    description: "Adds static typing and tooling support to JavaScript development.",
    launchDate: "2012-10-01",
  },
  {
    id: "technology-nodejs",
    name: "Node.js",
    description: "Runs JavaScript on the server and powers tooling across the stack.",
    launchDate: "2009-05-27",
  },
  {
    id: "technology-docker",
    name: "Docker",
    description: "Packages applications and dependencies into portable container images.",
    launchDate: "2013-03-20",
  },
  {
    id: "technology-mongodb",
    name: "MongoDB",
    description: "Stores flexible document data for application backends.",
    launchDate: "2009-02-11",
  },
  {
    id: "technology-express",
    name: "Express",
    description: "Provides minimalist HTTP and middleware tooling for Node.js APIs.",
    launchDate: "2010-11-16",
  },
  {
    id: "technology-angular",
    name: "Angular",
    description: "Builds structured frontend applications with a full framework approach.",
    launchDate: "2016-09-14",
  },
  {
    id: "technology-postgresql",
    name: "PostgreSQL",
    description: "Runs relational workloads with advanced querying and consistency support.",
    launchDate: "1996-07-08",
  },
  {
    id: "technology-gcp",
    name: "GCP",
    description: "Provides managed cloud services for hosting, data, and infrastructure.",
    launchDate: "2008-04-07",
  },
  {
    id: "technology-linux",
    name: "Linux",
    description: "Supports open-source server environments and operating system foundations.",
    launchDate: "1991-09-17",
  },
  {
    id: "technology-apache",
    name: "Apache",
    description: "Serves HTTP workloads and reverse proxy scenarios for web infrastructure.",
    launchDate: "1995-12-01",
  },
  {
    id: "technology-mysql",
    name: "MySQL",
    description: "Stores relational application data for transactional web systems.",
    launchDate: "1995-05-23",
  },
  {
    id: "technology-php",
    name: "PHP",
    description: "Powers server-rendered web applications and backend business logic.",
    launchDate: "1995-06-08",
  },
  {
    id: "technology-javascript",
    name: "JavaScript",
    description: "Drives interactive browser behavior and shared full-stack logic.",
    launchDate: "1995-12-04",
  },
  {
    id: "technology-apis",
    name: "APIs",
    description: "Connect distributed services and external capabilities inside web products.",
    launchDate: "2000-01-01",
  },
  {
    id: "technology-markup",
    name: "Markup",
    description: "Delivers pre-rendered content structures in static-first web architectures.",
    launchDate: "1993-01-01",
  },
];

function mapSeedTechnology(
  technology: (typeof seedTechnologies)[number],
): TechnologyRecord {
  return {
    id: technology.id,
    name: sanitizeTechnologyText(technology.name),
    description: sanitizeTechnologyText(technology.description),
    launchDate: technology.launchDate,
  };
}

export function getMockTechnologies(): TechnologyRecord[] {
  return seedTechnologies.map(mapSeedTechnology);
}

export function createTechnologyId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `technology-${Math.random().toString(36).slice(2, 10)}`;
}
