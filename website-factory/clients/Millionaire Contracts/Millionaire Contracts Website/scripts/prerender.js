// Post-build prerender.
//
// This site is a client-side React SPA. react-helmet-async sets per-page
// meta tags at runtime, which Google reads but most social scrapers
// (LinkedIn, Facebook, iMessage, WhatsApp, Slack) do not, because they do
// not run JavaScript. They only read the static HTML the server returns.
//
// This script runs after `vite build`. For every route it writes a
// dist/<route>/index.html whose <title> and Open Graph / Twitter tags are
// baked in for that specific page. Vercel serves static files before
// applying the catch-all rewrite in vercel.json, so these prerendered
// files win for crawlers, and the SPA fallback still handles everything
// else. The base dist/index.html stays as the homepage card.

import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'

const __dirname = path.dirname(url.fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DIST = path.join(ROOT, 'dist')
const PAGES = path.join(ROOT, 'src', 'pages')
const SITE = 'https://www.millionairecontracts.com'

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')

// ── escape helpers ──
const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const fullTitle = (title) =>
  title.includes('Millionaire Contracts') ? title : `${title} | Millionaire Contracts`

// ── collect static routes from page source ──
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name)
    if (d.isDirectory()) return walk(p)
    return d.name.endsWith('.jsx') ? [p] : []
  })
}

// Plan.jsx is a private page per prospect, opened from its link only.
const SKIP = new Set(['CaseStudy.jsx', 'NotFound.jsx', 'Plan.jsx'])
// Pages for ad traffic only: prerendered, but kept out of search and the
// sitemap, so they never compete with the pages meant to rank.
const NOINDEX = new Set(['/get-a-plan', '/meet', '/university-of-moh/apply'])
const routes = []

for (const file of walk(PAGES)) {
  if (SKIP.has(path.basename(file))) continue
  const src = fs.readFileSync(file, 'utf8')
  const block = src.match(/<SEOMeta\b([\s\S]*?)\/>/)
  if (!block) continue
  const attrs = block[1]
  const grab = (name) => {
    const m = attrs.match(new RegExp(`${name}="([^"]*)"`))
    return m ? m[1] : null
  }
  const routePath = grab('path')
  const title = grab('title')
  const description = grab('description')
  if (!routePath || !title || !description) continue // dynamic / non-literal props
  routes.push({ path: routePath, title, description, type: grab('type') || 'website' })
}

// ── load the server render function (built by `vite build --ssr`) ──
const serverBundle = await import(url.pathToFileURL(path.join(ROOT, 'dist-server', 'entry-server.js')).href)
const { render, preloadAll } = serverBundle
// Pages are split into their own files; load them all before rendering any.
await preloadAll()

// ── add data-driven content articles (content-as-data layer) ──
for (const a of serverBundle.contentArticles || []) {
  routes.push({
    path: `/${a.slug}`,
    title: a.title,
    description: a.description,
    type: 'article',
  })
}

// ── add newsletter issue pages ──
for (const issue of serverBundle.contentIssues || []) {
  routes.push({
    path: `/newsletter/${issue.slug}`,
    title: `${issue.subject} | Pipeline & Power`,
    description: issue.preview,
    type: 'article',
  })
}

// ── add case-study routes from the data module ──
const { caseStudies } = await import(url.pathToFileURL(path.join(ROOT, 'src', 'data', 'caseStudies.js')).href)
for (const [slug, data] of Object.entries(caseStudies)) {
  const metrics = data.metrics.map((m) => `${m.value} ${m.label}`).join(', ')
  routes.push({
    path: `/${slug}`,
    title: `${data.name} Case Study`,
    description: `${data.tagline} See how Millionaire Contracts delivered results for ${data.name}: ${metrics}.`,
    type: 'website',
  })
}

