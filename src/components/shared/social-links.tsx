"use client"

import { FaGithub, FaLinkedinIn } from "react-icons/fa6"
import { site } from "@/config/site"
import { cn } from "@/lib/utils"

const socialLinks = [
  {
    label: "GitHub",
    href: site.github,
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: site.linkedin,
    icon: FaLinkedinIn,
  },
]

export function SocialLinks({
  className,
}: {
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group inline-flex min-h-11 items-center gap-2",
            "border border-border bg-background px-4",
            "text-sm font-medium text-muted-foreground",
            "motion-safe:transition-colors",
            "hover:border-primary hover:text-primary",
            "focus-visible:outline-2",
            "focus-visible:outline-offset-4",
            "focus-visible:outline-ring"
          )}
        >
          <Icon
            className="size-4 shrink-0"
            aria-hidden="true"
          />

          {label}
        </a>
      ))}
    </div>
  )
}