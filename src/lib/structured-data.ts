import { site } from "@/config/site"
import { projects, type Project } from "@/data/portfolio"
import {
  absoluteUrl, homeTitle, homeDescription,
  projectsTitle, projectsDescription, projectPath,
} from "@/lib/seo"

const personId = absoluteUrl("/#person")
const websiteId = absoluteUrl("/#website")

export function profileSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
        name: site.name,
        description: homeDescription,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": absoluteUrl("/#profile"),
        url: absoluteUrl("/"),
        name: homeTitle,
        description: homeDescription,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: absoluteUrl("/"),
        image: absoluteUrl(site.portrait),
        jobTitle: site.title,
        description: site.description,
        sameAs: [site.github, site.linkedin],
      },
    ],
  }
}

function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function projectsSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl("/projects/#page"),
        url: absoluteUrl("/projects/"),
        name: projectsTitle,
        description: projectsDescription,
        isPartOf: { "@id": websiteId },
        inLanguage: "en",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "WebPage",
              name: project.name,
              url: absoluteUrl(projectPath(project.slug)),
            },
          })),
        },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
      ]),
    ],
  }
}

export function projectSchema(project: Project) {
  const path = projectPath(project.slug)

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": absoluteUrl(`${path}#page`),
        url: absoluteUrl(path),
        name: `${project.name} | ${site.name}`,
        description: project.description,
        isPartOf: { "@id": websiteId },
        inLanguage: "en",
        about: {
          "@type": "Thing",
          name: project.name,
          description: project.description,
        },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: project.name, path },
      ]),
    ],
  }
}
