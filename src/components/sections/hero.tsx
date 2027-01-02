import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react"
import Image from "next/image"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { GridPattern } from "@/components/ui/grid-pattern"
import { site } from "@/config/site"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate scroll-mt-16 overflow-hidden border-b border-border">
      {/* Magic UI grid is decorative: no pointer interaction and no animation. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-2/3 overflow-hidden md:block">
        <GridPattern
          width={40}
          height={40}
          className="h-full w-full fill-transparent stroke-primary/20 [mask-image:radial-gradient(ellipse_at_80%_35%,black,transparent_72%)]"
        />
      </div>

      <Container className="grid items-center gap-8 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)] lg:gap-16 lg:py-20">
        <div className="min-w-0">
          <p className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" /> {site.location}
          </p>
          <h1 id="hero-heading" className="text-balance text-[clamp(2.75rem,7vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-foreground">
            {site.name}<span className="text-primary">.</span>
          </h1>
          <p className="mt-4 max-w-xl text-balance text-2xl font-medium leading-tight tracking-[-0.025em] text-primary sm:text-3xl">
            {site.title}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {site.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" className={cn(buttonVariants({ size: "lg" }), "group min-h-11 rounded-none px-5 sm:px-6")}>
              Explore projects <ArrowDownRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a href="#contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group min-h-11 rounded-none px-5 sm:px-6")}>
              Get in touch <ArrowUpRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 hover:text-primary hover:underline">
              GitHub <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 hover:text-primary hover:underline">
              LinkedIn <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="group relative mx-auto w-full max-w-[320px] pb-2 pr-2 lg:mx-0 lg:justify-self-end">
          <div aria-hidden="true" className="absolute inset-0 translate-x-1 translate-y-1 border border-primary/60 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-2 motion-safe:group-hover:translate-y-2" />
          <div className="relative aspect-[4/5] overflow-hidden border border-border bg-muted sm:aspect-[3/5]">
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

      <div className="border-t border-border bg-card/80">
        <Container className="grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ["Backend engineering", "REST APIs · Node.js"],
            ["Intelligent workflows", "AI · Automation · Webhooks"],
            ["Production infrastructure", "Linux · Nginx · Cloudflare"],
          ].map(([title, detail]) => (
            <div key={title} className="py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0">
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground">{detail}</p>
            </div>
          ))}
        </Container>
      </div>
    </section>
  )
}
