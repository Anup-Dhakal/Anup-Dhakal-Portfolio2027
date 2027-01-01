import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border"
    >
      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_0.55fr] lg:items-center lg:gap-16 lg:py-20">
        <div className="min-w-0">
          <p className="mb-5 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 text-primary" aria-hidden="true" />{" "}
            {site.location}
          </p>
          <h1
            id="hero-heading"
            className="text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.055em] text-foreground sm:text-6xl xl:text-7xl"
          >
            {site.name}
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-4 max-w-xl text-balance text-2xl font-medium leading-tight tracking-tight text-primary sm:text-3xl">
            {site.title}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {site.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-none px-6",
              )}
            >
              Explore projects{" "}
              <ArrowDownRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-none px-6",
              )}
            >
              Get in touch{" "}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              GitHub
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>

            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              LinkedIn
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <figure className="relative mx-auto w-full max-w-[300px] pb-3 pr-3 lg:mx-0 lg:justify-self-end">
          <div
            aria-hidden="true"
            className="absolute inset-x-3 bottom-0 top-3 translate-x-3 border border-primary/50"
          />
          <div className="relative aspect-[3/5] w-full overflow-hidden border border-border bg-muted">
            <Image
              src={site.portrait}
              alt="Anup Dhakal outdoors with a mountain landscape"
              width={317}
              height={624}
              loading="eager"
              fetchPriority="high"
              className="h-full w-full object-cover object-bottom"
            />
          </div>
        </figure>
      </Container>
      <Container className="grid border-t border-border py-4 sm:grid-cols-3">
        {[
          ["Backend engineering", "REST APIs · Node.js"],
          ["Intelligent workflows", "AI · Automation · Webhooks"],
          ["Production infrastructure", "Linux · Nginx · Cloudflare"],
        ].map(([title, detail]) => (
          <div
            key={title}
            className="border-border py-3 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0"
          >
            <p className="font-medium">{title}</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {detail}
            </p>
          </div>
        ))}
      </Container>
    </section>
  );
}
