import { cn } from "@/lib/utils";

export type BarChartDatum = {
  highlight?: boolean;
  label: string;
  value: number;
};

type BarChartProps = {
  data: BarChartDatum[];
};

export function BarChart({ data }: BarChartProps) {
  return (
    <div className="mt-10 flex h-72 items-end gap-4" role="img" aria-label="Distribution chart">
      {data.map((item) => (
        <div key={item.label} className="flex flex-1 flex-col items-center gap-3">
          <div className="flex h-full w-full items-end rounded-t-[1.25rem] bg-primary/10">
            <div
              className={cn(
                "w-full rounded-t-[1.25rem] bg-primary/45",
                item.highlight ? "bg-primary" : undefined,
              )}
              style={{ height: `${item.value}%` }}
            />
          </div>
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.24em] text-muted-foreground">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
