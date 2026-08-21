// Post-build generator for robots.txt, sitemap.xml, and llms.txt.
//
// Runs AFTER `vite-react-ssg build` (see package.json) so its output survives
// the build's dist cleanup. Reads post frontmatter straight from the MDX
// sources and the canonical site URL from src/siteConfig.ts so there is a
// single source of truth for both.

import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const postsDir = join(root, 'src', 'posts')

// --- Pull site constants from siteConfig.ts (kept in sync with the app) ---
const siteConfig = readFileSync(join(root, 'src', 'siteConfig.ts'), 'utf8')
// Accepts '...', "..." and `...`, so a constant can be a template literal.
const readConst = (name) => {
  const match = siteConfig.match(new RegExp(`${name}\\s*=\\s*(?:['"]([^'"]+)['"]|\`([^\`]+)\`)`))
  if (!match) throw new Error(`Could not read ${name} from siteConfig.ts`)
  return match[1] ?? match[2]
}

// DEFAULT_DESCRIPTION is a template literal carrying ${careerYearsWord()}. Resolve it
// from the same file rather than hardcoding a count here, so siteConfig.ts stays the
// single source of truth and rss.xml / llms.txt never drift from the rendered site.
const resolveCareerYearsWord = () => {
  const startMatch = siteConfig.match(/CAREER_START_YEAR\s*=\s*(\d+)/)
  const mapMatch = siteConfig.match(/NUMBER_WORDS[^{]*\{([\s\S]*?)\}/)
  if (!startMatch || !mapMatch) throw new Error('Could not read career constants from siteConfig.ts')
  const words = Object.fromEntries(
    [...mapMatch[1].matchAll(/(\d+)\s*:\s*'([^']+)'/g)].map(([, n, w]) => [Number(n), w])
  )
  const years = new Date().getFullYear() - Number(startMatch[1])
  return words[years] ?? String(years)
}

const SITE_URL = readConst('SITE_URL').replace(/\/$/, '')
const SITE_NAME = readConst('SITE_NAME')
const DEFAULT_DESCRIPTION = readConst('DEFAULT_DESCRIPTION').replaceAll(
  '${careerYearsWord()}',
  resolveCareerYearsWord()
)

// --- Parse post frontmatter (title/date/description) from MDX sources ---
const stripQuotes = (value) => value.trim().replace(/^['"]|['"]$/g, '')

const parseFrontmatter = (raw) => {
  const match = raw.match(/^---\n([\s\S]*?)\n---/)
  if (!match) return {}
  const fields = {}
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/)
    if (kv) fields[kv[1]] = stripQuotes(kv[2])
  }
  return fields
}

const posts = readdirSync(postsDir)
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => {
    const slug = file.replace(/\.mdx$/, '')
    const fm = parseFrontmatter(readFileSync(join(postsDir, file), 'utf8'))
    return {
      slug,
      title: fm.title || slug,
      date: fm.date || '',
      description: fm.description || '',
    }
  })
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

const latestDate = posts[0]?.date || new Date().toISOString().slice(0, 10)

// --- robots.txt: welcome all crawlers (incl. AI agents), point to sitemap ---
const robots = `# All crawlers, including AI agents, are welcome.
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`

// --- sitemap.xml ---
const xmlEscape = (str) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const urlEntry = (path, lastmod) =>
  `  <url>\n    <loc>${xmlEscape(SITE_URL + path)}</loc>` +
  (lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : '') +
  `\n  </url>`

const sitemapUrls = [
  urlEntry('/', latestDate),
  urlEntry('/posts', latestDate),
  ...posts.map((p) => urlEntry(`/posts/${p.slug}`, p.date || undefined)),
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.join('\n')}
</urlset>
`

// --- rss.xml: RSS 2.0 feed for readers and aggregators ---
// A real file in dist/ takes precedence over the SPA `/* -> /index.html`
// fallback, so this replaces the shell that was served at /rss.xml before.
const rfc822 = (date) => new Date(date).toUTCString()

const rssItems = posts
  .map((p) => {
    const link = `${SITE_URL}/posts/${p.slug}`
    return (
      `    <item>\n` +
      `      <title>${xmlEscape(p.title)}</title>\n` +
      `      <link>${xmlEscape(link)}</link>\n` +
      `      <guid isPermaLink="true">${xmlEscape(link)}</guid>\n` +
      (p.date ? `      <pubDate>${rfc822(p.date)}</pubDate>\n` : '') +
      (p.description ? `      <description><![CDATA[${p.description}]]></description>\n` : '') +
      `    </item>`
    )
  })
  .join('\n')

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <description>${xmlEscape(DEFAULT_DESCRIPTION)}</description>
    <language>en-ca</language>
    <lastBuildDate>${rfc822(latestDate)}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>
`

// --- llms.txt: agent-friendly index of the site's content ---
// Format follows the emerging convention at https://llmstxt.org
const llms = `# ${SITE_NAME}

> ${DEFAULT_DESCRIPTION}

## Blog Posts

${posts
  .map((p) => `- [${p.title}](${SITE_URL}/posts/${p.slug})${p.description ? `: ${p.description}` : ''}`)
  .join('\n')}

## Pages

- [Home](${SITE_URL}/): Portfolio, background, and projects.
- [Blog index](${SITE_URL}/posts): All blog posts.
`

writeFileSync(join(distDir, 'robots.txt'), robots)
writeFileSync(join(distDir, 'sitemap.xml'), sitemap)
writeFileSync(join(distDir, 'llms.txt'), llms)
writeFileSync(join(distDir, 'rss.xml'), rss)

console.log(
  `[seo] Wrote robots.txt, sitemap.xml (${sitemapUrls.length} urls), llms.txt (${posts.length} posts), rss.xml (${posts.length} items)`
)
