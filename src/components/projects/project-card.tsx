import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ProjectVisual } from "@/components/projects/project-visual"

import type { Project } from "@/data/portfolio"
import { projectHref } from "@/data/case-studies"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={projectHref(project.slug)}
      aria-label={`Read case study: ${project.name}`}
      className="
        group/project block h-full min-w-0
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-ring
      "
    >
      <Card
        className="
          flex h-full flex-col gap-0 overflow-hidden
          rounded-none border border-border bg-card py-0
          motion-safe:transition-colors
          hover:border-primary/60
        "
      >
        <ProjectVisual slug={project.slug} />

        <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="font-mono text-xs uppercase tracking-wide text-primary">
            {project.category} project
          </p>

          <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight">
            {project.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <Badge
                key={technology}
                variant="secondary"
                className="rounded-none font-mono text-xs"
              >
                {technology}
              </Badge>
            ))}
          </div>

          <div className="mt-auto pt-6">
            <div className="flex items-center justify-between gap-2 border-t border-border pt-4 text-sm font-medium text-primary">
              View case study

              <ArrowUpRight
                className="
                  size-4 shrink-0
                  motion-safe:transition-transform
                  motion-safe:group-hover/project:translate-x-0.5
                  motion-safe:group-hover/project:-translate-y-0.5
                "
                aria-hidden="true"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}