"use client";

import { toast } from "sonner";
import { Copy, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { copyTextToClipboard } from "@/shared/service/clipboard.service";

type CollaboratorShareDialogProps = {
  collaboratorName: string;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  url: string;
};

export function CollaboratorShareDialog({
  collaboratorName,
  onOpenChange,
  open,
  url,
}: CollaboratorShareDialogProps) {
  async function handleCopy() {
    try {
      await copyTextToClipboard(url);
      toast.success("Collaborator link copied.");
    } catch {
      toast.error("Unable to copy the collaborator link.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0" showCloseButton={false}>
        <div className="space-y-6 p-6">
          <DialogHeader className="space-y-2">
            <DialogTitle>Share collaborator</DialogTitle>
            <DialogDescription>
              Copy the profile link for {collaboratorName} and share it with another team member.
            </DialogDescription>
          </DialogHeader>

          <div className="rounded-2xl border border-border/60 bg-background/80 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Link2 className="h-4 w-4" />
              </div>
              <Input aria-label="Collaborator share link" readOnly value={url} />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button type="button" onClick={handleCopy}>
            <Copy className="h-4 w-4" />
            Copy link
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
