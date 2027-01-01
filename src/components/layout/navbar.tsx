"use client";

import { useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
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
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-3">
        <Link
          href="/#top"
          className="flex shrink-0 items-center gap-2.5 font-semibold"
          aria-label={site.name + ", home"}
        >
          <span className="grid size-8 place-items-center bg-primary font-mono text-sm font-semibold text-primary-foreground">
            AD.
          </span>

          <span className="hidden text-sm sm:inline">Anup Dhakal</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={"mailto:" + site.email}
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "hidden rounded-none sm:inline-flex",
            )}
          >
            Email me <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <div className="lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-none"
                  />
                }
                aria-label="Open navigation"
              >
                <Menu className="size-5" aria-hidden="true" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[min(85vw,24rem)] rounded-none"
              >
                <SheetHeader>
                  <SheetTitle>{site.name}</SheetTitle>
                  <SheetDescription>{site.title}</SheetDescription>
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col px-6 py-2"
                >
                  {navigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="border-b border-border py-4 text-base font-medium hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
}
