
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Server,
  Workflow,
  Cloud,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";
import { SocialLinks } from "@/components/shared/social-links";
import { HeroBackdrop } from "@/components/sections/hero-backdrop";

const highlights = [
  {
    title: "Backend engineering",
    detail: "REST APIs · Node.js",
    icon: Server,
  },
  {
    title: "Intelligent workflows",
    detail: "AI · Automation · Webhooks",
    icon: Workflow,
  },
  {
    title: "Production infrastructure",
    detail: "Linux · Nginx · Cloudflare",
    icon: Cloud,
  },
];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="scroll-mt-16 border-b border-border"
    >
      {/* Main hero */}
      <div className="relative isolate overflow-hidden">
        <HeroBackdrop />

        <Container className="relative flex min-h-[560px] items-center pb-36 pt-16 sm:min-h-[600px] sm:pb-40 sm:pt-20 lg:min-h-[620px] lg:py-24">
          <div className="w-full min-w-0 max-w-xl lg:max-w-[52%]">
            {/* Location */}
            <p className="hero-enter hero-enter-1 mb-5 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {site.location}
            </p>

            {/* Name */}
            <h1
              id="hero-heading"
              className="hero-enter hero-enter-2 text-balance text-[clamp(2.75rem,7vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-foreground"
            >
              {site.name}
              <span className="text-primary">.</span>
            </h1>

            {/* Professional title */}
            <p className="hero-enter hero-enter-3 mt-4 max-w-xl text-balance text-2xl font-medium leading-tight tracking-[-0.025em] text-foreground sm:text-3xl">
              {site.title}
            </p>

            {/* Introduction */}
            <p className="hero-enter hero-enter-4 mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {site.description}
            </p>

            {/* Action buttons */}
            <div className="hero-enter hero-enter-5 mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "group min-h-11 rounded-none px-5 sm:px-6",
                )}
              >
                Explore projects

                <ArrowDownRight
                  className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    size: "lg",
                  }),
                  "group min-h-11 rounded-none bg-background/80 px-5 sm:px-6",
                )}
              >
                Get in touch

                <ArrowUpRight
                  className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Social profiles */}
            <SocialLinks className="hero-enter hero-enter-6 mt-6" />
          </div>
        </Container>
      </div>

      {/* Technical highlights */}
      <div className="border-t border-border bg-card">
        <Container className="grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {highlights.map(({ title, detail, icon: Icon }) => (
            <div
              key={title}
              className="group flex min-w-0 items-center gap-4 py-5 md:px-5 md:first:pl-0 md:last:pr-0"
            >
              <div className="grid size-11 shrink-0 place-items-center border border-primary/20 bg-accent text-primary motion-safe:transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold">
                  {title}
                </p>

                <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
