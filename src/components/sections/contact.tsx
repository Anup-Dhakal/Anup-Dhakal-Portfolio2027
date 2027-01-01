import { ArrowUpRight, Mail } from "lucide-react"
import { Container } from "@/components/layout/container"
import { site } from "@/config/site"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 border-t border-border bg-card py-12 sm:py-16">
      <Container className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">Let&apos;s connect.</h2>
          <p className="mt-3 max-w-lg text-muted-foreground">Have a technical question, a project idea or a professional opportunity? Get in touch.</p>
          <a href={"mailto:" + site.email} className="mt-4 inline-block break-all text-sm font-medium text-primary hover:underline">{site.email}</a>
          <p className="mt-3 flex gap-5 text-sm text-muted-foreground">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary">GitHub ↗</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary">LinkedIn ↗</a>
          </p>
        </div>
        <a href={"mailto:" + site.email} className={cn(buttonVariants({ size: "lg" }), "w-fit rounded-none px-6")}>
          <Mail className="size-4" aria-hidden="true" />
          Email me
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </Container>
    </section>
  )
}
