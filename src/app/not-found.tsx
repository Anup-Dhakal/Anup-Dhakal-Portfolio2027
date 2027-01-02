import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Container } from "@/components/layout/container"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/config/site"
import { cn } from "@/lib/utils"

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center">
      <Container className="py-16">
        <div className="mx-auto max-w-xl border border-border bg-card p-7 sm:p-12">
          <Link href="/" className="inline-flex items-center gap-2 font-medium hover:text-primary">
            <span className="grid size-9 place-items-center border border-primary font-mono text-sm text-primary">AD.</span>
            {site.name}
          </Link>
          <p className="mt-10 font-mono text-sm font-medium text-primary">404</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Page not found.</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            This page may have moved or the address may be incorrect. You can find the main portfolio and project case studies below.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/" className={cn(buttonVariants({ size: "lg" }), "min-h-11 rounded-none")}>
              <ArrowLeft className="size-4" aria-hidden="true" /> Home
            </Link>
            <Link href="/projects/" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "min-h-11 rounded-none")}>
              All projects <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </main>
  )
}
