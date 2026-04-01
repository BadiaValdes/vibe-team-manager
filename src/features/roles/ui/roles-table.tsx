"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { FileText, Pencil, ShieldCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import type { RoleRecord } from "@/features/roles/types/role.types";

type RolesTableProps = {
  emptyMessage: string;
  onDelete: (role: RoleRecord) => void;
  onEdit: (role: RoleRecord) => void;
  roles: RoleRecord[];
};

export function RolesTable({
  emptyMessage,
  onDelete,
  onEdit,
  roles,
}: RolesTableProps) {
  const columns: ColumnDef<RoleRecord>[] = [
    {
      accessorKey: "name",
      header: () => (
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
          <ShieldCheck className="h-4 w-4" />
          <span>Name</span>
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2 text-primary">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <p className="font-semibold text-foreground">{row.original.name}</p>
        </div>
      ),
    },
    {
      accessorKey: "description",
      header: () => (
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-muted-foreground">
          <FileText className="h-4 w-4" />
          <span>Description</span>
        </div>
      ),
      cell: ({ row }) => (
        <p className="max-w-xl text-sm leading-6 text-muted-foreground">
          {row.original.description}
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
            disabled={row.original.isInUse}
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
    <DataTable
      columns={columns}
      data={roles}
      emptyMessage={emptyMessage}
    />
  );
}
