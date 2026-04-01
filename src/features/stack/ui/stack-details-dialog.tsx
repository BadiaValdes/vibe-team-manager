"use client";

import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { StackViewRecord } from "@/features/stack/types/stack.types";

type StackDetailsDialogProps = {
  onOpenChange: (open: boolean) => void;
  open: boolean;
  stack: StackViewRecord | null;
};

export function StackDetailsDialog({
  onOpenChange,
  open,
  stack,
}: StackDetailsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{stack?.name ?? "Stack details"}</DialogTitle>
          <DialogDescription>
            {stack?.description ?? "Review the technologies associated with this stack."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground">
              Associated technologies
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {stack?.technologies.length ? (
                stack.technologies.map((technology) => (
                  <Badge key={technology.id} variant="secondary">
                    {technology.name}
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No technologies assigned.</p>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
