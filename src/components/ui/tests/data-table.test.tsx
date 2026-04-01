import { render, screen } from "@testing-library/react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";

type TeamMember = {
  name: string;
  role: string;
};

const columns: ColumnDef<TeamMember>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <span>{row.original.name}</span>,
  },
  {
    accessorKey: "role",
    header: () => <span>Role</span>,
    cell: ({ row }) => <strong>{row.original.role}</strong>,
  },
];

describe("DataTable", () => {
  it("renders headers and cell values from tanstack column definitions", () => {
    render(
      <DataTable
        columns={columns}
        data={[
          { name: "Alex Rivera", role: "Administrator" },
          { name: "Maya Lopez", role: "Frontend Engineer" },
        ]}
      />,
    );

    expect(screen.getByRole("columnheader", { name: "Name" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Role" })).toBeInTheDocument();
    expect(screen.getByText("Alex Rivera")).toBeInTheDocument();
    expect(screen.getByText("Frontend Engineer")).toBeInTheDocument();
  });

  it("renders the configured empty state when there are no rows", () => {
    render(
      <DataTable
        columns={columns}
        data={[]}
        emptyMessage="No members available."
      />,
    );

    expect(screen.getByText("No members available.")).toBeInTheDocument();
  });
});
