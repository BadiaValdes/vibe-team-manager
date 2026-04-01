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
import type { CollaboratorRecord } from "@/features/collaborators/types/collaborator.types";

type CollaboratorDeleteDialogProps = {
  collaborator: CollaboratorRecord | null;
  onConfirm: () => void;
  onOpenChange: (open: boolean) => void;
  open: boolean;
};

export function CollaboratorDeleteDialog({
  collaborator,
  onConfirm,
  onOpenChange,
  open,
}: CollaboratorDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete collaborator</DialogTitle>
          <DialogDescription>
            {collaborator
              ? `Delete ${collaborator.name}? This removes the collaborator from the mock dataset for this workspace session.`
              : "Delete this collaborator from the current mock dataset."}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm}>
            Delete collaborator
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
