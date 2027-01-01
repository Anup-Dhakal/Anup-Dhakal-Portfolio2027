// Run from project root AFTER npm run build. No dependencies required.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = "out";
const origin = "https://anupdhakal1.com.np";
const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};

function read(path) {
  if (!existsSync(path)) {
    errors.push(`Missing file: ${path}`);
    return "";
  }
  return readFileSync(path, "utf8");
}

const decode = (s) => s?.replace(/&(?:amp|quot|lt|gt|#39|#x27|#x26);/gi, (c) => ({
  "&amp;": "&",
  "&quot;": '"',
  "&lt;": "<",
  "&gt;": ">",
  "&#39;": "'",
  "&#x27;": "'",
  "&#x26;": "&",
})[c.toLowerCase()] ?? c);

function attrs(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)]
      .map(([, key, value, single]) => [key.toLowerCase(), decode(value ?? single)])
  );
}

function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))]
    .map(([tag]) => attrs(tag));
}

const sitemap = read(join(root, "sitemap.xml"));
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, u]) => decode(u));
const robots = read(join(root, "robots.txt"));
check(robots.includes(`Sitemap: ${origin}/sitemap.xml`), "robots.txt must reference the canonical sitemap");
check(!/^\s*Disallow:\s*\/\s*$/mi.test(robots), "robots.txt blocks the entire site");

const dir = join(root, "projects");
const detailRoutes = existsSync(dir)
  ? readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(dir, entry.name, "index.html")))
    .map((entry) => `/projects/${entry.name}/`)
  : [];
const routes = ["/", "/projects/", ...detailRoutes];
check(detailRoutes.length > 0, "No exported project detail pages found");
check(listed.length === new Set(listed).size, "Sitemap contains duplicate URLs");
check(listed.length === routes.length, "Sitemap URL count differs from exported public routes");
check(existsSync(join(root, "favicon.ico")), "Missing favicon.ico");
check(existsSync(join(root, "images", "portfolio-og.png")), "Missing social sharing image");

const pageTitles = new Set();
const pageDescriptions = new Set();
for (const route of routes) {
  const expected = origin + route;
  const html = read(join(root, route.slice(1), "index.html"));
  const title = decode(html.match(/<title>([^<]+)<\/title>/i)?.[1]);
  const links = tags(html, "link");
  const meta = tags(html, "meta");
  const byName = (key) => meta.find((m) => m.name === key)?.content;
  const byProperty = (key) => meta.find((m) => m.property === key)?.content;
  const canonicals = links.filter((link) => link.rel === "canonical");
  const description = byName("description");

  check(listed.includes(expected), `${route}: absent from sitemap`);
  check(Boolean(title), `${route}: missing title`);
  check(Boolean(description), `${route}: missing description`);
  check(!pageTitles.has(title), `${route}: duplicate title`);
  check(!pageDescriptions.has(description), `${route}: duplicate description`);
  pageTitles.add(title);
  pageDescriptions.add(description);
  check(canonicals.length === 1 && canonicals[0]?.href === expected, `${route}: incorrect or duplicate canonical`);
  check(byProperty("og:url") === expected, `${route}: incorrect og:url`);
  check(byProperty("og:title") === title, `${route}: incorrect og:title`);
  check(byProperty("og:image") === `${origin}/images/portfolio-og.png`, `${route}: incorrect og:image`);
  check(byName("twitter:card") === "summary_large_image", `${route}: missing Twitter/X large card`);
  check(!/\bnoindex\b/i.test(byName("robots") ?? ""), `${route}: noindex present`);

  const jsonScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(([, attributes]) => attrs(attributes).type === "application/ld+json");
  check(jsonScripts.length > 0, `${route}: missing JSON-LD`);
  const types = new Set();
  for (const [, , body] of jsonScripts) {
    try {
      const parsed = JSON.parse(body);
      for (const item of parsed["@graph"] ?? [parsed]) types.add(item["@type"]);
    } catch {
      errors.push(`${route}: invalid JSON-LD`);
    }
  }
  check(types.has(route === "/" ? "ProfilePage" : route === "/projects/" ? "CollectionPage" : "WebPage"),
    `${route}: missing expected page schema`);
  if (route !== "/") check(types.has("BreadcrumbList"), `${route}: missing breadcrumb schema`);
  if (route === "/") check(types.has("Person"), `${route}: missing Person schema`);
  console.log(`Checked ${route}`);
}

if (errors.length) {
  console.error("\nSEO checks failed:\n" + errors.map((e) => `- ${e}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`\nSEO checks passed for ${routes.length} exported pages.`);
}
