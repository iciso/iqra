// Run: pnpm check:help
// Keeps the help pages true to the site. Exits 1 when:
// - a help page links to (or says it explains) a page that does not exist
// - a menu or footer page has no help page
// - a help page has no text, or quotes a button text that is not in the locale files, in any language
// - a screen links to a help page that does not exist
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join, relative } from "node:path"
import { HELP_SLUGS, HELP_TOPICS, MORE_HELP, QUESTIONS_SLUG, helpPath } from "../lib/help-topics"
import { FOOTER_LINKS, NAV_ITEMS } from "../lib/nav-items"

const ROOT = join(__dirname, "..")
const LOCALES = ["en", "bn", "ta"]

// Menu and footer pages that need no help page of their own, and why.
const NO_HELP_NEEDED: Record<string, string> = {
  "/help": "is the help",
  "/how": "explains itself; linked from the help start page",
  "/about": "explains itself; linked from the help start page",
  "/translations": "has its own steps on the page; linked from the help start page",
}

type Json = { [key: string]: Json | string }

const problems: string[] = []

const filesUnder = (dir: string, wanted: RegExp): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return filesUnder(path, wanted)
    return wanted.test(entry.name) ? [path] : []
  })

// Every real page, as its route: app/subjects/[slug]/page.tsx -> /subjects/[slug]
const routes = filesUnder(join(ROOT, "app"), /^page\.tsx$/).map(
  (file) => `/${relative(join(ROOT, "app"), file).split("/").slice(0, -1).filter((part) => !part.startsWith("(")).join("/")}`,
)

const routeExists = (href: string) => {
  const path = href.split(/[?#]/)[0]
  if (path.startsWith("/help/")) return HELP_SLUGS.includes(path.slice("/help/".length))
  return routes.includes(path)
}

// 1. Links and screens named in the registry.
for (const topic of HELP_TOPICS) {
  for (const link of topic.links) {
    if (!routeExists(link.href)) problems.push(`help "${topic.slug}" links to ${link.href}, which does not exist`)
  }
  for (const screen of topic.screens) {
    if (!routes.includes(screen)) problems.push(`help "${topic.slug}" explains ${screen}, which does not exist`)
  }
  for (const slug of topic.related) {
    if (!routeExists(helpPath(slug))) problems.push(`help "${topic.slug}" links to ${helpPath(slug)}, which does not exist`)
  }
}
for (const item of MORE_HELP) {
  if (!routeExists(item.href)) problems.push(`the help start page links to ${item.href}, which does not exist`)
}

// 2. Links written by hand in the help components, and <HelpLink slug="..."> on the screens.
for (const file of [...filesUnder(join(ROOT, "components"), /\.tsx$/), ...filesUnder(join(ROOT, "app"), /\.tsx$/)]) {
  const source = readFileSync(file, "utf8")
  const name = relative(ROOT, file)
  if (name.startsWith("components/help/")) {
    for (const [, href] of source.matchAll(/href="(\/[^"]*)"/g)) {
      if (!routeExists(href)) problems.push(`${name} links to ${href}, which does not exist`)
    }
  }
  for (const [, slug] of source.matchAll(/<HelpLink[^>]*?\sslug="([^"]*)"/g)) {
    if (!HELP_SLUGS.includes(slug)) problems.push(`${name} links to help "${slug}", which does not exist`)
  }
}

// 3. Every menu and footer page is explained by a help page.
const menuPages = [...new Set([...NAV_ITEMS, ...FOOTER_LINKS].map((item) => item.href).filter((href) => href.startsWith("/")))]
const explained = new Set(HELP_TOPICS.flatMap((topic) => topic.screens))
for (const page of menuPages) {
  if (!explained.has(page) && !(page in NO_HELP_NEEDED)) problems.push(`menu page ${page} has no help page`)
}

// 4. Texts, in every language.
const load = (locale: string, namespace: string): Json => {
  const path = join(ROOT, "locales", locale, namespace === "common" ? "common.json" : join("pages", `${namespace}.json`))
  return existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as Json) : {}
}
const read = (node: Json | string | undefined, path: string) =>
  path.split(".").reduce<Json | string | undefined>((at, key) => (typeof at === "object" ? at[key] : undefined), node)
const isText = (locale: string, fullKey: string) => {
  const [namespace, key] = fullKey.split(":")
  const value = read(load(locale, namespace), key)
  return typeof value === "string" && value.trim() !== ""
}
const strings = (node: Json | string): string[] =>
  typeof node === "string" ? [node] : Object.values(node).flatMap(strings)

for (const locale of LOCALES) {
  const help = load(locale, "help")
  for (const slug of HELP_SLUGS) {
    for (const part of ["title", "summary"]) {
      if (!isText(locale, `help:topics.${slug}.${part}`)) problems.push(`${locale}: help "${slug}" has no ${part}`)
    }
    if (slug === QUESTIONS_SLUG) continue
    for (const part of ["steps", "notes"]) {
      const lines = read(help, `topics.${slug}.${part}`)
      if (typeof lines !== "object" || Object.keys(lines).length === 0) problems.push(`${locale}: help "${slug}" has no ${part}`)
    }
  }
  const labels = [...HELP_TOPICS.flatMap((topic) => topic.links), ...MORE_HELP].map((link) => link.labelKey)
  const quoted = strings(help).flatMap((text) => [...text.matchAll(/\$t\(([^)]*)\)/g)].map((match) => match[1]))
  for (const key of new Set([...labels, ...quoted])) {
    if (!isText(locale, key)) problems.push(`${locale}: help uses the text ${key}, which does not exist`)
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.log(problem)
  console.log(`check-help: ${problems.length} problem(s)`)
  process.exit(1)
}
console.log(
  `check-help: OK (${HELP_SLUGS.length} help pages, ${menuPages.length} menu and footer pages, ${routes.length} routes, ${LOCALES.length} languages)`,
)
