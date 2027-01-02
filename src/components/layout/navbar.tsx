"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Menu } from "lucide-react";
import { navigation, site } from "@/config/site";
import { Container } from "@/components/layout/container";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectsIndex = pathname === "/projects" || pathname === "/projects/";
  const isProjectPage =
    isProjectsIndex || Boolean(pathname?.startsWith("/projects/"));
  const { activeSection, selectSection } = useActiveSection(isHome);

  function linkState(href: string) {
    if (href === "/projects/") {
      return {
        active: isProjectPage || (isHome && activeSection === "projects"),
        current: isProjectsIndex ? ("page" as const) : undefined,
      };
    }
    const active = isHome && href === "/#" + activeSection;
    return { active, current: active ? ("location" as const) : undefined };
  }

  return (
    <>
      {!isHome && (
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:border focus:border-primary focus:bg-background focus:p-3 focus:text-primary"
        >
          Skip to content
        </a>
      )}
      <header className="sticky top-0 z-50 border-b border-border bg-navbar/95 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-3">
          <Link
            href="/#top"
            onClick={() => selectSection("/#top")}
            aria-label={`${site.name}, home`}
            className="
    shrink-0 text-xl font-semibold
    tracking-[-0.045em] text-foreground
    sm:text-2xl
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-ring
  "
          >
            {site.name}
            <span className="text-primary">.</span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden h-full items-center gap-5 lg:flex"
          >
            {navigation.map((item) => {
              const { active, current } = linkState(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    if (
                      !event.metaKey &&
                      !event.ctrlKey &&
                      !event.shiftKey &&
                      !event.altKey
                    )
                      selectSection(item.href);
                  }}
                  aria-current={current}
                  className={cn(
                    "flex h-full items-center border-b-2 border-transparent px-1 pt-0.5 text-sm font-medium motion-safe:transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-ring",
                    active
                      ? "border-primary text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <a
              href={`mailto:${site.email}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "hidden gap-2 rounded-none sm:inline-flex",
              )}
            >
              <Mail className="size-4" aria-hidden="true" />
              Email me
            </a>
            <div className="lg:hidden">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon"
                      className="size-10 rounded-none"
                    />
                  }
                  aria-label="Open navigation"
                >
                  <Menu className="size-5" aria-hidden="true" />
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-[min(90vw,24rem)] rounded-none"
                >
                  <SheetHeader>
                    <SheetTitle>{site.name}</SheetTitle>
                    <SheetDescription>{site.title}</SheetDescription>
                  </SheetHeader>
                  <nav
                    aria-label="Mobile navigation"
                    className="min-h-0 flex-1 overflow-y-auto px-5 pb-5"
                  >
                    {navigation.map((item) => {
                      const { active, current } = linkState(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={(event) => {
                            if (
                              !event.metaKey &&
                              !event.ctrlKey &&
                              !event.shiftKey &&
                              !event.altKey
                            ) {
                              selectSection(item.href);
                              setOpen(false);
                            }
                          }}
                          aria-current={current}
                          className={cn(
                            "flex min-h-12 items-center justify-between gap-3 border-b border-border px-2 py-3 text-base font-medium motion-safe:transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
                            active
                              ? "bg-accent text-accent-foreground"
                              : "text-foreground",
                          )}
                        >
                          {item.label}
                          <ArrowUpRight
                            className="size-4 shrink-0"
                            aria-hidden="true"
                          />
                        </Link>
                      );
                    })}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </Container>
      </header>
    </>
  );
}
