import {
  createCollaboratorFormSchema,
  getCollaboratorMinimumAge,
  sanitizeCollaboratorText,
} from "@/features/collaborators/service/collaborator-form.service";
import {
  collaboratorMatchesRoleFilter,
  collaboratorMatchesStackTechnologyFilter,
  mapCollaboratorToViewRecord,
} from "@/features/collaborators/service/collaborator-relationship.service";
import type { CollaboratorRecord } from "@/features/collaborators/types/collaborator.types";

describe("collaborator-form.service", () => {
  const originalEnvValue = process.env.NEXT_PUBLIC_COLLABORATOR_MIN_AGE;

  afterEach(() => {
    process.env.NEXT_PUBLIC_COLLABORATOR_MIN_AGE = originalEnvValue;
  });

  it("sanitizes collaborator text before validation or storage", () => {
    expect(sanitizeCollaboratorText("  <b>Alex</b>   Rivera ")).toBe("Alex Rivera");
  });

  it("uses an environment variable for minimum age with a safe fallback", () => {
    delete process.env.NEXT_PUBLIC_COLLABORATOR_MIN_AGE;
    expect(getCollaboratorMinimumAge()).toBe(18);

    process.env.NEXT_PUBLIC_COLLABORATOR_MIN_AGE = "21";
    expect(getCollaboratorMinimumAge()).toBe(21);

    process.env.NEXT_PUBLIC_COLLABORATOR_MIN_AGE = "invalid";
    expect(getCollaboratorMinimumAge()).toBe(18);
  });

  it("rejects invalid collaborator values", async () => {
    const schema = createCollaboratorFormSchema(new Date("2026-03-27"), 18);

    await expect(
      schema.parseAsync({
        name: "a".repeat(101),
        description: "  <script>alert('x')</script> Senior engineer  ",
        email: "not-an-email",
        phone: "",
        country: "",
        age: "17",
        createdAt: "2026-03-28",
        yearsOfExperience: "-1",
        technologyAssignments: [],
        stackIds: [],
        roleIds: [],
      }),
    ).rejects.toThrow("Name must be at most 100 characters.");
  });
});

describe("collaborator-relationship.service", () => {
  const collaborator: CollaboratorRecord = {
    id: "collaborator-alex-rivera",
    name: "Alex Rivera",
    description: "Frontend-oriented technical lead focused on scalable React platforms.",
    age: 31,
    country: "United States",
    email: "alex.rivera@teman.dev",
    createdAt: "2026-03-10",
    yearsOfExperience: 8,
    phone: "+1 555 0101",
    photoUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    technologyAssignments: [
      { technologyId: "technology-react", level: 5 },
      { technologyId: "technology-typescript", level: 4 },
      { technologyId: "technology-nodejs", level: 4 },
    ],
    stackIds: ["stack-mern", "stack-fullstack-web"],
    roleIds: ["role-technical-lead", "role-developer"],
  };

  it("maps a collaborator into a details-ready view record", () => {
    expect(mapCollaboratorToViewRecord(collaborator)).toMatchObject({
      createdAtLabel: "Mar 10, 2026",
      technologies: expect.arrayContaining([
        expect.objectContaining({
          name: "React",
          level: 5,
          levelLabel: "Level 5/5",
        }),
      ]),
      yearsOfExperienceLabel: "8 years",
    });
  });

  it("matches collaborators by stack or technology names", () => {
    expect(collaboratorMatchesStackTechnologyFilter(collaborator, "react")).toBe(true);
    expect(collaboratorMatchesStackTechnologyFilter(collaborator, "mern")).toBe(true);
    expect(collaboratorMatchesStackTechnologyFilter(collaborator, "php")).toBe(false);
  });

  it("matches collaborators by role names", () => {
    expect(collaboratorMatchesRoleFilter(collaborator, "lead")).toBe(true);
    expect(collaboratorMatchesRoleFilter(collaborator, "designer")).toBe(false);
  });
});
