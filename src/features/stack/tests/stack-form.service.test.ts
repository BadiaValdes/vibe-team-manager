import {
  createStackFormSchema,
  sanitizeStackText,
} from "@/features/stack/service/stack-form.service";
import {
  getTechnologyOptions,
  mapStackToViewRecord,
  mapTechnologyIdsToRecords,
  stackMatchesTechnologyFilter,
} from "@/features/stack/service/stack-relationship.service";
import type { StackRecord } from "@/features/stack/types/stack.types";

describe("stack-form.service", () => {
  it("sanitizes stack text before validation or storage", () => {
    expect(sanitizeStackText("  <b>MERN</b>   stack ")).toBe("MERN stack");
  });

  it("rejects invalid names, oversized descriptions, and insufficient technologies", async () => {
    const schema = createStackFormSchema();

    await expect(
      schema.parseAsync({
        name: "MERN!",
        description: "a".repeat(256),
        technologyIds: ["technology-react"],
      }),
    ).rejects.toThrow("Name must be alphanumeric.");
  });

  it("requires at least two associated technologies", async () => {
    const schema = createStackFormSchema();

    await expect(
      schema.parseAsync({
        name: "Valid Stack",
        description: "Reusable stack.",
        technologyIds: ["technology-react"],
      }),
    ).rejects.toThrow("Select at least 2 technologies.");
  });
});

describe("stack-relationship.service", () => {
  it("exposes technology options from the shared technologies dataset", () => {
    const options = getTechnologyOptions();

    expect(options.some((option) => option.name === "React")).toBe(true);
    expect(options.some((option) => option.name === "MongoDB")).toBe(true);
  });

  it("maps technology ids into reusable technology records", () => {
    expect(
      mapTechnologyIdsToRecords(["technology-react", "technology-nodejs", "missing-id"]).map(
        (technology) => technology.name,
      ),
    ).toEqual(["React", "Node.js"]);
  });

  it("builds a stack view record with all associated technologies", () => {
    const stack: StackRecord = {
      id: "stack-mern",
      name: "MERN",
      description: "MongoDB, Express, React, and Node.js.",
      technologyIds: [
        "technology-mongodb",
        "technology-express",
        "technology-react",
        "technology-nodejs",
      ],
      createdAt: "2026-03-27T00:00:00.000Z",
      updatedAt: "2026-03-27T00:00:00.000Z",
    };

    expect(mapStackToViewRecord(stack).technologies.map((technology) => technology.name)).toEqual([
      "MongoDB",
      "Express",
      "React",
      "Node.js",
    ]);
  });

  it("matches stacks by associated technology names using partial search", () => {
    const stack: StackRecord = {
      id: "stack-mean",
      name: "MEAN",
      description: "MongoDB, Express, Angular, and Node.js.",
      technologyIds: [
        "technology-mongodb",
        "technology-express",
        "technology-angular",
        "technology-nodejs",
      ],
      createdAt: "2026-03-27T00:00:00.000Z",
      updatedAt: "2026-03-27T00:00:00.000Z",
    };

    expect(stackMatchesTechnologyFilter(stack, "mong")).toBe(true);
    expect(stackMatchesTechnologyFilter(stack, "ANG")).toBe(true);
    expect(stackMatchesTechnologyFilter(stack, "postgres")).toBe(false);
  });
});
