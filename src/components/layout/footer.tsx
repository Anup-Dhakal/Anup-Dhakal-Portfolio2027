import Link from "next/link"

import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react"

import { Container } from "@/components/layout/container"
import { SocialLinks } from "@/components/shared/social-links"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/config/site"
import { cn } from "@/lib/utils"

const quickLinks = [
  { label: "About me", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/projects/" },
  { label: "Technical expertise", href: "/#skills" },
  { label: "Education", href: "/#education" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-navbar">
      <Container>

        {/* Main footer */}
        <div
          className="
            grid gap-x-10 gap-y-10 py-12
            sm:grid-cols-2 sm:py-16
            lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.75fr)_minmax(0,1fr)]
          "
        >

          {/* Brand and introduction */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">

            <Link
              href="/"
              className="text-2xl font-semibold tracking-[-0.045em] text-foreground sm:text-3xl"
            >
              {site.name}
              <span className="text-primary">.</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {site.title}. Building reliable APIs,
              integrated systems and intelligent workflows.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              {site.location}
            </div>

            <Link
              href="/#contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-6 rounded-none"
              )}
            >
              Get in touch

              <ArrowUpRight
                className="size-4"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h2 className="font-semibold text-foreground">
              Quick links
            </h2>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="
                      text-sm text-muted-foreground
                      hover:text-primary hover:underline
                      motion-safe:transition-colors
                    "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Professional profiles */}
          <div className="min-w-0">
            <h2 className="font-semibold text-foreground">
              Connect
            </h2>

            <SocialLinks className="mt-5 flex-col items-start gap-3" />

            <a
              href={`mailto:${site.email}`}
              className="
                mt-5 inline-flex max-w-full items-start
                gap-2 text-sm text-muted-foreground
                hover:text-primary
              "
            >
              <Mail
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />

              <span className="break-all">
                {site.email}
              </span>
            </a>
          </div>
        </div>

        {/* Copyright bar */}
        <div
          className="
            flex flex-wrap items-center justify-between
            gap-4 border-t border-border py-6
            text-sm text-muted-foreground
          "
        >
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>

          <a
            href="#top"
            className="
              group inline-flex items-center gap-2
              hover:text-primary
              motion-safe:transition-colors
            "
          >
            Back to top

            <ArrowUp
              className="
                size-4
                motion-safe:transition-transform
                motion-safe:group-hover:-translate-y-1
              "
              aria-hidden="true"
            />
          </a>
        </div>
      </Container>
    </footer>
  )
}