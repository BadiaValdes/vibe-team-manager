import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";

type TeamMember = {
  name: string;
  role: string;
  status: "Active" | "Inactive";
};

const columns: ColumnDef<TeamMember>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "role",
    header: "Role",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.original.status === "Active" ? "default" : "secondary"}>
        {row.original.status}
      </Badge>
    ),
  },
];

const columnsWithActions: ColumnDef<TeamMember>[] = [
  ...columns,
  {
    id: "actions",
    header: "Actions",
    cell: () => (
      <div className="flex flex-wrap items-center gap-2">
        <Button size="xs" variant="outline" type="button">
          View
        </Button>
        <Button size="xs" variant="secondary" type="button">
          Edit
        </Button>
        <Button size="xs" variant="destructive" type="button">
          Remove
        </Button>
      </div>
    ),
  },
];

type DataTableStoryProps = {
  caption?: string;
  data: TeamMember[];
  emptyMessage?: string;
};

function DataTableStory({
  caption,
  data,
  emptyMessage,
}: DataTableStoryProps) {
  return (
    <div className="rounded-[2rem] bg-card/90 p-6 shadow-[0_30px_80px_-42px_rgba(17,48,105,0.45)]">
      <DataTable<TeamMember, unknown>
        caption={caption}
        columns={columns}
        data={data}
        emptyMessage={emptyMessage}
      />
    </div>
  );
}

const meta = {
  title: "Components/DataTable",
  component: DataTableStory,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Generic table wrapper around TanStack Table.

Use it when a feature already defines its table structure with \`ColumnDef\`.
The component takes care of rendering header groups, visible cells and an empty state.

\`\`\`tsx
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";

type TeamMember = {
  name: string;
  role: string;
};

const columns: ColumnDef<TeamMember>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "role", header: "Role" },
];

<DataTable columns={columns} data={members} emptyMessage="No members found." />;
\`\`\`
        `,
      },
    },
  },
  args: {
    caption: "Team roster",
    emptyMessage: "No members found.",
    data: [
      { name: "Alex Rivera", role: "Administrator", status: "Active" },
      { name: "Maya Lopez", role: "Frontend Engineer", status: "Active" },
      { name: "Jon Carter", role: "QA Analyst", status: "Inactive" },
    ],
  },
} satisfies Meta<typeof DataTableStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithActions: Story = {
  render: (args) => (
    <div className="rounded-[2rem] bg-card/90 p-6 shadow-[0_30px_80px_-42px_rgba(17,48,105,0.45)]">
      <DataTable<TeamMember, unknown>
        caption={args.caption}
        columns={columnsWithActions}
        data={args.data}
        emptyMessage={args.emptyMessage}
      />
    </div>
  ),
};

export const WithoutFooter: Story = {
  args: {
    caption: undefined,
  },
};

export const EmptyState: Story = {
  args: {
    data: [],
    emptyMessage: "No members available.",
  },
};
