import {
  createTechnologyFormSchema,
  sanitizeTechnologyText,
} from "@/features/technologies/service/technology-form.service";
import {
  calculateYearsOfExistence,
  formatLaunchDate,
  mapTechnologyToTableRecord,
} from "@/features/technologies/service/technology-years.service";
import type { TechnologyRecord } from "@/features/technologies/types/technology.types";

const baseTechnologies: TechnologyRecord[] = [
  {
    id: "technology-react",
    name: "React",
    description: "UI library",
    launchDate: "2013-05-29",
  },
];

describe("technology-form.service", () => {
  it("sanitizes text values before validation or storage", () => {
    expect(sanitizeTechnologyText("  <b>React</b>   framework ")).toBe("React framework");
  });

  it("rejects duplicate technology names after trimming", async () => {
    const schema = createTechnologyFormSchema(baseTechnologies, undefined, new Date("2026-03-27"));

    await expect(
      schema.parseAsync({
        name: "  react ",
        description: "Duplicate entry",
        launchDate: "",
      }),
    ).rejects.toThrow("Technology name must be unique.");
  });

  it("rejects future launch dates", async () => {
    const schema = createTechnologyFormSchema(baseTechnologies, undefined, new Date("2026-03-27"));

    await expect(
      schema.parseAsync({
        name: "Astro",
        description: "Frontend framework",
        launchDate: "2026-03-28",
      }),
    ).rejects.toThrow("Launch date cannot be in the future.");
  });

  it("rejects oversized descriptions", async () => {
    const schema = createTechnologyFormSchema([], undefined, new Date("2026-03-27"));

    await expect(
      schema.parseAsync({
        name: "Astro",
        description: "a".repeat(256),
        launchDate: "",
      }),
    ).rejects.toThrow("Description must be at most 255 characters.");
  });
});

describe("technology-years.service", () => {
  it("calculates years of existence from launch date", () => {
    expect(calculateYearsOfExistence("2013-05-29", new Date("2026-03-27"))).toBe(12);
    expect(calculateYearsOfExistence("2013-05-29", new Date("2026-05-29T12:00:00"))).toBe(13);
  });

  it("returns null when launch date is missing", () => {
    expect(calculateYearsOfExistence(undefined, new Date("2026-03-27"))).toBeNull();
  });

  it("formats launch dates and fallback labels for the table", () => {
    expect(formatLaunchDate("2013-05-29")).toBe("May 29, 2013");
    expect(formatLaunchDate(undefined)).toBe("N/A");
  });

  it("maps a technology to its table-ready labels", () => {
    expect(
      mapTechnologyToTableRecord(
        {
          id: "technology-vite",
          name: "Vite",
          description: "Build tool",
        },
        new Date("2026-03-27"),
      ),
    ).toMatchObject({
      launchDateLabel: "N/A",
      yearsOfExistenceLabel: "N/A",
    });
  });
});
