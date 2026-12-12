import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon, ArrowUp02Icon, ChevronRightIcon } from '@hugeicons/core-free-icons'
import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { useRef } from 'react'

import { Button } from '@/components/ui/button'

import { Stage, column } from './chrome'
import { GROUPS, ORGS, PAGES, pathOf, type Page, CVES, advisoryAnchor } from './content'
import { Link, usePath } from './router'

/** Heading ids from their text. */
export const anchor = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

// ── Sidebar ──

const row = (active: boolean) =>
  `relative flex h-8 items-center gap-2 rounded-lg pr-2 pl-3 transition-colors duration-150 focus-visible:outline-offset-[-2px] ${
    active ? 'bg-muted font-medium text-foreground' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
  }`

/** The small "New" pill of the reference's sidebar, here for what is current. */
export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-[18px] items-center rounded-[5px] bg-kind-improved/13 px-1.5 text-micro leading-none font-medium text-kind-improved">{children}</span>
  )
}

const PILLS: Record<string, string> = { projects: 'Active', research: 'New' }

function OpenCard() {
  return (
    <Link
      to="/#contact"
      className="group flex min-h-9 items-center gap-2 rounded-xl border border-border bg-surface py-1.5 pr-2 pl-3 text-ui transition-colors duration-150 hover:bg-muted"
    >
      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-kind-new" />
      <span className="font-medium text-foreground">Open to work</span>
      <span className="ml-auto font-mono text-micro text-muted-foreground tabular-nums">2026</span>
      <HugeiconsIcon
        icon={ChevronRightIcon}
        className="size-3.5 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5"
      />
    </Link>
  )
}

