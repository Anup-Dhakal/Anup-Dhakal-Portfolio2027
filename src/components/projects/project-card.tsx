import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { Project } from "@/data/portfolio"
import { projectHref } from "@/data/case-studies"

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="h-full rounded-none border border-border bg-card py-0">
      <CardContent className="flex h-full flex-col p-5 sm:p-6">
        <p className="text-xs font-medium text-primary">{project.category} project</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight">
          <Link href={projectHref(project.slug)} className="hover:text-primary">
            {project.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <Badge key={technology} variant="outline" className="rounded-none font-mono text-xs">{technology}</Badge>
          ))}
        </div>
        <div className="mt-auto pt-6">
          <Link href={projectHref(project.slug)} aria-label={"Read case study: " + project.name} className="inline-flex items-center gap-1.5 border-t border-border pt-3 text-sm font-medium text-primary hover:underline">
            View case study <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
