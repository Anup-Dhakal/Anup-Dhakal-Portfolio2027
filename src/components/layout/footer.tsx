import { ArrowUp } from "lucide-react"
import { Container } from "@/components/layout/container"
import { site } from "@/config/site"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {site.name} · {site.location}</p>
        <a href="#top" className="inline-flex items-center gap-1 hover:text-primary">
          Back to top <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </Container>
    </footer>
  )
}
