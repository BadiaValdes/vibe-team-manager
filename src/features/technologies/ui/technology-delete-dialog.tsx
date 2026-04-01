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
import type { TechnologyRecord } from "@/features/technologies/types/technology.types";

type TechnologyDeleteDialogProps = {
  onConfirm: () => void;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  technology: TechnologyRecord | null;
};

export function TechnologyDeleteDialog({
  onConfirm,
  onOpenChange,
  open,
  technology,
}: TechnologyDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Delete technology</DialogTitle>
          <DialogDescription>
            {technology
              ? `Delete ${technology.name}? This removes the technology from the mock dataset for this workspace session.`
              : "Delete this technology from the current mock dataset."}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={onConfirm}>
            Delete technology
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
