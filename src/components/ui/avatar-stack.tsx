import { cn } from "@/lib/utils";

export type AvatarStackItem = {
  label: string;
  toneClassName?: string;
};

type AvatarStackProps = {
  items: AvatarStackItem[];
};

export function AvatarStack({ items }: AvatarStackProps) {
  return (
    <div className="flex -space-x-2" aria-label="Assigned members">
      {items.map((item) => (
        <span
          key={`${item.label}-${item.toneClassName ?? "default"}`}
          title={item.label}
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-secondary text-[0.6rem] font-bold text-secondary-foreground",
            item.toneClassName,
          )}
        >
          {item.label}
        </span>
      ))}
    </div>
  );
}
