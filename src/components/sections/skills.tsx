import { Container } from "@/components/layout/container"
import { skills } from "@/data/portfolio"

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <h2 id="skills-heading" className="mb-7 text-3xl font-semibold tracking-tight sm:text-4xl">Technical expertise.</h2>
        <div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.title} className="border-b border-r border-border bg-card p-5 sm:p-6">
              <h3 className="font-semibold">{group.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
