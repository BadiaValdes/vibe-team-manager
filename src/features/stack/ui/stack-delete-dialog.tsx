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
import type { StackRecord } from "@/features/stack/types/stack.types";

type StackDeleteDialogProps = {
  onConfirm: () => void;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  stack: StackRecord | null;
};

export function StackDeleteDialog({
  onConfirm,
  onOpenChange,
  open,
  stack,
}: StackDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete stack</DialogTitle>
          <DialogDescription>
            {stack
              ? `Delete ${stack.name}? This removes the stack from the mock dataset for this workspace session.`
              : "Delete this stack from the current mock dataset."}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm}>
            Delete stack
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
