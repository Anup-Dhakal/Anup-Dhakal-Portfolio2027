"use client"

import { useEffect, useRef, useState } from "react"

// About and Experience can share the same vertical position on desktop.
const sectionIds = ["projects", "about", "experience", "skills", "contact"] as const
export type SectionId = (typeof sectionIds)[number]

const scrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "])
const selectionWindow = 1200 // Allow the browser's smooth anchor scrolling to settle.

function sectionFromHash(hash: string) {
  return sectionIds.find((id) => hash === "#" + id) ?? null
}

export function useActiveSection(isHome: boolean) {
  const [section, setSection] = useState<SectionId | null>(null)
  const lockUntil = useRef(0)

  // Called only from actual navigation events, not during rendering.
  function selectSection(href: string) {
    const hash = href.startsWith("/#") ? href.slice(1) : href
    const next = href === "/projects/" ? "projects" : sectionFromHash(hash)
    if (next || hash === "#top" || href === "/") {
      lockUntil.current = Date.now() + selectionWindow
      setSection(next)
    }
  }

  useEffect(() => {
    if (!isHome) return

    let frame = 0

    function update() {
      frame = 0
      if (Date.now() < lockUntil.current) return

      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 64
      const marker = headerHeight + 48
      const hash = window.location.hash.slice(1)
      const candidates = sectionIds.flatMap((id) => {
        const element = document.getElementById(id)
        return element ? [{ id, top: element.getBoundingClientRect().top }] : []
      })
      const passed = candidates.filter((item) => item.top <= marker)

      let next: SectionId | null = null
      if (passed.length) {
        const nearest = Math.max(...passed.map((item) => item.top))
        const tied = passed.filter((item) => Math.abs(item.top - nearest) < 12)
        next = tied.find((item) => item.id === hash)?.id ?? tied[0]?.id ?? null
      }

      const scrollable = document.documentElement.scrollHeight > window.innerHeight + 2
      if (scrollable && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) {
        next = candidates.some((item) => item.id === "contact") ? "contact" : next
      }

      setSection(next)
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    function syncHash() {
      const hash = window.location.hash
      const next = sectionFromHash(hash)
      if (next || hash === "#top") {
        lockUntil.current = Date.now() + selectionWindow
        setSection(next)
      } else {
        lockUntil.current = 0
        schedule()
      }
    }

    // Explicit manual scrolling takes precedence over the previous navigation click.
    function release() {
      lockUntil.current = 0
    }

    function onKeyDown(event: KeyboardEvent) {
      if (!scrollKeys.has(event.key)) return
      const target = event.target
      if (target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("input,textarea,select,button"))) return
      release()
    }

    // Sync direct visits and history navigation even if the hash lands on
    // the same scroll position as another section.
    frame = window.requestAnimationFrame(() => {
      frame = 0
      syncHash()
    })
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    window.addEventListener("hashchange", syncHash)
    window.addEventListener("popstate", syncHash)
    window.addEventListener("wheel", release, { passive: true })
    window.addEventListener("touchmove", release, { passive: true })
    window.addEventListener("pointerdown", release, { passive: true })
    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      window.removeEventListener("hashchange", syncHash)
      window.removeEventListener("popstate", syncHash)
      window.removeEventListener("wheel", release)
      window.removeEventListener("touchmove", release)
      window.removeEventListener("pointerdown", release)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isHome])

  return { activeSection: isHome ? section : null, selectSection }
}
