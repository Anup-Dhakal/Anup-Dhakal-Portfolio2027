import type { Metadata } from "next"
import { site } from "@/config/site"

export function absoluteUrl(path: string) {
  return new URL(path, site.url).href
}

export const homeTitle = `${site.name} | ${site.title}`
export const homeDescription = `${site.name} is a backend developer and computer engineer in ${site.location}, building APIs, integrations and automation. Explore projects and technical case studies.`
export const projectsTitle = `Projects | ${site.name}`
export const projectsDescription =
  "Explore Anup Dhakal's backend systems, integration, automation and computer vision projects, including technical case studies."

export function projectPath(slug: string) {
  return `/projects/${slug}/`
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const url = absoluteUrl(path)
  const image = absoluteUrl("/images/portfolio-og.png")

  return {
    metadataBase: new URL(site.url),
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title,
      description,
      url,
      images: [{
        url: image,
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.title}`,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: `${site.name} — ${site.title}` }],
    },
  }
}
