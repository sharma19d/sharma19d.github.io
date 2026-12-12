import { HugeiconsIcon } from '@hugeicons/react'
import { MenuIcon, MoonStarIcon, Sun01Icon, XIcon } from '@hugeicons/core-free-icons'
import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

import { GitHubMark, LinkedInMark, XMark, Rivets, Wordmark, column } from './chrome'
import { GROUPS, PAGES, PERSON, pathOf } from './content'
import { Link, usePath } from './router'
import { turnTheme, useTheme, warmTheme } from './theme'

// The header: name, a dock in the middle with one highlight that slides between items, and the
// Portfolio panel under it. Plain CSS (blur, no WebGL): the glass belongs to the content.

function ThemeToggle() {
  const [theme] = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon"
      onPointerEnter={warmTheme}
      onFocus={warmTheme}
      onClick={(event) => turnTheme(theme === 'dark' ? 'light' : 'dark', event.currentTarget)}
      aria-label="Switch theme"
    >
      <HugeiconsIcon icon={Sun01Icon} className="dark:hidden" />
      <HugeiconsIcon icon={MoonStarIcon} className="hidden dark:block" />
    </Button>
  )
}

function Socials() {
  return (
    <>
      <Button asChild variant="ghost" size="icon" className="max-sm:hidden">
        <a href={PERSON.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedInMark className="size-[15px]" />
        </a>
      </Button>
      <Button asChild variant="ghost" size="icon" className="max-sm:hidden">
        <a href={PERSON.x} target="_blank" rel="noreferrer" aria-label={`X, @${PERSON.xUser}`}>
          <XMark className="size-[14px]" />
        </a>
      </Button>
      <Button asChild variant="ghost" size="icon" className="w-auto gap-1.5 px-2.5">
        <a href={PERSON.github} target="_blank" rel="noreferrer" aria-label={`GitHub, ${PERSON.githubUser}`}>
          <GitHubMark />
          <span className="text-ui font-medium text-muted-foreground max-sm:hidden">{PERSON.githubUser}</span>
        </a>
      </Button>
    </>
  )
}

// ── Panel ──

const item = 'group flex rounded-lg transition-colors duration-100 hover:bg-muted hover:duration-0'

function PortfolioPanel() {
  const pages = PAGES
  return (
    <div className="flex w-[min(520px,calc(100vw-2rem))] flex-col gap-1 p-2">
      <ul className="flex flex-col gap-0.5">
        {pages.map((p) => (
          <li key={p.slug}>
            <NavigationMenuLink asChild>
              <Link to={pathOf(p)} className={`${item} flex-col gap-1 px-3 py-2.5`}>
                <span className="text-ui leading-none font-medium text-foreground">{p.title}</span>
                <span className="text-ui leading-snug text-muted-foreground">{p.description}</span>
              </Link>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>
      <div className="border-t border-border pt-1">
        <NavigationMenuLink asChild>
          <a href={PERSON.cv} download className={`${item} items-center justify-between gap-3 px-3 py-2.5`}>
            <span className="font-mono text-caption text-foreground">Vinay_Sharma_Resume.pdf</span>
            <span className="text-ui text-muted-foreground">Download CV</span>
          </a>
        </NavigationMenuLink>
      </div>
    </div>
  )
}

// ── Dock ──

type Hl = { x: number; w: number; instant: boolean }

const DOCK = [
  { to: '/research', label: 'Research' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/#contact', label: 'Contact', wide: true },
]

function Dock({ path }: { path: string }) {
  const [value, setValue] = useState('')
  const [hl, setHl] = useState<Hl | null>(null)
  const [pointerIn, setPointerIn] = useState(false)
  const [focusIn, setFocusIn] = useState(false)
  const trigger = useRef<HTMLButtonElement | null>(null)

  const shown = !!hl && (pointerIn || focusIn || value !== '')
  const shownRef = useRef(shown)
  shownRef.current = shown

  const moveTo = useCallback((el: HTMLElement | null | undefined) => {
    if (el) setHl({ x: el.offsetLeft, w: el.offsetWidth, instant: !shownRef.current })
  }, [])

  const follow = {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'mouse') moveTo(e.currentTarget)
    },
    onFocus: (e: FocusEvent<HTMLElement>) => moveTo(e.currentTarget),
  }
  const inPortfolio = PAGES.some((p) => path === pathOf(p) && !DOCK.some((d) => d.to === path))

  return (
    <NavigationMenu
      aria-label="Primary"
      value={value}
      onValueChange={(v) => {
        setValue(v)
        if (v) moveTo(trigger.current)
      }}
      delayDuration={80}
      onFocus={() => setFocusIn(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusIn(false)
      }}
    >
      <NavigationMenuList
        onPointerEnter={() => setPointerIn(true)}
        onPointerLeave={() => setPointerIn(false)}
        className="rounded-full border border-border bg-surface/70 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
      >
        <li
          aria-hidden
          role="presentation"
          className={cn(
            'pointer-events-none absolute inset-y-1 left-0 rounded-full bg-muted shadow-[inset_0_0_0_1px_var(--border)] motion-reduce:transition-opacity',
            hl?.instant ? 'transition-opacity duration-150' : 'transition-[translate,width,opacity] duration-[220ms,220ms,150ms] ease-(--ease-drawer)',
          )}
          style={{ translate: `${hl?.x ?? 0}px 0`, width: hl?.w ?? 0, opacity: shown ? 1 : 0 }}
        />
        <NavigationMenuItem value="portfolio">
          <NavigationMenuTrigger ref={trigger} {...follow} aria-current={inPortfolio ? 'true' : undefined} className={cn(inPortfolio && 'font-medium text-foreground')}>
            Portfolio
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <PortfolioPanel />
          </NavigationMenuContent>
        </NavigationMenuItem>
        {DOCK.map((d) => (
          <NavigationMenuItem key={d.to} className={d.wide ? 'max-lg:hidden' : undefined}>
            <NavigationMenuLink asChild>
              <Link to={d.to} {...follow} className={cn(navigationMenuTriggerStyle(), path === d.to && 'font-medium text-foreground')}>
                {d.label}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

// ── Phone ──

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 48rem)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  const row = 'flex h-11 items-center justify-between gap-3 rounded-lg px-3 text-body text-foreground transition-colors duration-150 hover:bg-muted aria-[current=page]:bg-muted aria-[current=page]:font-medium'
  const group = 'px-3 pb-2 text-caption font-medium text-muted-foreground'
  const close = (node: ReactNode, key?: string) => (
    <SheetClose key={key} asChild>
      {node}
    </SheetClose>
  )

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Menu" className="md:hidden">
          <HugeiconsIcon icon={MenuIcon} />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="top"
        overlay={false}
        aria-describedby={undefined}
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          closeRef.current?.focus()
        }}
        className="bottom-0 border-b-0 md:hidden"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="border-b border-rail">
          <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
            <Rivets at={['bl', 'br']} />
            {close(
              <Link to="/" aria-label={PERSON.name} className="flex items-center text-foreground">
                <Wordmark />
              </Link>,
            )}
            <div className="ml-auto flex items-center gap-2">
              <Socials />
              <ThemeToggle />
              <SheetClose asChild>
                <Button ref={closeRef} variant="ghost" size="icon" aria-label="Close">
                  <HugeiconsIcon icon={XIcon} />
                </Button>
              </SheetClose>
            </div>
          </div>
        </div>
        <div className={`${column} min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-6 pb-10`}>
          <nav aria-label="Primary" className="flex flex-col gap-7">
            {GROUPS.map((g) => (
              <div key={g.id} className="flex flex-col">
                <p className={group}>{g.title}</p>
                {PAGES.filter((p) => p.group === g.id).map((p) =>
                  close(
                    <Link to={pathOf(p)} className={row}>
                      {p.title}
                    </Link>,
                    p.slug,
                  ),
                )}
              </div>
            ))}
            <div className="flex flex-col">
              <p className={group}>Resume</p>
              <a href={PERSON.cv} download className={row}>
                Download CV
                <span className="font-mono text-micro text-muted-foreground">PDF</span>
              </a>
            </div>
            <div className="flex flex-col">
              <p className={group}>Elsewhere</p>
              <a href={PERSON.linkedin} target="_blank" rel="noreferrer" className={row}>
                LinkedIn
                <LinkedInMark className="size-[14px] text-muted-foreground" />
              </a>
              <a href={PERSON.x} target="_blank" rel="noreferrer" className={row}>
                X
                <span className="font-mono text-micro text-muted-foreground">@{PERSON.xUser}</span>
              </a>
            </div>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  )
}

// ── Header ──

export function SiteHeader() {
  const path = usePath()
  const home = path === '/'

  // Transparent over the landing hero; a material once the page scrolls under it.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const solid = scrolled || !home

  return (
    <header className="sticky top-0 z-40 w-full border-b border-rail">
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 transition-[background-color] duration-200 ${solid ? 'bg-background/80 backdrop-blur-xl backdrop-saturate-150' : 'bg-transparent'}`}
      />
      <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
        <Rivets at={['bl', 'br']} />
        <div className="flex shrink-0 items-center gap-3">
          <Link to="/" aria-label={PERSON.name} className="flex items-center text-foreground">
            <Wordmark />
          </Link>
        </div>
        <div className="absolute left-1/2 hidden w-max -translate-x-1/2 md:block">
          <Dock path={path} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Socials />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
