import {
  GraduationCap,
  Award,
  BadgeCheck,
  BookOpen,
  MapPin,
  CalendarDays,
} from "lucide-react"

import { Container } from "@/components/layout/container"

const credentials = [
  {
    title: "Registered Computer Engineer",
    issuer: "Nepal Engineering Council",
    icon: BadgeCheck,
  },
  {
    title: "Deep Learning Specialization",
    issuer: null,
    icon: BookOpen,
  },
  {
    title: "Supervised Machine Learning",
    issuer: "Coursera",
    icon: BookOpen,
  },
]

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24 border-t border-border py-16 sm:py-24"
    >
      <Container>
        {/* Section heading */}
        <h2
          id="education-heading"
          className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Education &amp; credentials
          <span className="text-primary">.</span>
        </h2>

        <div className="grid items-stretch gap-4 lg:grid-cols-2">
          {/* Academic education */}
          <article className="flex h-full flex-col border border-border bg-card p-6 sm:p-8">
            <div className="grid size-14 place-items-center border border-primary/20 bg-accent text-primary">
              <GraduationCap
                className="size-7"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <div className="mt-6 flex items-center gap-2 font-mono text-xs text-primary">
              <CalendarDays
                className="size-4"
                aria-hidden="true"
              />
              2021 — 2025
            </div>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight">
              BE in Computer Engineering
            </h3>

            <p className="mt-3 leading-relaxed text-muted-foreground">
              Khwopa College of Engineering
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin
                className="size-4 text-primary"
                aria-hidden="true"
              />
              Bhaktapur, Nepal
            </p>
          </article>

          {/* Professional credentials */}
          <article className="h-full border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="grid size-11 shrink-0 place-items-center border border-primary/20 bg-accent text-primary">
                <Award
                  className="size-5"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  Professional credentials
                </h3>

                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  2024 — 2025
                </p>
              </div>
            </div>

            {/* Credentials list */}
            <ul className="mt-5 divide-y divide-border border-t border-border">
              {credentials.map(({ title, issuer, icon: Icon }) => (
                <li
                  key={title}
                  className="flex items-start gap-3 py-4 last:pb-0"
                >
                  <div className="grid size-9 shrink-0 place-items-center border border-border bg-muted/40 text-primary">
                    <Icon
                      className="size-4"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-relaxed">
                      {title}
                    </p>

                    {issuer && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {issuer}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Container>
    </section>
  )
}