import { Container } from "@/components/layout/container"
import { experience } from "@/data/portfolio"

export function AboutExperience() {
  return (
    <section className="border-y border-border bg-card py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div id="about" className="scroll-mt-24">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">About me.</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">I&apos;m a Computer Engineering graduate and backend-focused developer based in Kathmandu, Nepal.</p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">I enjoy designing dependable systems, connecting services and turning business requirements into maintainable software. My experience spans API development, AI-assisted workflows, database design, testing and production deployment.</p>
        </div>
        <div id="experience" className="scroll-mt-24">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Experience.</h2>
          <div className="mt-6 border-l border-border pl-6">
            {experience.map((job) => (
              <article key={job.role} className="relative pb-8 last:pb-0">
                <span aria-hidden="true" className="absolute -left-[29px] top-1.5 size-2.5 border border-primary bg-primary" />
                <p className="font-mono text-xs text-primary">{job.period}</p>
                <h3 className="mt-1 text-xl font-semibold">{job.role}</h3>
                <p className="mt-1 text-sm text-muted-foreground">Professional experience · {job.location}</p>
                <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted-foreground">
                  {job.contributions.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
