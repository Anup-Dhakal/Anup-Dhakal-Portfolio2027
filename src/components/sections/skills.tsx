import {
  Server,
  Database,
  BrainCircuit,
  Cloud,
  Code,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import { Container } from "@/components/layout/container"
import { TechnologyIcon } from "@/components/shared/technology-icon"
import { skills } from "@/data/portfolio"

const categoryIcons: Record<string, LucideIcon> = {
  "Backend & APIs": Server,
  "Data & Security": Database,
  "AI & Computer Vision": BrainCircuit,
  Infrastructure: Cloud,
  Frontend: Code,
  "Tools & Testing": Wrench,
}

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 py-16 sm:py-24"
    >
      <Container>
        {/* Section heading */}
        <div className="mb-8">
          <h2
            id="skills-heading"
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Technical expertise
            <span className="text-primary">.</span>
          </h2>
        </div>

        {/* Expertise cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => {
            const Icon = categoryIcons[group.title] ?? Code

            return (
              <article
                key={group.title}
                className="
                  flex h-full min-w-0 flex-col
                  border border-border bg-card
                  p-5 sm:p-6
                  motion-safe:transition-colors
                  hover:border-primary/40
                "
              >
                {/* Category heading */}
                <div className="flex items-center gap-3">
                  <div
                    className="
                      grid size-11 shrink-0 place-items-center
                      border border-primary/20
                      bg-accent text-primary
                    "
                  >
                    <Icon
                      className="size-5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-lg font-semibold leading-tight">
                    {group.title}
                  </h3>
                </div>

                {/* Divider */}
                <div className="my-5 border-t border-border" />

                {/* Technology badges */}
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((technology) => (
                    <li
                      key={technology}
                      className="
                        inline-flex max-w-full items-center gap-2
                        border border-border bg-muted/50
                        px-2.5 py-2
                        text-xs font-medium text-muted-foreground
                      "
                    >
                      <TechnologyIcon
                        name={technology}
                        className="size-4 shrink-0 text-primary"
                      />

                      <span className="break-words">
                        {technology}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}