import type { MetadataRoute } from "next"
import { projects } from "@/data/portfolio"
import { absoluteUrl, projectPath } from "@/lib/seo"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects/", ...projects.map((project) => projectPath(project.slug))]
    .map((path) => ({ url: absoluteUrl(path) }))
}
