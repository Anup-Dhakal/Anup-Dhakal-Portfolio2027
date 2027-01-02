import Link from "next/link"
import {
  ArrowUpRight,
  ScanLine,
  ShieldCheck,
  Truck,
  ClipboardCheck,
} from "lucide-react"

import { Container } from "@/components/layout/container"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { buttonVariants } from "@/components/ui/button"

import { ProjectCard } from "@/components/projects/project-card"
import { ProjectVisual } from "@/components/projects/project-visual"

import { projects } from "@/data/portfolio"
import { projectHref } from "@/data/case-studies"
import { cn } from "@/lib/utils"

const workflowSteps = [
  { label: "Intake", icon: ScanLine },
  { label: "Validation", icon: ShieldCheck },
  { label: "Shipment", icon: Truck },
  { label: "Audit", icon: ClipboardCheck },
]

export function Projects() {
  const featured = projects[0]

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <Container>
        {/* Section heading */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="projects-heading"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Selected projects
              <span className="text-primary">.</span>
            </h2>

            <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
              A selection of professional systems and academic work.
            </p>
          </div>

          <Link
            href="/projects/"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-none"
            )}
          >
            All projects
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        {/* Project grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Featured project */}
          <Link
            href={projectHref(featured.slug)}
            aria-label={`Read case study: ${featured.name}`}
            className="
              group/project block min-w-0
              sm:col-span-2 lg:col-span-3
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-ring
            "
          >
            <Card
              className="
                gap-0 overflow-hidden rounded-none
                border border-border bg-card py-0
                motion-safe:transition-colors
                hover:border-primary/60
              "
            >
              <CardContent className="grid p-0 lg:grid-cols-2">
                {/* Featured project information */}
                <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8">
                  <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-wide text-primary">
                    <span
                      aria-hidden="true"
                      className="h-px w-6 bg-primary"
                    />
                    {featured.category} project
                  </p>

                  <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                    {featured.name}
                  </h3>

                  <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
                    {featured.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {featured.stack.map((technology) => (
                      <Badge
                        key={technology}
                        variant="secondary"
                        className="rounded-none font-mono text-xs"
                      >
                        {technology}
                      </Badge>
                    ))}
                  </div>

                  <span
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "mt-7 w-fit rounded-none"
                    )}
                  >
                    View case study
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>

                {/* Featured project illustration */}
                <div className="min-w-0 border-t border-border bg-muted/25 lg:border-l lg:border-t-0">
                  <ProjectVisual
                    slug={featured.slug}
                    featured
                  />

                  {featured.slug === "inventory-shipment-tracking" && (
                    <ol className="grid grid-cols-2 gap-y-4 px-4 py-5 min-[480px]:grid-cols-4">
                      {workflowSteps.map(({ label, icon: Icon }) => (
                        <li
                          key={label}
                          className="flex flex-col items-center gap-2 text-center"
                        >
                          <Icon
                            className="size-6 text-primary"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />

                          <span className="text-xs font-medium">
                            {label}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Remaining projects */}
          {projects.slice(1).map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}