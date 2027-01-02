import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Project } from "@/data/portfolio"
import { projectHref } from "@/data/case-studies"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={projectHref(project.slug)}
      aria-label={"Read case study: " + project.name}
      className="group block h-full min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <Card className="h-full rounded-none border border-border bg-card py-0 motion-safe:transition-colors group-hover:border-primary/70 group-focus-visible:border-primary">
        <CardContent className="flex h-full flex-col p-5 sm:p-6">
          <p className="text-xs font-medium text-primary">{project.category} project</p>
          <h3 className="mt-2 break-words text-xl font-semibold tracking-tight motion-safe:transition-colors group-hover:text-primary">
            {project.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <Badge key={technology} variant="outline" className="rounded-none font-mono text-xs">{technology}</Badge>
            ))}
          </div>
          <div className="mt-auto pt-6">
            <div className="flex items-center justify-between gap-2 border-t border-border pt-3 text-sm font-medium text-primary">
              View case study
              <ArrowUpRight className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
