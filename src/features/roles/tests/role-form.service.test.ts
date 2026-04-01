import {
  createRoleFormSchema,
  sanitizeRoleText,
} from "@/features/roles/service/role-form.service";
import type { RoleRecord } from "@/features/roles/types/role.types";

const existingRoles: RoleRecord[] = [
  {
    id: "role-1",
    name: "Technical Lead",
    description: "Coordinates technical direction.",
    isInUse: true,
    memberCount: 2,
  },
];

describe("role-form.service", () => {
  it("sanitizes markup and trims whitespace", () => {
    expect(sanitizeRoleText("  <script>alert(1)</script>  QA Lead  ")).toBe("alert(1) QA Lead");
  });

  it("rejects duplicate role names after trimming and sanitization", () => {
    const schema = createRoleFormSchema(existingRoles);
    const result = schema.safeParse({
      name: " <b>Technical Lead</b> ",
      description: "Role description",
    });

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.name).toContain("Role name must be unique.");
  });

  it("returns sanitized values when input is valid", () => {
    const schema = createRoleFormSchema(existingRoles);
    const result = schema.safeParse({
      name: "  <strong>Delivery Lead</strong> ",
      description: "  Oversees <em>planning</em> and team flow. ",
    });

    expect(result.success).toBe(true);
    expect(result.data).toEqual({
      name: "Delivery Lead",
      description: "Oversees planning and team flow.",
    });
  });
});
