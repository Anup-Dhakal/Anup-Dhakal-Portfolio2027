"use client"

import type { IconType } from "react-icons"

import {
  FaNodeJs,
  FaReact,
  FaPython,
  FaLinux,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaJs,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa6"

import {
  SiExpress,
  SiDjango,
  SiMysql,
  SiPostgresql,
  SiPytorch,
  SiNginx,
  SiCloudflare,
  SiTailwindcss,
  SiPostman,
} from "react-icons/si"

const technologyIcons: Record<string, IconType> = {
  "Node.js": FaNodeJs,
  "Express.js": SiExpress,
  Express: SiExpress,
  "Django REST Framework": SiDjango,

  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,

  Python: FaPython,
  PyTorch: SiPytorch,

  Linux: FaLinux,
  Nginx: SiNginx,
  "Cloudflare Workers": SiCloudflare,
  Docker: FaDocker,

  React: FaReact,
  JavaScript: FaJs,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  "Tailwind CSS": SiTailwindcss,

  Git: FaGitAlt,
  GitHub: FaGithub,
  Postman: SiPostman,
}

export function TechnologyIcon({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  const Icon = technologyIcons[name]

  if (!Icon) return null

  return (
    <Icon
      className={className ?? "size-4 shrink-0"}
      aria-hidden="true"
    />
  )
}