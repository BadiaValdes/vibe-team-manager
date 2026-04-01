"use client";

import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import type {
  CollaboratorRecord,
  CollaboratorViewRecord,
} from "@/features/collaborators/types/collaborator.types";

type CollaboratorsTableProps = {
  collaborators: CollaboratorViewRecord[];
  emptyMessage: string;
  onDelete: (collaborator: CollaboratorRecord) => void;
  onEdit: (collaborator: CollaboratorRecord) => void;
};

export function CollaboratorsTable({
  collaborators,
  emptyMessage,
  onDelete,
  onEdit,
}: CollaboratorsTableProps) {
  const columns: ColumnDef<CollaboratorViewRecord>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => <p className="font-semibold text-foreground">{row.original.name}</p>,
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => <p className="text-sm text-muted-foreground">{row.original.email}</p>,
    },
    {
      accessorKey: "yearsOfExperienceLabel",
      header: "Experience",
      cell: ({ row }) => (
        <p className="text-sm text-muted-foreground">{row.original.yearsOfExperienceLabel}</p>
      ),
    },
    {
      id: "roles",
      header: "Roles",
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-2">
          {row.original.roles.map((role) => (
            <Badge key={role.id} variant="secondary">
              {role.name}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      accessorKey: "createdAtLabel",
      header: "Created date",
      cell: ({ row }) => (
        <p className="text-sm text-muted-foreground">{row.original.createdAtLabel}</p>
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
          <Button asChild size="sm" variant="outline">
            <Link href={`/collaborators/${row.original.id}`}>
              <Eye className="h-4 w-4" />
              Details
            </Link>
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
      <DataTable columns={columns} data={collaborators} emptyMessage={emptyMessage} />
    </div>
  );
}
