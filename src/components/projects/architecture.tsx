import type { ArchitectureStage } from "@/data/case-studies"

export function Architecture({ stages }: { stages: ArchitectureStage[] }) {
  return (
    <figure className="min-w-0 border border-border bg-muted/40 p-4 sm:p-5">
      <ol className="space-y-0">
        {stages.map((stage, index) => (
          <li key={stage.label} className="grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-3">
            <div aria-hidden="true" className="relative flex flex-col items-center">
              <span className="relative z-10 grid size-8 place-items-center border border-primary/60 bg-background font-mono text-xs font-medium text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              {index < stages.length - 1 && <span className="absolute bottom-0 top-8 w-px bg-border" />}
            </div>
            <div className={index === stages.length - 1 ? "min-w-0" : "min-w-0 pb-4"}>
              <p className="break-words text-sm font-semibold leading-snug">{stage.label}</p>
              <p className="mt-1 break-words text-xs leading-relaxed text-muted-foreground">{stage.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">
        High-level conceptual workflow; not a production system diagram.
      </figcaption>
    </figure>
  )
}
