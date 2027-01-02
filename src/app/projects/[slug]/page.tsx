import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Check,
} from "lucide-react"

import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Container } from "@/components/layout/container"

import { Architecture } from "@/components/projects/architecture"
import { ProjectCard } from "@/components/projects/project-card"
import { ProjectVisual } from "@/components/projects/project-visual"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"

import { JsonLd } from "@/components/seo/json-ld"
import { pageMetadata, projectPath } from "@/lib/seo"
import { projectSchema } from "@/lib/structured-data"

import { site } from "@/config/site"
import { projects } from "@/data/portfolio"
import { getCaseStudy, getProject } from "@/data/case-studies"
import { cn } from "@/lib/utils"

type ProjectPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params

  const project = getProject(slug)

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    }
  }

  return pageMetadata({
    title: `${project.name} | ${site.name}`,
    description: project.description,
    path: projectPath(project.slug),
  })
}

const sections = [
  { id: "problem", label: "The problem" },
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "System architecture" },
  { id: "contributions", label: "My contributions" },
  { id: "decisions", label: "Technical decisions" },
]

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params

  const project = getProject(slug)
  const study = getCaseStudy(slug)

  if (!project || !study) {
    notFound()
  }

  const related = projects
    .filter((item) => item.slug !== slug)
    .slice(0, 2)

  return (
    <>
      <JsonLd data={projectSchema(project)} />

      <Navbar />

      <main id="top">

        {/* =========================
            PROJECT HERO
        ========================== */}

        <section className="border-b border-border bg-muted/30">
          <Container className="py-8 sm:py-12">

            <Link
              href="/projects/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="size-4" />
              All projects
            </Link>

            <div className="mt-6 grid overflow-hidden border border-border bg-card lg:grid-cols-2">

              {/* Project information */}

              <div className="flex min-w-0 flex-col justify-center p-6 sm:p-9">

                <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-wide text-primary">
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-primary"
                  />
                  {project.category} project
                </p>

                <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl xl:text-5xl">
                  {project.name}
                </h1>

                <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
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

                {/* Role */}

                <div className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                  <div className="grid size-10 shrink-0 place-items-center border border-primary/20 bg-accent text-primary">
                    <Briefcase
                      className="size-5"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <p className="font-mono text-xs text-muted-foreground">
                      MY ROLE
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {study.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Project-specific illustration */}

              <figure className="flex min-w-0 flex-col justify-center border-t border-border bg-muted/30 lg:border-l lg:border-t-0">
                <ProjectVisual
                  slug={project.slug}
                  featured
                />

                <figcaption className="px-5 py-3 text-center text-xs text-muted-foreground">
                  Conceptual project illustration
                </figcaption>
              </figure>
            </div>
          </Container>
        </section>

        {/* =========================
            CASE STUDY CONTENT
        ========================== */}

        <Container className="grid items-start gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-10 lg:py-16">

          <article className="min-w-0 space-y-8">

            {/* The problem */}

            <section
              id="problem"
              aria-labelledby="problem-heading"
              className="scroll-mt-24 border border-border bg-card p-6 sm:p-8"
            >
              <h2
                id="problem-heading"
                className="text-2xl font-semibold tracking-tight"
              >
                The problem.
              </h2>

              <p className="mt-4 leading-relaxed text-muted-foreground">
                {study.challenge}
              </p>
            </section>

            {/* Overview */}

            <section
              id="overview"
              aria-labelledby="overview-heading"
              className="scroll-mt-24 border border-border bg-card p-6 sm:p-8"
            >
              <h2
                id="overview-heading"
                className="text-2xl font-semibold tracking-tight"
              >
                Overview.
              </h2>

              <p className="mt-4 leading-relaxed text-muted-foreground">
                {study.overview}
              </p>
            </section>

            {/* Architecture */}

            <section
              id="architecture"
              aria-labelledby="architecture-heading"
              className="scroll-mt-24"
            >
              <h2
                id="architecture-heading"
                className="mb-4 text-2xl font-semibold tracking-tight"
              >
                System architecture.
              </h2>

              <Architecture stages={study.stages} />
            </section>

            {/* Contributions */}

            <section
              id="contributions"
              aria-labelledby="contributions-heading"
              className="scroll-mt-24"
            >
              <h2
                id="contributions-heading"
                className="mb-4 text-2xl font-semibold tracking-tight"
              >
                My contributions.
              </h2>

              <ul className="space-y-3">
                {project.contributions.map((contribution) => (
                  <li
                    key={contribution}
                    className="flex items-start gap-4 border border-border bg-card p-5"
                  >
                    <div className="grid size-8 shrink-0 place-items-center border border-primary/20 bg-accent text-primary">
                      <Check
                        className="size-4"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="min-w-0 text-sm leading-relaxed text-muted-foreground">
                      {contribution}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Technical decisions */}

            <section
              id="decisions"
              aria-labelledby="decisions-heading"
              className="scroll-mt-24"
            >
              <h2
                id="decisions-heading"
                className="mb-4 text-2xl font-semibold tracking-tight"
              >
                Technical decisions.
              </h2>

              <div className="divide-y divide-border border border-border bg-card">
                {study.designDecisions.map((decision) => (
                  <div
                    key={decision.title}
                    className="p-5 sm:p-6"
                  >
                    <h3 className="font-semibold">
                      {decision.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {decision.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* =========================
              STICKY SIDEBAR
          ========================== */}

          <aside
            aria-label="Case study navigation and details"
            className="space-y-4 lg:sticky lg:top-24"
          >

            {/* Table of contents */}

            <nav
              aria-label="Case study sections"
              className="border border-border bg-card p-5"
            >
              <h2 className="font-semibold">On this page</h2>

              <ul className="mt-4 space-y-1">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="
                        block border-l-2 border-transparent
                        py-2 pl-3 text-sm text-muted-foreground
                        hover:border-primary hover:text-primary
                        motion-safe:transition-colors
                      "
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Project details */}

            <div className="border border-border bg-card p-5">
              <h2 className="font-semibold">Project details</h2>

              <dl className="mt-5 space-y-5">
                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    PROJECT TYPE
                  </dt>

                  <dd className="mt-2 text-sm font-medium">
                    {project.category}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    ENGINEERING FOCUS
                  </dt>

                  <dd className="mt-2 text-sm leading-relaxed">
                    {study.engineeringFocus}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    SOURCE CODE
                  </dt>

                  <dd className="mt-2 text-sm">
                    {project.repository ? (
                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        Public repository
                        <ArrowUpRight className="size-4" />
                      </a>
                    ) : (
                      <span className="text-muted-foreground">
                        Private repository
                      </span>
                    )}
                  </dd>
                </div>
              </dl>

              {project.category === "Professional" && (
                <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                  Organization and confidential implementation
                  details are intentionally omitted.
                </p>
              )}
            </div>

            <Link
              href="/#contact"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "w-full rounded-none"
              )}
            >
              Discuss this project
              <ArrowUpRight className="size-4" />
            </Link>
          </aside>
        </Container>

        {/* =========================
            RELATED PROJECTS
        ========================== */}

        <section className="border-t border-border bg-muted/30">
          <Container className="py-12 sm:py-16">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Explore more projects.
              </h2>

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

            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <ProjectCard
                  key={item.slug}
                  project={item}
                />
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  )
}