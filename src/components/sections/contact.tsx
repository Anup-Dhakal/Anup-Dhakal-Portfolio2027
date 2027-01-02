import { Mail } from "lucide-react"
import { Container } from "@/components/layout/container"
import { ContactForm } from "@/components/contact/contact-form"
import { site } from "@/config/site"
import { SocialLinks } from "@/components/shared/social-links"


export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 border-t border-border bg-card py-12 sm:py-16">
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-start lg:gap-16">
        <div className="min-w-0">
          <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s connect.
          </h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Have a technical question, a project idea or a professional opportunity? Get in touch.
          </p>
          <a
            href={"mailto:" + site.email}
            className="mt-6 inline-flex max-w-full items-start gap-2 text-sm font-medium text-primary hover:underline"
          >
            <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span className="break-all">{site.email}</span>
          </a>
          <SocialLinks className="mt-6" />
        </div>
        <ContactForm />
      </Container>
    </section>
  )
}
