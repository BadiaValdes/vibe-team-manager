"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import type { StackRecord, StackViewRecord } from "@/features/stack/types/stack.types";

type StackTableProps = {
  emptyMessage: string;
  onDelete: (stack: StackRecord) => void;
  onDetails: (stack: StackRecord) => void;
  onEdit: (stack: StackRecord) => void;
  stacks: StackViewRecord[];
};

export function StackTable({
  emptyMessage,
  onDelete,
  onDetails,
  onEdit,
  stacks,
}: StackTableProps) {
  const columns: ColumnDef<StackViewRecord>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => <p className="font-semibold text-foreground">{row.original.name}</p>,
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
      id: "technologies",
      header: "Technologies",
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-2">
          {row.original.technologies.map((technology) => (
            <Badge key={technology.id} variant="secondary">
              {technology.name}
            </Badge>
          ))}
        </div>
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
          <Button size="sm" variant="outline" onClick={() => onDetails(row.original)}>
            <Eye className="h-4 w-4" />
            Details
          </Button>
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
      <DataTable columns={columns} data={stacks} emptyMessage={emptyMessage} />
    </div>
  );
}
