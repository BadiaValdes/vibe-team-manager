import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EntityRowProps = {
  description: string;
  leadingLabel: string;
  leadingToneClassName?: string;
  title: string;
  trailing?: ReactNode;
};

export function EntityRow({
  description,
  leadingLabel,
  leadingToneClassName,
  title,
  trailing,
}: EntityRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[1.4rem] bg-muted/55 px-4 py-4">
      <div className="flex min-w-0 items-center gap-4">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 font-bold text-primary",
            leadingToneClassName,
          )}
        >
          {leadingLabel}
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold text-foreground">{title}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      {trailing}
    </div>
  );
}
