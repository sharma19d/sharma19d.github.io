// After `vite build`: one real HTML file per page, a sitemap and robots.txt.
//
// GitHub Pages serves /about from about.html with a 200, so every page gets its own file with its
// own title, description, canonical link, social tags, structured data and a plain copy of its
// text (src/seo.ts). 404.html stays a copy of the app, marked noindex, so old addresses still
// redirect on the client. Windows "Zone.Identifier" side files are dropped from the output.
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { ROUTES_META, SITE, headTags, staticBody } = await vite.ssrLoadModule('/src/seo.ts')
await vite.close()

const template = readFileSync('dist/index.html', 'utf8')
const SEO = /<!-- seo -->[\s\S]*?<!-- \/seo -->/
if (!SEO.test(template) || !template.includes('<div id="root"></div>')) throw new Error('index.html is missing the SEO markers or the empty #root')

const page = (head, body = '') => template.replace(SEO, head).replace('<div id="root"></div>', `<div id="root">${body}</div>`)

for (const meta of ROUTES_META) {
  const file = meta.path === '/' ? 'dist/index.html' : `dist${meta.path}.html`
  writeFileSync(file, page(headTags(meta), staticBody(meta.path)))
}
writeFileSync('dist/404.html', page(headTags({ path: '/404', title: 'Page not found | Vinay Sharma', description: 'This page does not exist.' }, { noindex: true })))

const today = new Date().toISOString().slice(0, 10)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES_META.map((m) => `  <url><loc>${SITE}${m.path}</loc><lastmod>${today}</lastmod><priority>${m.path === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`,
)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else if (name.endsWith(':Zone.Identifier')) rmSync(p)
  }
}
walk('dist')
console.log(`prerendered ${ROUTES_META.length} pages, 404.html, sitemap.xml, robots.txt`)
