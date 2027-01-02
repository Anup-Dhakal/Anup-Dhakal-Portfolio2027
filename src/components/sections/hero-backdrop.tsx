"use client"

import { useEffect, useRef } from "react"
import { GridPattern } from "@/components/ui/grid-pattern"

export function HeroBackdrop() {
  const backdropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const backdrop = backdropRef.current

    if (!backdrop) return

    const hero = backdrop.parentElement

    if (!hero) return

    const motionPreference = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    )

    let frame = 0
    let clientX = 0
    let clientY = 0

    function handlePointerMove(event: PointerEvent) {
      if (!motionPreference.matches || event.pointerType !== "mouse") {
        return
      }

      clientX = event.clientX
      clientY = event.clientY

      if (frame) return

      frame = window.requestAnimationFrame(() => {
        if (!hero || !backdrop) return

        const rect = hero.getBoundingClientRect()

        backdrop.style.setProperty(
          "--hero-pointer-x",
          `${clientX - rect.left}px`
        )

        backdrop.style.setProperty(
          "--hero-pointer-y",
          `${clientY - rect.top}px`
        )

        backdrop.dataset.active = "true"
        frame = 0
      })
    }

    function reset() {
      if (frame) {
        window.cancelAnimationFrame(frame)
        frame = 0
      }

      if (backdrop) {
        backdrop.dataset.active = "false"
      }
    }

    hero.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    })

    hero.addEventListener("pointerleave", reset)

    window.addEventListener("blur", reset)

    motionPreference.addEventListener("change", reset)

    return () => {
      reset()

      hero.removeEventListener("pointermove", handlePointerMove)
      hero.removeEventListener("pointerleave", reset)

      window.removeEventListener("blur", reset)

      motionPreference.removeEventListener("change", reset)
    }
  }, [])

  return (
    <div
      ref={backdropRef}
      aria-hidden="true"
      className="hero-backdrop pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Background photograph */}
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: "url('/images/hero-background.webp')",
          backgroundPosition: "65% 75%",
        }}
      />

      {/* Readability overlay */}
      <div className="hero-photo-overlay absolute inset-0" />

      {/* Default subtle grid */}
      <GridPattern
        width={40}
        height={40}
        className="fill-transparent stroke-primary/10"
      />

      {/* Mouse-following soft glow */}
      <div className="hero-cursor-glow absolute inset-0" />

      {/* Highlighted grid inside the cursor radius */}
      <div className="hero-cursor-grid absolute inset-0">
        <GridPattern
          width={40}
          height={40}
          className="fill-transparent stroke-primary/60"
        />
      </div>
    </div>
  )
}