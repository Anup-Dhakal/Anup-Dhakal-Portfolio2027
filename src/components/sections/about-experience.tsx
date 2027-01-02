import { UserRound, Briefcase, MapPin, CalendarDays } from "lucide-react";

import { Container } from "@/components/layout/container";
import { experience } from "@/data/portfolio";
import Image from "next/image";
import { site } from "@/config/site";

export function AboutExperience() {
  return (
    <div className="border-y border-border bg-muted/30 py-16 sm:py-24">
      <Container
        className="
          grid items-start gap-10
          lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]
          lg:gap-12
        "
      >
        {/* About section */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="scroll-mt-24"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center border border-primary/20 bg-accent text-primary">
              <UserRound className="size-5" />
            </div>

            <h2
              id="about-heading"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              About me
              <span className="text-primary">.</span>
            </h2>
          </div>

          <div className="mt-6 border border-border bg-card p-6 sm:p-8">
            <figure className="relative mb-6 aspect-[4/5] w-full max-w-[220px] overflow-hidden border border-border bg-muted">
              <Image
                src={site.portrait}
                alt="Portrait of Anup Dhakal"
                fill
                sizes="220px"
                className="object-cover object-bottom"
              />
            </figure>
            <p className="text-lg font-medium leading-relaxed text-foreground">
              I&apos;m a Computer Engineering graduate and backend-focused
              developer based in Kathmandu, Nepal.
            </p>

            <p className="mt-5 leading-relaxed text-muted-foreground">
              I enjoy designing dependable systems, connecting services and
              turning business requirements into maintainable software.
            </p>

            <p className="mt-4 leading-relaxed text-muted-foreground">
              My experience spans API development, AI-assisted workflows,
              database design, testing and production deployment.
            </p>

            <div className="mt-6 flex items-center gap-2 border-t border-border pt-5 text-sm text-muted-foreground">
              <MapPin className="size-4 shrink-0 text-primary" />
              Kathmandu, Nepal
            </div>
          </div>
        </section>

        {/* Experience section */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="min-w-0 scroll-mt-24"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center border border-primary/20 bg-accent text-primary">
              <Briefcase className="size-5" />
            </div>

            <h2
              id="experience-heading"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Experience
              <span className="text-primary">.</span>
            </h2>
          </div>

          {/* Timeline */}
          <ol className="mt-6 ml-2 space-y-5 border-l border-border pl-5 sm:pl-7">
            {experience.map((job) => (
              <li key={job.role} className="relative">
                {/* Timeline marker */}
                <span
                  aria-hidden="true"
                  className="
                    absolute -left-[26px] top-6 size-3
                    border border-primary bg-primary
                    sm:-left-[34px]
                  "
                />

                <article
                  className="
                    border border-border bg-card p-5 sm:p-6
                    motion-safe:transition-colors
                    hover:border-primary/40
                  "
                >
                  <div className="flex items-center gap-2 font-mono text-xs text-primary">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    {job.period}
                  </div>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight">
                    {job.role}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4" aria-hidden="true" />
                    {job.location}
                  </p>

                  <div className="my-4 border-t border-border" />

                  <ul className="list-disc space-y-3 pl-4 text-sm leading-relaxed text-muted-foreground">
                    {job.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>
      </Container>
    </div>
  );
}
