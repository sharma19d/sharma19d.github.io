import { useLayoutEffect, type ComponentType } from 'react'

import { GlassToaster } from '@/components/liquid-glass/glass-toast'


import { Band, SiteFooter, column } from './site/chrome'
import { DocsShell } from './site/doc-page'
import { SiteHeader } from './site/header'
import { Home } from './site/home'
import { AboutPage, ExperiencePage, MediaPage, ProjectsPage, ResearchPage } from './site/pages'
import { REDIRECTS } from './site/content'
import { toaster } from './site/showcase'
import { Link, navigate, usePath } from './site/router'

const ROUTES: Record<string, ComponentType> = {
  '/about': AboutPage,
  '/research': ResearchPage,
  '/projects': ProjectsPage,
  '/experience': ExperiencePage,
  '/media': MediaPage,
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
  // Old addresses (the ten pages before they became five) land where their content now is.
  const moved = REDIRECTS[path]
  useLayoutEffect(() => {
    if (moved) {
      history.replaceState(null, '', '/')
      navigate(moved)
    }
  }, [moved])
  const home = path === '/'
  const Page = ROUTES[path]
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2">
        Skip to content
      </a>
      {home && <Band />}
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
