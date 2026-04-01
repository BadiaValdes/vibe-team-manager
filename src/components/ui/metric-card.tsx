import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  accentClassName?: string;
  icon: LucideIcon;
  label: string;
  value: string;
};

export function MetricCard({
  accentClassName,
  icon: Icon,
  label,
  value,
}: MetricCardProps) {
  return (
    <article className="rounded-[1.6rem] bg-muted/45 p-5 transition-transform duration-200 hover:-translate-y-1 hover:bg-accent">
      <div
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary",
          accentClassName,
        )}
      >
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-foreground">
        {value}
      </p>
      <p className="mt-1 text-[0.68rem] font-bold uppercase tracking-[0.26em] text-muted-foreground">
        {label}
      </p>
    </article>
  );
}
