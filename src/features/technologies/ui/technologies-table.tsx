"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import type {
  TechnologyRecord,
  TechnologyTableRecord,
} from "@/features/technologies/types/technology.types";

type TechnologiesTableProps = {
  emptyMessage: string;
  onDelete: (technology: TechnologyRecord) => void;
  onEdit: (technology: TechnologyRecord) => void;
  technologies: TechnologyTableRecord[];
};

export function TechnologiesTable({
  emptyMessage,
  onDelete,
  onEdit,
  technologies,
}: TechnologiesTableProps) {
  const columns: ColumnDef<TechnologyTableRecord>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <p className="font-semibold text-foreground">{row.original.name}</p>
      ),
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => (
        <p className="max-w-xl text-sm leading-6 text-muted-foreground">
          {row.original.description}
        </p>
      ),
    },
    {
      accessorKey: "launchDateLabel",
      header: "Launch date",
      cell: ({ row }) => (
        <p className="text-sm text-muted-foreground">{row.original.launchDateLabel}</p>
      ),
    },
    {
      accessorKey: "yearsOfExistenceLabel",
      header: "Years of existence",
      cell: ({ row }) => (
        <p className="text-sm text-muted-foreground">
          {row.original.yearsOfExistenceLabel}
        </p>
      ),
    },
    {
      id: "actions",
      header: () => (
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
          Actions
        </span>
      ),
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-2">
          <Button size="sm" variant="outline" onClick={() => onEdit(row.original)}>
            <Pencil className="h-4 w-4" />
            Edit
          </Button>
          <Button
            aria-label={`Delete ${row.original.name}`}
            size="sm"
            variant="destructive"
            onClick={() => onDelete(row.original)}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="[&_[data-slot=table-cell]]:whitespace-normal [&_[data-slot=table-head]]:whitespace-nowrap">
      <DataTable
        columns={columns}
        data={technologies}
        emptyMessage={emptyMessage}
      />
    </div>
  );
}
