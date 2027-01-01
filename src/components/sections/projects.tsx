import { ArrowUpRight } from "lucide-react"
import { Container } from "@/components/layout/container"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { projects, type Project } from "@/data/portfolio"

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <p className="font-mono text-xs uppercase tracking-wide text-primary">{project.category} project</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">{project.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((technology) => (
          <Badge key={technology} variant="outline" className="rounded-none font-mono text-xs">{technology}</Badge>
        ))}
      </div>
      <details className="mt-5 border-t border-border pt-4 text-sm">
        <summary className="cursor-pointer font-medium text-primary">Technical contributions</summary>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
        </ul>
      </details>
      {project.repository && (
        <a href={project.repository} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
          Public repository <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </>
  )
}

function ConceptualDiagram() {
  return (
    <div role="img" aria-label="High-level conceptual inventory workflow: intake, QR scan, shipment and delivery, with audit events across all stages." className="flex min-h-48 flex-col justify-center border border-border bg-muted p-5 sm:p-6">
      <p className="mb-5 font-mono text-xs text-muted-foreground">Conceptual inventory lifecycle</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {["Intake", "QR scan", "Shipment", "Delivery"].map((label) => (
          <div key={label} className="border border-primary/30 bg-background px-2 py-4 text-center font-mono text-xs">{label}</div>
        ))}
      </div>
      <div className="mx-auto my-3 h-5 w-px bg-primary/60" aria-hidden="true" />
      <div className="border border-dashed border-primary/50 py-3 text-center font-mono text-xs text-primary">Audit events & state validation</div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2 id="projects-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">Selected projects.</h2>
          <p className="max-w-sm text-sm text-muted-foreground">Professional systems and academic work, focused on technical contributions.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <Card className="rounded-none border border-border bg-card py-0 md:col-span-3">
            <CardContent className="grid gap-7 p-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:p-8">
              <div><ProjectDetails project={projects[0]} /></div>
              <ConceptualDiagram />
            </CardContent>
          </Card>
          {projects.slice(1).map((project) => (
            <Card key={project.slug} className="rounded-none border border-border bg-card py-0">
              <CardContent className="p-5 lg:p-6"><ProjectDetails project={project} /></CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  )
}
