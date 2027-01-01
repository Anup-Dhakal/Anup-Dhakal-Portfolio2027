import { JsonLd } from "@/components/seo/json-ld"
import { pageMetadata, projectsTitle, projectsDescription } from "@/lib/seo"
import { projectsSchema } from "@/lib/structured-data"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Container } from "@/components/layout/container"
import { ProjectCatalog } from "@/components/projects/project-catalog"

export const metadata = pageMetadata({
  title: projectsTitle,
  description: projectsDescription,
  path: "/projects/",
})

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={projectsSchema()} />
      <Navbar />
      <main id="top" className="min-h-[70vh]">
        <Container className="py-12 sm:py-16">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="size-4" aria-hidden="true" /> Home
          </Link>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Projects.</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Professional systems and academic work, with case studies focused on the problems, workflows and technical contributions.
          </p>
          <div className="mt-8"><ProjectCatalog /></div>
          <p className="mt-7 text-sm text-muted-foreground">Professional case studies use conceptual diagrams and omit confidential organization details.</p>
        </Container>
      </main>
      <Footer />
    </>
  )
}
