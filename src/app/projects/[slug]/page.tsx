import type { Metadata } from "next"
import { JsonLd } from "@/components/seo/json-ld"
import { site } from "@/config/site"
import { pageMetadata, projectPath } from "@/lib/seo"
import { projectSchema } from "@/lib/structured-data"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Container } from "@/components/layout/container"
import { Architecture } from "@/components/projects/architecture"
import { Badge } from "@/components/ui/badge"
import { ProjectCard } from "@/components/projects/project-card"
import { projects } from "@/data/portfolio"
import { getCaseStudy, getProject } from "@/data/case-studies"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  return project
    ? pageMetadata({
        title: `${project.name} | ${site.name}`,
        description: project.description,
        path: projectPath(project.slug),
      })
    : { title: "Project not found", robots: { index: false, follow: false } }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProject(slug)
  const study = getCaseStudy(slug)

  if (!project || !study) notFound()

  const related = projects.filter((item) => item.slug !== slug).slice(0, 2)

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <Navbar />
      <main id="top">
        <section className="border-b border-border bg-card">
          <Container className="py-10 sm:py-14">
            <Link href="/projects/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
              <ArrowLeft className="size-4" aria-hidden="true" /> All projects
            </Link>
            <p className="mt-7 font-mono text-xs uppercase tracking-wide text-primary">{project.category} project</p>
            <h1 className="mt-3 max-w-4xl text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">{project.name}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <Badge key={technology} variant="outline" className="rounded-none font-mono text-xs">{technology}</Badge>
              ))}
            </div>
          </Container>
        </section>

        <Container className="grid gap-9 py-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-start lg:gap-12">
          <article className="min-w-0 space-y-10">
            <section aria-labelledby="challenge-heading">
              <h2 id="challenge-heading" className="text-2xl font-semibold tracking-tight">The problem.</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{study.challenge}</p>
            </section>

            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="text-2xl font-semibold tracking-tight">Overview.</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{study.overview}</p>
            </section>

            <section aria-labelledby="architecture-heading">
              <h2 id="architecture-heading" className="mb-4 text-2xl font-semibold tracking-tight">System architecture.</h2>
              <Architecture stages={study.stages} />
            </section>

            <section aria-labelledby="contributions-heading">
              <h2 id="contributions-heading" className="text-2xl font-semibold tracking-tight">My contributions.</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-muted-foreground">
                {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
              </ul>
            </section>

            <section aria-labelledby="decisions-heading">
              <h2 id="decisions-heading" className="mb-4 text-2xl font-semibold tracking-tight">Technical decisions.</h2>
              <div className="divide-y divide-border border-y border-border">
                {study.designDecisions.map((decision) => (
                  <div key={decision.title} className="py-5">
                    <h3 className="font-semibold">{decision.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{decision.explanation}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          <aside aria-label="Project details" className="border border-border bg-card p-5 lg:sticky lg:top-24">
            <dl className="space-y-5">
              <div>
                <dt className="font-mono text-xs text-muted-foreground">ROLE</dt>
                <dd className="mt-1.5 text-sm font-medium">{study.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground">PROJECT TYPE</dt>
                <dd className="mt-1.5 text-sm font-medium">{project.category}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground">ENGINEERING FOCUS</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{study.engineeringFocus}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground">SOURCE</dt>
                <dd className="mt-1.5 text-sm">
                  {project.repository ? (
                    <a href={project.repository} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
                      Public repository <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">Private repository</span>
                  )}
                </dd>
              </div>
            </dl>
            {project.category === "Professional" && (
              <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">Organization and confidential implementation details are intentionally omitted.</p>
            )}
          </aside>
        </Container>

        <section className="border-t border-border bg-muted/30">
          <Container className="py-10 sm:py-14">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-2xl font-semibold tracking-tight">Explore more projects.</h2>
              <Link href="/projects/" className="text-sm font-medium text-primary hover:underline">All projects ↗</Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((item) => <ProjectCard key={item.slug} project={item} />)}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}
