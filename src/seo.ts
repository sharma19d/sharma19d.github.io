// What search engines and link previews see. Used twice: at build time (scripts/prerender.mjs
// writes one real HTML file per page with this head and a plain-text copy of the page), and in
// the browser (app.tsx keeps the head in step as visitors move between pages). Pure data and
// strings: no React, no DOM.

import {
  ABOUT,
  ADVISORIES,
  ARSENAL,
  ARTICLES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  HALL_OF_FAME,
  HERO,
  LANDING,
  PAGES,
  PERSON,
  PROJECTS,
  STATS,
  VIDEOS,
} from './site/content'

export const SITE = 'https://sharmavinay.me'
export const OG_IMAGE = { src: `${SITE}/og.png`, width: 1200, height: 630, alt: 'Vinay Sharma, application security researcher' }

export type Meta = { path: string; title: string; description: string }

const HOME: Meta = {
  path: '/',
  title: 'Vinay Sharma | Application Security Researcher',
  description:
    'Vinay Sharma is an application security researcher focused on web and API authorization, with four CVEs (CVE-2025-61148, CVE-2026-35678, CVE-2026-141297, CVE-2026-149994) and acknowledgments from NASA, WHO, Mercedes-Benz and LG.',
}

const PAGE_META: Record<string, { title: string; description: string }> = {
  about: {
    title: 'About Vinay Sharma | Application Security Researcher',
    description:
      'Application security researcher focused on web and API authorization, final-year Computer Science student at Pimpri Chinchwad University and full-stack developer at Fiinny.',
  },
  research: {
    title: 'Security Research & CVEs | Vinay Sharma',
    description:
      'Four CVEs (CVE-2025-61148, CVE-2026-35678, CVE-2026-141297, CVE-2026-149994) and vendor credits from Postiz and Stalwart, plus acknowledgments from NASA, WHO, Mercedes-Benz, LG, NFL and Eduplus.',
  },
  projects: {
    title: 'Projects | Vinay Sharma',
    description:
      'SENTINEL, a local IoT security appliance (0.983 ROC-AUC on held-out devices), Destroyer secure data wiping, a DDoS detection model and a 100kV Marx generator.',
  },
  experience: {
    title: 'Experience & Certifications | Vinay Sharma',
    description:
      'Full Stack Developer Intern at Fiinny, independent security researcher and penetration testing intern, with certifications from APIsec, The SecOps Group, Hackviser, Cybrary and Google.',
  },
  media: {
    title: 'Media, Articles & Videos | Vinay Sharma',
    description: 'Write-ups on Medium, YouTube videos on Android pentesting, and photos from hackathons and prize distributions.',
  },
}

export const ROUTES_META: Meta[] = [HOME, ...PAGES.map((p) => ({ path: `/${p.slug}`, ...PAGE_META[p.slug] }))]

export const metaFor = (path: string): Meta | undefined => ROUTES_META.find((m) => m.path === path)

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const strong = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')

// ── Structured data ──

const person = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: PERSON.name,
  alternateName: 'Charon19d',
  url: `${SITE}/`,
  image: `${SITE}${PERSON.photo}`,
  jobTitle: 'Application Security Researcher',
  description:
    'Application security researcher focused on web and API authorization and business logic, with four assigned CVEs (CVE-2025-61148, CVE-2026-35678, CVE-2026-141297, CVE-2026-149994) and acknowledgments from NASA, WHO, NFL, Mercedes-Benz, LG and Eduplus.',
  email: `mailto:${PERSON.email}`,
  worksFor: { '@type': 'Organization', name: 'Fiinny' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: EDUCATION.school },
  sameAs: [PERSON.linkedin, PERSON.github, PERSON.x, PERSON.medium],
  knowsAbout: [
    'Application Security',
    'Web Security',
    'Authorization and Business Logic Flaws',
    'Penetration Testing',
    'API Security',
    'Secure Code Review',
    'Threat Modeling',
    'Vulnerability Research',
    'Full-stack Development',
    'IoT Security',
  ],
}

function jsonLd(meta: Meta) {
  const graph: object[] = [
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Vinay Sharma', inLanguage: 'en' },
    person,
  ]
  if (meta.path === '/') {
    graph.push({ '@type': 'ProfilePage', '@id': `${SITE}/#profile`, url: `${SITE}/`, name: meta.title, mainEntity: { '@id': `${SITE}/#person` }, isPartOf: { '@id': `${SITE}/#website` } })
  } else {
    graph.push(
      { '@type': 'WebPage', '@id': `${SITE}${meta.path}#page`, url: `${SITE}${meta.path}`, name: meta.title, description: meta.description, about: { '@id': `${SITE}/#person` }, isPartOf: { '@id': `${SITE}/#website` } },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: PAGES.find((p) => `/${p.slug}` === meta.path)?.title, item: `${SITE}${meta.path}` },
        ],
      },
    )
  }
  // `<` cannot close the script early once escaped.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

