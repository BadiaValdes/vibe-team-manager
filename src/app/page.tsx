import { BadgeCheck, BriefcaseBusiness, Layers3, Users } from "lucide-react";
import { ActionCard } from "@/components/ui/action-card";
import { AvatarStack, type AvatarStackItem } from "@/components/ui/avatar-stack";
import { BarChart, type BarChartDatum } from "@/components/ui/bar-chart";
import { EntityRow } from "@/components/ui/entity-row";
import { MetricCard } from "@/components/ui/metric-card";
import { Surface, SurfaceHeader } from "@/components/ui/surface";

const overviewCards = [
  { label: "Total members", value: "150", icon: Users, accent: "bg-primary/10 text-primary" },
  { label: "Active members", value: "142", icon: BadgeCheck, accent: "bg-emerald-100 text-emerald-600" },
  { label: "Teams", value: "12", icon: BriefcaseBusiness, accent: "bg-secondary text-secondary-foreground" },
  { label: "Stacks", value: "15", icon: Layers3, accent: "bg-[#cee5fc] text-[#3f5668]" },
];

const quickLinks = [
  {
    href: "/nomenclators/member-roles",
    label: "Roles management",
    description: "Review the global member role catalog and assignment guardrails.",
  },
  {
    href: "/nomenclators/member-roles",
    label: "Reference catalog",
    description: "Maintain the shared operational vocabulary.",
  },
];

const teamDistribution: BarChartDatum[] = [
  { label: "Frontend", value: 65 },
  { label: "Backend", value: 82, highlight: true },
  { label: "Mobile", value: 48 },
  { label: "DevOps", value: 92 },
  { label: "Design", value: 36 },
  { label: "QA", value: 58 },
];

const recentTeams: Array<{
  color: string;
  members: AvatarStackItem[];
  meta: string;
  name: string;
  tone: string;
}> = [
  {
    name: "Apollo Project",
    meta: "Created 2 days ago",
    tone: "A",
    color: "bg-primary/10 text-primary",
    members: [
      { label: "AR" },
      { label: "ML", toneClassName: "bg-[#cee5fc] text-[#3f5668]" },
      { label: "+4", toneClassName: "bg-card text-muted-foreground" },
    ],
  },
  {
    name: "Nexus UI",
    meta: "Created 5 days ago",
    tone: "N",
    color: "bg-orange-100 text-orange-600",
    members: [
      { label: "AV" },
      { label: "CL", toneClassName: "bg-[#cee5fc] text-[#3f5668]" },
      { label: "+2", toneClassName: "bg-card text-muted-foreground" },
    ],
  },
  {
    name: "GreenEngine",
    meta: "Created 1 week ago",
    tone: "G",
    color: "bg-emerald-100 text-emerald-600",
    members: [
      { label: "JR" },
      { label: "LM", toneClassName: "bg-[#cee5fc] text-[#3f5668]" },
      { label: "+5", toneClassName: "bg-card text-muted-foreground" },
    ],
  },
];

export default function HomePage() {
  return (
    <div className="grid gap-8">
      <section className="grid gap-6 xl:grid-cols-[1.65fr_0.95fr]">
        <Surface>
          <SurfaceHeader
            eyebrow="Overview"
            title="Main Dashboard"
            description="A calm operations canvas for managing people, roles, teams, and the shared structure that keeps the workspace coherent."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {overviewCards.map(({ label, value, icon: Icon, accent }) => (
              <MetricCard
                key={label}
                label={label}
                value={value}
                icon={Icon}
                accentClassName={accent}
              />
            ))}
          </div>
        </Surface>

        <Surface>
          <SurfaceHeader title="Quick Actions" badge="Workspace" />

          <div className="mt-6 grid gap-4">
            {quickLinks.map((item) => (
              <ActionCard
                key={item.label}
                href={item.href}
                label={item.label}
                description={item.description}
              />
            ))}
          </div>
        </Surface>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.45fr_0.95fr]">
        <Surface as="article">
          <SurfaceHeader
            title="Members by Team"
            description="Visual placeholder to anchor future analytics modules inside the new surface system."
            badge="Last 30 days"
          />
          <BarChart data={teamDistribution} />
        </Surface>

        <Surface as="article">
          <SurfaceHeader title="Recent Teams" />
          <div className="mt-6 space-y-4">
            {recentTeams.map((team) => (
              <EntityRow
                key={team.name}
                title={team.name}
                description={team.meta}
                leadingLabel={team.tone}
                leadingToneClassName={team.color}
                trailing={<AvatarStack items={team.members} />}
              />
            ))}
          </div>
        </Surface>
      </section>
    </div>
  );
}
