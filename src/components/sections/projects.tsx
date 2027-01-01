import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Architecture } from "@/components/projects/architecture"
import { ProjectCard } from "@/components/projects/project-card"
import { projects } from "@/data/portfolio"
import { getCaseStudy, projectHref } from "@/data/case-studies"

export function Projects() {
  const featured = projects[0]
  const featuredStudy = getCaseStudy(featured.slug)

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="projects-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">Selected projects.</h2>
            <p className="mt-2 max-w-lg text-sm text-muted-foreground">Professional systems and academic work, focused on technical contributions.</p>
          </div>
          <Link href="/projects/" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            All projects <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <Card className="rounded-none border border-border bg-card py-0 md:col-span-3">
            <CardContent className="grid gap-7 p-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-wide text-primary">{featured.category} project</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  <Link href={projectHref(featured.slug)} className="hover:text-primary">{featured.name}</Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{featured.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {featured.stack.map((technology) => <Badge key={technology} variant="outline" className="rounded-none font-mono text-xs">{technology}</Badge>)}
                </div>
                <Link href={projectHref(featured.slug)} aria-label={"Read case study: " + featured.name} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                  View case study <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              {featuredStudy && <Architecture stages={featuredStudy.stages} />}
            </CardContent>
          </Card>
          {projects.slice(1).map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </Container>
    </section>
  )
}
