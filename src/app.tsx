import { useEffect, useLayoutEffect, type ComponentType } from 'react'

import { GlassToaster } from '@/components/liquid-glass/glass-toast'


import { SiteFooter, column } from './site/chrome'
import { DocsShell } from './site/doc-page'
import { SiteHeader } from './site/header'
import { Home } from './site/home'
import { AboutPage, ExperiencePage, MediaPage, ProjectsPage, ResearchPage } from './site/pages'
import { REDIRECTS } from './site/content'
import { toaster } from './site/showcase'
import { Link, navigate, reveal, usePath } from './site/router'
import { SITE, metaFor } from './seo'

const ROUTES: Record<string, ComponentType> = {
  '/about': AboutPage,
  '/research': ResearchPage,
  '/projects': ProjectsPage,
  '/experience': ExperiencePage,
  '/media': MediaPage,
}

/** Keeps the head in step with the page (the build writes the same tags into each page's HTML). */
function useHead(path: string) {
  useEffect(() => {
    const meta = metaFor(path)
    const set = (selector: string, attr: string, value: string) => document.head.querySelector(selector)?.setAttribute(attr, value)
    if (!meta) {
      document.title = 'Page not found | Vinay Sharma'
      return
    }
    const url = SITE + meta.path
    document.title = meta.title
    set('meta[name="description"]', 'content', meta.description)
    set('link[rel="canonical"]', 'href', url)
    set('meta[property="og:url"]', 'content', url)
    set('meta[property="og:title"]', 'content', meta.title)
    set('meta[property="og:description"]', 'content', meta.description)
    set('meta[name="twitter:title"]', 'content', meta.title)
    set('meta[name="twitter:description"]', 'content', meta.description)
  }, [path])
}

function NotFound() {
  return (
    <main className={`${column} flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center`}>
      <p className="font-mono text-caption text-faint">404</p>
      <h1 className="font-display text-[40px] leading-[1.05] text-foreground">Nothing here.</h1>
      <Link to="/" className="text-ui text-muted-foreground underline underline-offset-4 hover:text-foreground">
        Back to the start
      </Link>
    </main>
  )
}

export function App() {
  const path = usePath()
  // A link opened straight to a section (/research#cve-2026-149994): the page renders after the
  // browser has looked for the anchor, so look again once it is there.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (!id) return
    let tries = 0
    const t = setInterval(() => (reveal(id, 'auto') || ++tries > 20) && clearInterval(t), 100)
    return () => clearInterval(t)
  }, [])
  // Old addresses (the ten pages before they became five) land where their content now is.
  const moved = REDIRECTS[path]
  useLayoutEffect(() => {
    if (moved) {
      history.replaceState(null, '', '/')
      navigate(moved)
    }
  }, [moved])
  useHead(moved ? '' : path)
  const home = path === '/'
  const Page = ROUTES[path]
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2">
        Skip to content
      </a>
      <SiteHeader />
      <div id="content" className="flex-1">
        {moved ? null : home ? <Home /> : Page ? (
          <DocsShell>
            <Page />
          </DocsShell>
        ) : (
          <NotFound />
        )}
      </div>
      <SiteFooter />
      <GlassToaster toaster={toaster} title="Notifications" />
    </div>
  )
}
