import { Container } from "@/components/layout/container"

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="scroll-mt-24 border-t border-border py-12 sm:py-16">
      <Container className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
        <h2 id="education-heading" className="max-w-sm text-3xl font-semibold tracking-tight sm:text-4xl">Education & credentials.</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="border border-border bg-card p-5">
            <p className="font-mono text-xs text-primary">2021 — 2025</p>
            <h3 className="mt-2 font-semibold">BE in Computer Engineering</h3>
            <p className="mt-2 text-sm text-muted-foreground">Khwopa College of Engineering, Bhaktapur</p>
          </div>
          <div className="border border-border bg-card p-5">
            <p className="font-mono text-xs text-primary">2024 — 2025</p>
            <h3 className="mt-2 font-semibold">Certifications</h3>
            <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
              <li>Registered Computer Engineer — Nepal Engineering Council</li>
              <li>Deep Learning Specialization</li>
              <li>Supervised Machine Learning — Coursera</li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