/** Everything between the SEO markers in index.html. */
export function headTags(meta: Meta, { noindex = false } = {}) {
  const url = `${SITE}${meta.path === '/' ? '/' : meta.path}`
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="author" content="Vinay Sharma" />`,
    `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    noindex ? '' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.path === '/' ? 'profile' : 'website'}" />`,
    `<meta property="og:site_name" content="Vinay Sharma" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE.src}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    meta.path === '/' ? `<meta property="profile:first_name" content="Vinay" />\n<meta property="profile:last_name" content="Sharma" />` : '',
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@${PERSON.xUser}" />`,
    `<meta name="twitter:creator" content="@${PERSON.xUser}" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE.src}" />`,
    `<meta name="twitter:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    noindex ? '' : `<script type="application/ld+json">${jsonLd(meta)}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

// ── A plain copy of each page, for crawlers that do not run scripts ──
// It sits inside #root and React replaces it on start, so visitors never see it.

const a = (href: string, text: string) => `<a href="${esc(href)}"${href.startsWith('http') ? ' rel="noopener"' : ''}>${esc(text)}</a>`
const ul = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`

const NAV = `<nav aria-label="Pages">${ul([a('/', 'Home'), ...PAGES.map((p) => a(`/${p.slug}`, p.title))])}</nav>`
const CONTACT = `<p>${a(`mailto:${PERSON.email}`, PERSON.email)} · ${a(PERSON.linkedin, 'LinkedIn')} · ${a(PERSON.github, 'GitHub')} · ${a(PERSON.x, 'X')} · ${a(PERSON.medium, 'Medium')} · ${a(PERSON.cv, 'Resume (PDF)')}</p>`

const advisories = () =>
  ADVISORIES.map((x) => `<h3>${esc(x.id)}: ${esc(x.title)}</h3><p>${esc(x.body)}</p>${x.link ? `<p>${a(x.link.href, x.link.label)}</p>` : ''}`).join('')
const projects = () =>
  PROJECTS.map(
    (p) =>
      `<h3>${esc(p.name)}: ${esc(p.sub)}</h3><p>${esc(p.date)}</p><p>${esc(p.body)}</p><p>${esc(p.tech.join(', '))}</p>${p.links ? ul(p.links.map((l) => a(l.href, l.label))) : ''}`,
  ).join('')
const roles = () =>
  EXPERIENCE.map(
    (e) =>
      `<h3>${esc(e.role)}, ${esc(e.company)}</h3><p>${esc(e.date)}</p>` +
      ('points' in e
        ? ul(e.points.map(esc))
        : `<p>${esc(e.summary)}</p>${ul(e.work.map((w) => `<strong>${esc(w.title)}</strong>: ${esc(w.detail)}`))}<p>Stack: ${esc(e.stack.join(', '))}</p>`),
  ).join('')

const BODIES: Record<string, () => string> = {
  '/': () =>
    `<h1>Vinay Sharma</h1><p>${esc(HERO.subtitle)}</p>${ul(LANDING.proof.map(esc))}` +
    `<h2>Research</h2>${advisories()}` +
    `<h2>Recognition</h2>${ul(HALL_OF_FAME.map((h) => (h.href ? a(h.href, h.name) : esc(h.name))))}` +
    `<h2>Experience</h2>${roles()}` +
    `<h2>Projects</h2>${projects()}` +
    `<h2>Contact</h2><p>${esc(LANDING.contact.description)}</p>${CONTACT}`,
  '/about': () =>
    `<h1>About</h1>${ABOUT.map((p) => `<p>${strong(p)}</p>`).join('')}` +
    `<h2>Education</h2><p>${esc(EDUCATION.school)}, ${esc(EDUCATION.where)}. ${esc(EDUCATION.degree)}, ${esc(EDUCATION.grade)}, ${esc(EDUCATION.date)}.</p>` +
    `<h2>Skills</h2>${ARSENAL.map((g) => `<h3>${esc(g.title)}</h3><p>${esc(g.items.join(', '))}</p>`).join('')}` +
    `<h2>In numbers</h2>${ul(STATS.map((s) => `<strong>${esc(s.stat)}</strong> ${esc(s.title)}: ${esc(s.body)}`))}` +
    `<h2>Letters of appreciation</h2><p>NASA, LG Electronics and Leiden University.</p>`,
  '/research': () =>
    `<h1>Security research</h1>${advisories()}<h2>Halls of fame and recognition</h2>${ul(HALL_OF_FAME.map((h) => (h.href ? a(h.href, h.name) : esc(h.name))))}`,
  '/projects': () => `<h1>Projects</h1>${projects()}`,
  '/experience': () =>
    `<h1>Experience</h1>${roles()}<h2>Certifications</h2>${ul(CERTIFICATIONS.map((c) => `${a(c.href, c.name)}, ${esc(c.issuer)}`))}`,
  '/media': () =>
    `<h1>Media</h1><h2>Articles</h2>${ul(ARTICLES.map((x) => `${a(x.href, x.title)}: ${esc(x.body)}`))}<h2>Videos</h2>${ul(VIDEOS.map((x) => `${a(x.href, x.title)}: ${esc(x.body)}`))}`,
}

export function staticBody(path: string) {
  const body = BODIES[path]
  if (!body) return ''
  return `<div class="prerender"><header><p>${a('/', 'Vinay Sharma')} · ${esc(PERSON.title)}</p>${NAV}</header><main>${body()}</main><footer>${CONTACT}</footer></div>`
}
