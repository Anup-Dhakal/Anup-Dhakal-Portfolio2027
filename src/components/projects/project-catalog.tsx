"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/projects/project-card"
import { projects } from "@/data/portfolio"

const categories = ["All", "Professional", "Academic"] as const
type Category = (typeof categories)[number]

export function ProjectCatalog() {
  const [category, setCategory] = useState<Category>("All")
  const visible = category === "All" ? projects : projects.filter((project) => project.category === category)

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-border py-4">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <Button
              key={item}
              type="button"
              variant={category === item ? "default" : "outline"}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className="rounded-none"
              size="sm"
            >
              {item}
            </Button>
          ))}
        </div>
        <p role="status" className="text-xs text-muted-foreground">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {visible.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </>
  )
}
