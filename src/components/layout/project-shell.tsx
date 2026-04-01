"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { MENU_ITEMS } from "@/shared/constants/menu/menu-items.constant";
import { cn } from "@/lib/utils";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Sparkles,
} from "lucide-react";

type ProjectShellProps = {
  children: ReactNode;
};

export function ProjectShell({ children }: ProjectShellProps) {
  const pathname = usePathname();
  const activeParent =
    MENU_ITEMS.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
    ) ?? MENU_ITEMS[0];
  const activeChild =
    activeParent.children?.find((child) =>
      child.href === "/" ? pathname === "/" : pathname.startsWith(child.href),
    ) ?? null;
  const currentSection = activeChild ?? activeParent;
  const [groupOverrides, setGroupOverrides] = useState<Record<string, boolean>>({});

  return (
    <div className="relative h-screen overflow-hidden text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(201,230,255,0.7),transparent_26%),radial-gradient(circle_at_top_right,rgba(211,228,254,0.58),transparent_18%)]" />
      <div className="relative flex h-screen w-full flex-col lg:flex-row">
        <aside className="relative overflow-hidden border-b border-white/30 bg-[linear-gradient(180deg,rgba(255,255,255,0.5),rgba(242,243,255,0.38))] px-5 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_30px_60px_-40px_rgba(17,48,105,0.45)] ring-1 ring-white/25 backdrop-blur-3xl lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:shrink-0 lg:border-r lg:border-b-0 lg:px-6 lg:py-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.7),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(52,181,250,0.12),transparent_28%)]" />
          <div className="pointer-events-none absolute inset-[1px] rounded-[calc(2rem-1px)] bg-[linear-gradient(180deg,rgba(255,255,255,0.2),rgba(255,255,255,0.04))]" />
          <div className="relative">
            <div className="flex items-center gap-3 px-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_18px_34px_-18px_rgba(0,101,145,0.7)]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tracking-tight text-foreground">
                  TeMan
                </p>
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  Management
                </p>
              </div>
            </div>

            <nav aria-label="Primary" className="mt-10 space-y-1">
              {MENU_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const Icon = item.icon;
                const isExpanded = groupOverrides[item.label] ?? isActive;

                if (item.children?.length) {
                  return (
                    <div key={item.label} className="space-y-1">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setGroupOverrides((current) => ({
                            ...current,
                            [item.label]: !isExpanded,
                          }))
                        }
                        className={cn(
                          "group flex w-full items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 backdrop-blur-xl",
                          isActive
                            ? "translate-x-1 bg-white/60 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_14px_30px_-24px_rgba(0,101,145,0.75)] ring-1 ring-white/40"
                            : "text-muted-foreground hover:bg-white/45 hover:text-primary hover:ring-1 hover:ring-white/30",
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "ml-auto h-4 w-4 transition-transform",
                            isExpanded ? "rotate-180" : "rotate-0",
                          )}
                        />
                        <span
                          className={cn(
                            "h-10 w-1 rounded-full transition-opacity",
                            isActive ? "bg-primary opacity-100" : "bg-primary/0 opacity-0",
                          )}
                        />
                      </button>

                      <div
                        className={cn(
                          "overflow-hidden pl-2 transition-all duration-200",
                          isExpanded ? "max-h-48 opacity-100" : "max-h-0 opacity-0",
                        )}
                      >
                        <div className="space-y-1  pl-1">
                          {item.children.map((child) => {
                            const isChildActive =
                              child.href === "/"
                                ? pathname === "/"
                                : pathname.startsWith(child.href);
                            const ChildIcon = child.icon;

                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={cn(
                                  "flex w-full items-center gap-3  px-4 py-2.5 text-sm transition-all duration-200 backdrop-blur-lg",
                                  isChildActive
                                    ? "bg-white/72 font-semibold text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] ring-1 ring-white/35"
                                    : "text-muted-foreground hover:bg-white/42 hover:text-primary hover:ring-1 hover:ring-white/25",
                                )}
                              >
                                {ChildIcon ? <ChildIcon className="h-4 w-4" /> : null}
                                <span>{child.label}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group flex w-full items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 backdrop-blur-xl",
                      isActive
                        ? "translate-x-1 bg-white/60 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_14px_30px_-24px_rgba(0,101,145,0.75)] ring-1 ring-white/40"
                        : "text-muted-foreground hover:bg-white/45 hover:text-primary hover:ring-1 hover:ring-white/30",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                    <span
                      className={cn(
                        "ml-auto h-10 w-1 rounded-full transition-opacity",
                        isActive ? "bg-primary opacity-100" : "bg-primary/0 opacity-0",
                      )}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

        </aside>

        <div className="flex min-h-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-border/50 bg-white/68 px-5 py-4 backdrop-blur-2xl lg:px-8">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-1 flex-col gap-4 lg:flex-row lg:items-center">
                <div className="flex items-center gap-6 px-1">
                  <span className="text-sm font-semibold text-primary">Dashboard</span>
                  <span className="text-sm font-medium text-muted-foreground">Analytics</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button variant="ghost" size="icon-sm" className="rounded-full bg-white/80">
                  <Bell className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon-sm" className="rounded-full bg-white/80">
                  <HelpCircle className="h-4 w-4" />
                </Button>
                <div className="flex items-center gap-3 rounded-full bg-white/80 px-2.5 py-1.5 shadow-[0_20px_40px_-30px_rgba(17,48,105,0.55)]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    AR
                  </div>
                  <div className="pr-1">
                    <p className="text-sm font-semibold text-foreground">Alex Rivera</p>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                      Administrator
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-auto px-5 py-8 lg:px-8">
            <div className="w-full">
              <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                    <span>Home</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                    {activeChild ? (
                      <>
                        <span>{activeParent.label}</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </>
                    ) : null}
                    <span className="text-primary">{currentSection.label}</span>
                  </div>
                  <div>
                    <h1 className="max-w-3xl text-4xl font-extrabold tracking-[-0.04em] text-balance text-foreground sm:text-5xl">
                      {currentSection.label}
                    </h1>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
                      {currentSection.description}
                    </p>
                  </div>
                </div>

              </div>

              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
