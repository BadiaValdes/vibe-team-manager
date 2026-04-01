"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { RoleRecord } from "@/features/roles/types/role.types";

type RoleDeleteDialogProps = {
  onConfirm: () => void;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  role: RoleRecord | null;
};

export function RoleDeleteDialog({
  onConfirm,
  onOpenChange,
  open,
  role,
}: RoleDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete member role</DialogTitle>
          <DialogDescription>
            {role
              ? `Delete ${role.name}? This removes the role from the mock dataset for this workspace session.`
              : "Delete this member role from the current mock dataset."}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm}>
            Delete role
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
