import {
  Package,
  ScanLine,
  Truck,
  CreditCard,
  Server,
  ShieldCheck,
  Plane,
  CalendarDays,
  Star,
  CarFront,
  Camera,
  Gauge,
  Workflow,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

type ProjectVisualConfig = {
  main: LucideIcon
  left: LucideIcon
  right: LucideIcon
}

const visuals: Record<string, ProjectVisualConfig> = {
  "inventory-shipment-tracking": {
    main: Package,
    left: ScanLine,
    right: Truck,
  },

  "payment-gateway-integration": {
    main: CreditCard,
    left: Server,
    right: ShieldCheck,
  },

  "flight-review-automation": {
    main: Plane,
    left: CalendarDays,
    right: Star,
  },

  smartflow: {
    main: CarFront,
    left: Camera,
    right: Gauge,
  },
}

const fallbackVisual: ProjectVisualConfig = {
  main: Workflow,
  left: Server,
  right: ShieldCheck,
}

export function ProjectVisual({
  slug,
  featured = false,
}: {
  slug: string
  featured?: boolean
}) {
  const {
    main: MainIcon,
    left: LeftIcon,
    right: RightIcon,
  } = visuals[slug] ?? fallbackVisual

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative isolate flex items-center justify-center overflow-hidden",
        "border-b border-border bg-muted/40",
        featured
          ? "min-h-[230px] sm:min-h-[260px]"
          : "aspect-[16/9]"
      )}
    >
      {/* Background dots */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(var(--primary)_1px,transparent_1px)]
          [background-size:20px_20px]
          opacity-[0.12]
        "
      />

      {/* Soft accent glow */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_center,var(--primary),transparent_70%)]
          opacity-[0.06]
        "
      />

      {/* Conceptual technical illustration */}
      <div className="flex w-full max-w-[380px] items-center justify-center gap-2 px-4">
        <div className="grid size-10 shrink-0 place-items-center border border-border bg-card text-primary">
          <LeftIcon className="size-5" />
        </div>

        <div className="w-full max-w-16 border-t border-dashed border-primary/40" />

        <div
          className={cn(
            "relative shrink-0",
            featured ? "size-28 sm:size-32" : "size-20 sm:size-24"
          )}
        >
          <div className="absolute inset-0 translate-x-2 translate-y-2 border border-primary/30 bg-accent" />

          <div
            className="
              relative grid h-full w-full place-items-center
              border border-primary/30 bg-card text-primary
              motion-safe:transition-transform
              motion-safe:duration-300
              motion-safe:group-hover/project:-translate-y-1
            "
          >
            <MainIcon
              strokeWidth={1.5}
              className={featured ? "size-14" : "size-10"}
            />
          </div>
        </div>

        <div className="w-full max-w-16 border-t border-dashed border-primary/40" />

        <div className="grid size-10 shrink-0 place-items-center border border-border bg-card text-primary">
          <RightIcon className="size-5" />
        </div>
      </div>
    </div>
  )
}