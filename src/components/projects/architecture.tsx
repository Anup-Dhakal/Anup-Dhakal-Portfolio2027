import { ArrowDown, ArrowRight } from "lucide-react"
import type { ArchitectureStage } from "@/data/case-studies"

export function Architecture({ stages }: { stages: ArchitectureStage[] }) {
  return (
    <figure className="border border-border bg-muted/40 p-4 sm:p-6">
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-1.5">
        {stages.map((stage, index) => (
          <li key={stage.label} className="flex min-w-0 flex-1 flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-1.5">
            {index > 0 && (
              <span aria-hidden="true" className="self-center text-primary">
                <ArrowDown className="size-4 md:hidden" />
                <ArrowRight className="hidden size-4 md:block" />
              </span>
            )}
            <div className="flex min-h-24 min-w-0 flex-1 flex-col justify-center border border-border bg-background p-3">
              <p className="text-sm font-semibold">{stage.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{stage.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-xs text-muted-foreground">
        High-level conceptual workflow; not a production system diagram.
      </figcaption>
    </figure>
  )
}
