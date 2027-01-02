// Lightweight links/assets smoke test for the static export. Run after next build.
import { existsSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"

const output = "out"
const origin = "https://anupdhakal1.com.np"
const issues = []
const check = (condition, message) => {
  if (!condition) issues.push(message)
}
const decode = (s) => s?.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/gi, "'")
const attrs = (tag) => Object.fromEntries(
  [...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)]
    .map(([, key, d, s]) => [key.toLowerCase(), decode(d ?? s)]),
)
const tags = (html, pattern) => [...html.matchAll(pattern)].map(([tag]) => attrs(tag))
function isFile(file) {
  return existsSync(file) && statSync(file).isFile()
}
function htmlFile(pathname) {
  const clean = decodeURIComponent(pathname).replace(/^\/+/, "")
  const path = join(output, clean)
  return [path, join(path, "index.html"), path + ".html"].find(isFile)
}
const cache = new Map()
function page(file) {
  if (!cache.has(file)) {
    const html = readFileSync(file, "utf8").replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
    const ids = tags(html, /<[a-z][^>]*>/gi).map((a) => a.id).filter(Boolean)
    const set = new Set(ids)
    check(set.size === ids.length, `${file}: duplicate element IDs`)
    cache.set(file, { html, ids: set })
  }
  return cache.get(file)
}

const sitemapPath = join(output, "sitemap.xml")
if (!isFile(sitemapPath)) {
  console.error("Missing out/sitemap.xml. Run npm run build first.")
  process.exit(1)
}
const sitemap = readFileSync(sitemapPath, "utf8")
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(decode(url)))
const routes = urls.map((u) => ({ url: u, file: htmlFile(u.pathname) }))
const notFoundFile = join(output, "404.html")
check(isFile(notFoundFile), "Missing out/404.html")
if (isFile(notFoundFile)) {
  routes.push({ url: new URL("/404.html", origin), file: notFoundFile })
  check(page(notFoundFile).html.includes("Page not found."), "404 page does not contain the custom heading")
}
check(routes.length >= 2, "No exported public pages detected")

for (const { url, file } of routes) {
  if (!file) {
    issues.push(`No exported file for ${url.pathname}`)
    continue
  }
  const { html } = page(file)
  for (const anchor of tags(html, /<a\b[^>]*>/gi)) {
    if (!anchor.href) continue
    const target = new URL(anchor.href, url)
    if (target.origin !== origin) continue // external, mailto, tel, etc.
    const targetFile = htmlFile(target.pathname)
    check(Boolean(targetFile), `${url.pathname}: broken local link ${anchor.href}`)
    if (targetFile && target.hash && targetFile.endsWith(".html")) {
      const id = decodeURIComponent(target.hash.slice(1))
      check(id === "top" || page(targetFile).ids.has(id), `${url.pathname}: missing anchor ${anchor.href}`)
      // #top has a browser-defined top-of-document fallback.
    }
  }
  for (const image of tags(html, /<img\b[^>]*>/gi)) {
    if (!image.src) continue
    check("alt" in image, `${url.pathname}: image lacks alt attribute (${image.src})`)
    const target = new URL(image.src, url)
    if (target.origin === origin) {
      const asset = join(output, decodeURIComponent(target.pathname).replace(/^\/+/, ""))
      check(isFile(asset), `${url.pathname}: missing local image ${image.src}`)
    }
  }
  console.log(`Checked UI links and images: ${url.pathname}`)
}
if (issues.length) {
  console.error("\nStatic UI checks failed:\n" + issues.map((e) => "- " + e).join("\n"))
  process.exitCode = 1
} else {
  console.log(`\nStatic UI checks passed for ${routes.length} HTML pages, including custom 404.`)
}
