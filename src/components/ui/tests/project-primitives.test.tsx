import { render, screen } from "@testing-library/react";
import { Activity } from "lucide-react";
import { ActionCard } from "@/components/ui/action-card";
import { AvatarStack } from "@/components/ui/avatar-stack";
import { BarChart } from "@/components/ui/bar-chart";
import { EntityRow } from "@/components/ui/entity-row";
import { MetricCard } from "@/components/ui/metric-card";
import { Surface, SurfaceHeader } from "@/components/ui/surface";

jest.mock("next/link", () => {
  return function MockLink({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  };
});

describe("project UI primitives", () => {
  it("renders a surface header with context and actions", () => {
    render(
      <Surface>
        <SurfaceHeader
          eyebrow="Overview"
          title="Operations"
          description="Workspace summary"
          badge="Live"
        />
      </Surface>,
    );

    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Operations" })).toBeInTheDocument();
    expect(screen.getByText("Workspace summary")).toBeInTheDocument();
    expect(screen.getByText("Live")).toBeInTheDocument();
  });

  it("renders metric, action, chart and entity primitives with their content", () => {
    render(
      <div>
        <MetricCard icon={Activity} label="Total members" value="150" />
        <ActionCard
          href="/nomenclators"
          label="Roles management"
          description="Review nomenclators and team permissions."
        />
        <BarChart
          data={[
            { label: "Frontend", value: 60 },
            { label: "Backend", value: 80, highlight: true },
          ]}
        />
        <EntityRow
          leadingLabel="A"
          title="Apollo Project"
          description="Created 2 days ago"
          trailing={<AvatarStack items={[{ label: "AR" }, { label: "+4" }]} />}
        />
      </div>,
    );

    expect(screen.getByText("150")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Roles management/i })).toHaveAttribute(
      "href",
      "/nomenclators",
    );
    expect(screen.getByRole("img", { name: "Distribution chart" })).toBeInTheDocument();
    expect(screen.getByText("Apollo Project")).toBeInTheDocument();
    expect(screen.getByLabelText("Assigned members")).toBeInTheDocument();
  });
});
