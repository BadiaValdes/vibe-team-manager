import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ActionCardProps = {
  description: string;
  href: string;
  label: string;
};

export function ActionCard({ description, href, label }: ActionCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-[1.6rem] bg-muted/55 p-5 transition-all duration-200 hover:bg-accent"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xl font-extrabold text-foreground">{label}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-[0_18px_40px_-28px_rgba(17,48,105,0.55)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