export function DocsSidebar() {
  const path = usePath()
  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-[248px] shrink-0 flex-col py-8 pr-4 pl-4 lg:flex">
      <nav aria-label="Portfolio" className="flex min-h-0 flex-1 flex-col gap-7 overflow-y-auto overscroll-contain text-ui [scrollbar-width:thin]">
        {GROUPS.map((g) => (
          <div key={g.id} className="flex flex-col gap-0.5">
            <p className="pb-2 pl-3 text-caption font-medium text-muted-foreground">{g.title}</p>
            {PAGES.filter((p) => p.group === g.id).map((p) => (
              <Link key={p.slug} to={pathOf(p)} className={row(path === pathOf(p))}>
                <span className="truncate">{p.title}</span>
                {PILLS[p.slug] && (
                  <span className="ml-auto">
                    <Pill>{PILLS[p.slug]}</Pill>
                  </span>
                )}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className="flex flex-col gap-2 pt-4">
        <Link to="/" className="group flex min-h-9 items-center gap-2 rounded-xl py-1.5 pr-2 pl-3 text-ui text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground">
          <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden className="size-3.5" />
          Highlights
        </Link>
        <OpenCard />
      </div>
    </aside>
  )
}

/** Sidebar + page, the frame every portfolio page shares. */
export function DocsShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${column} flex min-h-[calc(100dvh-4rem)] gap-10 px-4 sm:px-6 lg:pl-0 xl:gap-14`}>
      <DocsSidebar />
      <main className="flex min-w-0 flex-1">{children}</main>
    </div>
  )
}

// ── Blocks ──

export const h2 = 'scroll-mt-24 pt-10 text-title font-semibold tracking-[-0.02em] text-foreground'

export function H2({ children, tabIndex }: { children: string; tabIndex?: number }) {
  return (
    <h2 id={anchor(children)} tabIndex={tabIndex} className={h2}>
      {children}
    </h2>
  )
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-body text-muted-foreground">{children}</p>
}

/** A live preview: the quiet stage, framed, with its file name in the bar like the reference's. */
export function Preview({ name, children, className = '', stage = '' }: { name: string; children: ReactNode; className?: string; stage?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-border bg-background ${className}`}>
      <div className="flex h-11 items-center gap-1 border-b border-border px-2">
        <span className="inline-flex h-7 items-center rounded-lg bg-muted px-2.5 text-ui font-medium text-foreground">Preview</span>
        <span className="ml-auto truncate pr-2 font-mono text-micro text-muted-foreground">{name}</span>
      </div>
      <Stage className={`min-h-[340px] p-6 sm:p-12 ${stage}`}>{children}</Stage>
    </div>
  )
}

// ── Table of contents ──

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function Toc({ items, after }: { items: string[]; after?: ReactNode }) {
  const [active, setActive] = useState<string | null>(null)
  const [mark, setMark] = useState<{ y: number; h: number } | null>(null)
  const list = useRef<HTMLUListElement>(null)
  const ids = items.map(anchor)
  const key = ids.join('|')
  useEffect(() => {
    const els = ids.map((i) => document.getElementById(i)).filter((e): e is HTMLElement => !!e)
    if (!els.length) return
    setActive(els[0].id)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-88px 0px -60% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  useIsoLayoutEffect(() => {
    const a = list.current?.querySelector<HTMLElement>(`[data-toc="${active}"]`)
    setMark(a ? { y: a.offsetTop, h: a.offsetHeight } : null)
  }, [active, key])
  return (
    <aside className="sticky top-16 -mx-1 hidden h-fit max-h-[calc(100dvh-4rem)] w-[208px] shrink-0 overflow-y-auto overscroll-contain px-1 py-10 md:py-14 xl:block">
      {items.length > 1 && (
        <>
          <p className="pb-3 text-caption font-medium text-faint">On this page</p>
          <ul ref={list} className="relative flex flex-col border-l border-border text-ui">
            {mark && (
              <span
                aria-hidden
                className="absolute -left-px w-px bg-foreground transition-[translate,height] duration-200 ease-(--ease-out) motion-reduce:transition-none"
                style={{ translate: `0 ${mark.y}px`, height: mark.h, top: 0 }}
              />
            )}
            {items.map((label, n) => (
              <li key={ids[n]}>
                <a
                  href={`#${ids[n]}`}
                  data-toc={ids[n]}
                  aria-current={active === ids[n] ? 'location' : undefined}
                  className={`block py-1 pl-3 transition-colors duration-150 ${active === ids[n] ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#content" className="mt-5 inline-flex items-center gap-1.5 text-caption text-faint transition-colors hover:text-foreground">
            <HugeiconsIcon icon={ArrowUp02Icon} aria-hidden className="size-3" />
            Back to top
          </a>
        </>
      )}
      {after}
    </aside>
  )
}

// ── Rail panels (where the reference shows its sponsors) ──

function BoxHead({ to, children }: { to: string; children: ReactNode }) {
  return (
    <h2 className="border-b border-border text-caption font-medium text-muted-foreground">
      <Link
        to={to}
        className="group flex h-8 items-center justify-between pr-2.5 pl-3 transition-colors duration-150 hover:bg-muted/60 hover:text-foreground focus-visible:outline-offset-[-2px]"
      >
        {children}
        <HugeiconsIcon
          icon={ArrowRight02Icon}
          aria-hidden
          className="size-3.5 text-faint group-hover:text-foreground motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5"
        />
      </Link>
    </h2>
  )
}

export function Rail() {
  return (
    <>
      <section className="mt-8 overflow-hidden rounded-xl border border-border">
        <BoxHead to="/research#halls-of-fame">Recognized by</BoxHead>
        <ul className="-mr-px -mb-px grid grid-cols-2">
          {ORGS.map((o) => (
            <li key={o.name} className="border-r border-b border-border">
              <Link to="/research#halls-of-fame" aria-label={`${o.name}: halls of fame`} className="flex h-14 items-center justify-center px-3 transition-colors duration-150 hover:bg-muted/60">
                <img src={o.src} alt={o.name} className="max-h-7 max-w-[72px] object-contain dark:invert-[0.9] dark:hue-rotate-180" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-3 overflow-hidden rounded-xl border border-border">
        <BoxHead to="/research">Published CVEs</BoxHead>
        <ul className="flex flex-col divide-y divide-border font-mono text-micro">
          {CVES.map((c) => (
            <li key={c}>
              <Link
                to={`/research#${advisoryAnchor(c)}`}
                className="group flex h-9 items-center gap-2 pr-2.5 pl-3 text-muted-foreground transition-colors duration-150 hover:bg-muted/60 hover:text-foreground focus-visible:outline-offset-[-2px]"
              >
                <span aria-hidden className="size-1.5 rounded-full bg-kind-removed" />
                {c}
                <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="ml-auto size-3 text-faint opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-foreground group-focus-visible:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

// ── Article ──

const meta = 'text-muted-foreground hover:text-foreground'

/** One portfolio page: eyebrow, title, description, actions, then its body, the table of contents
 *  and the rail beside it, and the previous and next pages under it. */
export function DocArticle({ page, toc, actions, children }: { page: Page; toc: string[]; actions?: ReactNode; children: ReactNode }) {
  const i = PAGES.indexOf(page)
  const prev = PAGES[i - 1]
  const next = PAGES[i + 1]
  const group = GROUPS.find((g) => g.id === page.group)!
  useEffect(() => {
    document.title = `${page.title} — Vinay Sharma`
    return () => {
      document.title = 'Vinay Sharma | Security Researcher & VAPT'
    }
  }, [page])
  return (
    <div className="flex min-w-0 flex-1 gap-12">
      <article className="mx-auto flex w-full max-w-[760px] min-w-0 flex-col gap-5 py-10 md:py-14">
        <header className="flex flex-col gap-3 pb-3">
          <div className="flex items-center justify-between gap-4">
            <p className="flex items-center gap-2 font-mono text-caption text-faint">{group.title}</p>
            <div className="flex items-center gap-1.5">
              {prev && (
                <Button asChild variant="outline" size="icon-sm" className={meta}>
                  <Link to={pathOf(prev)} aria-label={`Previous: ${prev.title}`}>
                    <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden />
                  </Link>
                </Button>
              )}
              {next && (
                <Button asChild variant="outline" size="icon-sm" className={meta}>
                  <Link to={pathOf(next)} aria-label={`Next: ${next.title}`}>
                    <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden />
                  </Link>
                </Button>
              )}
            </div>
          </div>
          <h1 className="flex flex-wrap items-center gap-3 font-display text-[40px] leading-[1.05] tracking-[-0.01em] text-foreground">{page.title}</h1>
          <p className="max-w-[60ch] text-lead text-muted-foreground">{page.description}</p>
          {actions && <div className="flex flex-wrap gap-2 pt-1">{actions}</div>}
        </header>
        {children}
        <nav aria-label="Pagination" className="mt-7 grid grid-cols-2 gap-3 text-ui">
          {prev ? (
            <Link to={pathOf(prev)} className="flex flex-col gap-1 rounded-xl border border-border p-4 transition-colors hover:bg-muted">
              <span className="flex items-center gap-1 text-muted-foreground">
                <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden className="size-3.5" />
                Previous
              </span>
              <span className="font-medium text-foreground">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={pathOf(next)} className="flex flex-col items-end gap-1 rounded-xl border border-border p-4 text-right transition-colors hover:bg-muted">
              <span className="flex items-center gap-1 text-muted-foreground">
                Next
                <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-3.5" />
              </span>
              <span className="font-medium text-foreground">{next.title}</span>
            </Link>
          )}
        </nav>
      </article>
      <Toc items={toc} after={<Rail />} />
    </div>
  )
}

/** The small outline buttons under a page's title ("Copy page", "Markdown" in the reference). */
export function Action({ href, icon, children, download }: { href: string; icon?: ReactNode; children: ReactNode; download?: boolean }) {
  const external = href.startsWith('http')
  return (
    <Button asChild variant="outline" size="xs" className={meta}>
      <a href={href} download={download} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
        {icon}
        {children}
      </a>
    </Button>
  )
}
