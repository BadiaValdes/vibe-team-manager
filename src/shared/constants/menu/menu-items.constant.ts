import type { LucideIcon } from "lucide-react";
import { LayoutDashboard, LibraryBig, Shield, Code2, Layers3, Users } from "lucide-react";

export type MenuChildItem = {
  description: string;
  href: string;
  icon?: LucideIcon;
  label: string;
};

export type MenuItem = {
  children?: MenuChildItem[];
  description: string;
  href: string;
  icon: LucideIcon;
  label: string;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    label: "Overview",
    href: "/",
    description: "Workspace summary, momentum, and quick actions.",
    icon: LayoutDashboard,
  },
  {
    label: "Collaborators",
    href: "/collaborators",
    description: "Manage the workspace collaborator catalog and their capabilities.",
    icon: Users,
  },
  {
    label: "Nomenclators",
    href: "/nomenclators",
    description: "Reference data and role administration.",
    icon: LibraryBig,
    children: [
      {
        label: "Member Roles",
        href: "/nomenclators/member-roles",
        description: "Manage global member role entries used across the workspace.",
        icon: Shield,
      },
      {
        label: "Technologies",
        href: "/nomenclators/technologies",
        description: "Manage programming languages, frameworks, and tools.",
        icon: Code2,
      },
      {
        label: "Stack",
        href: "/nomenclators/stack",
        description: "Manage reusable technology stack groupings.",
        icon: Layers3,
      },
    ],
  },
];