// ── write a prerendered file per route ──
// Bakes in per-page meta tags AND the server-rendered page content, so the
// page has real HTML before any JavaScript runs (fast paint, crawlable).
function renderPage({ path: routePath, title, description, type }) {
  const ft = fullTitle(title)
  const canonical = `${SITE}${routePath}`
  let html = template

  // Every replacement here is a function, never a string. In a replacement
  // string "$1" is a pattern, so a description mentioning "$110k" came out
  // with the tag's own markup spliced into the middle of it.
  const meta = (attr, value) => {
    html = html.replace(new RegExp(`(<meta ${attr} content=")[^"]*("\\s*\\/>)`), (_, a, b) => a + value + b)
  }
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escText(ft)}</title>`)
  meta('name="description"', escAttr(description))
  meta('property="og:type"', type)
  meta('property="og:title"', escAttr(ft))
  meta('property="og:description"', escAttr(description))
  meta('property="og:url"', canonical)
  meta('name="twitter:title"', escAttr(ft))
  meta('name="twitter:description"', escAttr(description))

  // canonical link is not in the static template; inject one
  html = html.replace(/(<meta name="description"[^>]*\/>)/, (tag) => `${tag}\n    <link rel="canonical" href="${canonical}" />`)
  if (NOINDEX.has(routePath)) {
    html = html.replace(/(<meta name="description"[^>]*\/>)/, (tag) => `${tag}\n    <meta name="robots" content="noindex" />`)
  }

  // Render the page content and inject it into the root element.
  let body = ''
  let ldJson = ''
  try {
    const rendered = render(routePath)
    body = rendered.html
    ldJson = rendered.ldJson || ''
  } catch (err) {
    console.error(`prerender: content render failed for ${routePath}:`, err.message)
  }
  if (body) {
    html = html.replace(/<div id="root"><\/div>/, () => `<div id="root">${body}</div>`)
  }

  // The page's JSON-LD, which is the one part of SEOMeta's output this script
  // does not write itself and therefore used to lose entirely. It cannot be
  // baked in from the statically parsed props above, because pages pass schema
  // as a variable rather than a literal, which is precisely why it fell
  // through the gap for 36 pages without anybody noticing.
  //
  // Appended rather than replacing anything: the template's Organization block
  // is sitewide and stays, and these are the page's own Article, FAQPage and
  // BreadcrumbList on top of it.
  if (ldJson) {
    html = html.replace('</head>', () => `  ${ldJson}\n  </head>`)
  }

  return html
}

let count = 0
let content = 0
for (const route of routes) {
  const slug = route.path.replace(/^\//, '')
  const out = renderPage(route)
  if (out.includes('<div id="root"><div')) content++
  if (!slug) {
    // homepage lives at the site root
    fs.writeFileSync(path.join(DIST, 'index.html'), out)
  } else {
    const outDir = path.join(DIST, slug)
    fs.mkdirSync(outDir, { recursive: true })
    fs.writeFileSync(path.join(outDir, 'index.html'), out)
  }
  count++
}

console.log(`prerender: wrote ${count} routes (${content} with baked-in content)`)

// ── generate sitemap.xml from the same route list we prerender ──
// Keeps the sitemap complete and in sync automatically, so it can never drift
// from what is actually on the site.
function sitemapMeta(p) {
  if (p === '/') return { priority: '1.0', changefreq: 'weekly' }
  if (p === '/services') return { priority: '0.9', changefreq: 'weekly' }
  if (p.startsWith('/outsourced-sales-for-')) return { priority: '0.9', changefreq: 'monthly' }
  if (p === '/pipeline-and-power') return { priority: '0.8', changefreq: 'weekly' }
  if (p === '/newsletter-confirm' || p === '/newsletter-unsubscribe') return { priority: '0.1', changefreq: 'never' }
  if (['/how-it-works', '/portfolio', '/about-us', '/contact-us', '/resources', '/calender', '/command'].includes(p)) {
    return { priority: '0.8', changefreq: 'monthly' }
  }
  return { priority: '0.7', changefreq: 'monthly' }
}

const today = new Date().toISOString().slice(0, 10)
const sitemapPaths = [...new Set(routes.map((r) => r.path))]
  .filter((p) => p && !NOINDEX.has(p))
  .sort()

const sitemapBody = sitemapPaths
  .map((p) => {
    const { priority, changefreq } = sitemapMeta(p)
    return `  <url>\n    <loc>${SITE}${p}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n    <lastmod>${today}</lastmod>\n  </url>`
  })
  .join('\n\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n\n${sitemapBody}\n\n</urlset>\n`
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap)
console.log(`prerender: wrote sitemap.xml with ${sitemapPaths.length} urls`)
