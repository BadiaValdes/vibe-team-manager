import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SurfaceProps = ComponentPropsWithoutRef<"div"> & {
  as?: "article" | "div" | "section";
};

type SurfaceHeaderProps = {
  action?: ReactNode;
  badge?: ReactNode;
  description?: string;
  eyebrow?: string;
  title: string;
};

export function Surface({
  as: Component = "section",
  className,
  ...props
}: SurfaceProps) {
  return (
    <Component
      className={cn(
        "rounded-[2rem] bg-card/90 p-8 shadow-[0_30px_80px_-42px_rgba(17,48,105,0.45)]",
        className,
      )}
      {...props}
    />
  );
}

export function SurfaceHeader({
  action,
  badge,
  description,
  eyebrow,
  title,
}: SurfaceHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        {eyebrow ? (
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={cn(
            "text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl",
            eyebrow ? "mt-3" : undefined,
          )}
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            {description}
          </p>
        ) : null}
      </div>

      {badge || action ? (
        <div className="flex shrink-0 items-center gap-3">
          {badge ? (
            <div className="rounded-full bg-muted px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-muted-foreground">
              {badge}
            </div>
          ) : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}
