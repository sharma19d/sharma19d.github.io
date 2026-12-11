import { Fragment, type CSSProperties, type ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'

import { BAND, GROUPS, PAGES, PERSON, pathOf } from './content'
import { Link } from './router'
import { useTheme, turnTheme, warmTheme } from './theme'

// Site chrome is deliberately plain: the glass belongs to the components, not the frame.
// The frame is lines: rails at the column edges, full-bleed dividers, a rivet where they cross.

/** `code` and **bold** inside a string. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('`') ? (
          <code key={i} className="rounded-[5px] border border-border bg-muted px-1 py-px font-mono wrap-anywhere text-[0.86em] text-foreground">
            {p.slice(1, -1)}
          </code>
        ) : p.startsWith('**') ? (
          <strong key={i} className="font-medium text-foreground">
            {p.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

/** The name as the header writes it: "Vinay" over "Sharma" in the display face, and under it, at
 *  the lower right, the role in small grey text. */
export function Wordmark() {
  return (
    <span className="relative flex flex-col pb-3 font-display leading-[0.95] tracking-[-0.01em]">
      <span className="text-[17px]">Vinay</span>
      <span className="pl-3 text-[17px]">Sharma</span>
      <span aria-hidden="true" className="absolute bottom-0 left-3 font-sans text-[0.625rem] leading-none tracking-normal whitespace-nowrap text-faint">
        Security Researcher
      </span>
    </span>
  )
}

/** The initials in a rounded square: the footer's mark. */
export function Monogram({ className = 'size-14 text-[26px]' }: { className?: string }) {
  return (
    <span aria-hidden className={`flex items-center justify-center rounded-[30%] bg-foreground font-display text-background ${className}`}>
      VS
    </span>
  )
}

export function GitHubMark({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

export function LinkedInMark({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

// ── Frame ──

/** The column every page shares, header to footer: 1320px, rails on both sides. */
export const column = 'relative mx-auto w-[calc(100%-2rem)] max-w-[1320px] border-x border-rail sm:w-[calc(100%-3rem)]'

const rivetAt: Record<'tl' | 'tr' | 'bl' | 'br', CSSProperties> = {
  tl: { left: -0.5, top: -0.5, translate: '-50% -50%' },
  tr: { right: -0.5, top: -0.5, translate: '50% -50%' },
  bl: { left: -0.5, bottom: -0.5, translate: '-50% 50%' },
  br: { right: -0.5, bottom: -0.5, translate: '50% 50%' },
}

/** Rivets on the corners of the nearest positioned box. */
export function Rivets({ at = ['tl', 'tr'] }: { at?: (keyof typeof rivetAt)[] }) {
  return (
    <>
      {at.map((k) => (
        <i key={k} aria-hidden className="rivet" style={rivetAt[k]} />
      ))}
    </>
  )
}

/** A full-bleed divider with the column inside it and rivets where the rails meet it. */
export function FrameSection({ children, id, className = '', inner = '' }: { children: ReactNode; id?: string; className?: string; inner?: string }) {
  return (
    <section id={id} className={`border-t border-rail ${className}`}>
      <div className={`${column} ${inner}`}>
        <Rivets />
        {children}
      </div>
    </section>
  )
}

/** The quiet surface every live preview sits on. The glass reads it as its backdrop. */
export function Stage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`relative flex items-center justify-center bg-stage ${className}`}>{children}</div>
}

/** Small mono label: "01", "Fig 0.2". */
export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-caption text-muted-foreground ${className}`}>{children}</p>
}

// ── The band above the header (landing page only) ──

const UNITS = 6
const LAYERS = [0.5, 1, 2, 4, 8]

function EdgeBlur({ side }: { side: 'left' | 'right' }) {
  const angle = side === 'left' ? 270 : 90
  const slice = 100 / (LAYERS.length + 1)
  return (
    <span aria-hidden className={`band-blur pointer-events-none absolute inset-y-0 w-(--edge) ${side === 'left' ? 'left-0' : 'right-0'}`}>
      {LAYERS.map((px, i) => {
        const stops = [0, 1, 1, 0].map((alpha, j) => `rgb(0 0 0 / ${alpha}) ${(i + j) * slice}%`).join(', ')
        const mask = `linear-gradient(${angle}deg, ${stops})`
        return <span key={px} className="absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask, backdropFilter: `blur(${px}px)`, WebkitBackdropFilter: `blur(${px}px)` }} />
      })}
    </span>
  )
}

/** One line running leftwards without end, blurring out at both ends; it pauses under the pointer. */
export function Band() {
  const half = Array.from({ length: UNITS }, (_, i) => (
    <span key={i} className="flex shrink-0 items-center">
      <span className="px-4">{BAND}</span>
      <i className="size-1 shrink-0 rounded-full bg-faint" />
    </span>
  ))
  return (
    <div className="relative z-[41] border-b border-rail">
      <div className={column}>
        <Rivets at={['bl', 'br']} />
        <Link
          to="/research#halls-of-fame"
          data-sweep-above=""
          className="band relative flex h-(--band) items-center overflow-hidden text-caption font-medium whitespace-nowrap text-foreground -outline-offset-2 [--edge:3rem] sm:[--edge:5rem]"
        >
          <span className="sr-only">{BAND}</span>
          <span aria-hidden className="band-window flex w-full overflow-hidden">
            <span className="band-track flex w-max min-w-[200%] shrink-0">
              <span className="flex flex-[1_0_auto] items-center justify-around">{half}</span>
              <span className="flex flex-[1_0_auto] items-center justify-around">{half}</span>
            </span>
          </span>
          <span aria-hidden className="band-still w-full items-center justify-center">
            {BAND}
          </span>
          <EdgeBlur side="left" />
          <EdgeBlur side="right" />
        </Link>
      </div>
    </div>
  )
}

// ── Footer ──

/** Light · Dark: the footer's switch, in the place of the reference's language switch. */
function ThemeSwitch() {
  const [theme] = useTheme()
  return (
    <div role="group" aria-label="Theme" className="flex items-center rounded-full border border-border p-0.5">
      {(['light', 'dark'] as const).map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={t === theme}
          onPointerEnter={warmTheme}
          onClick={(e) => t !== theme && turnTheme(t, e.currentTarget)}
          className={`press flex h-6 cursor-pointer items-center rounded-full px-2.5 capitalize ${t === theme ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

export function SiteFooter() {
  const head = 'pb-3 text-caption font-medium text-foreground'
  const link = 'text-ui text-muted-foreground transition-colors duration-150 hover:text-foreground'
  const elsewhere = [
    { label: 'LinkedIn', href: PERSON.linkedin },
    { label: 'GitHub', href: PERSON.github },
    { label: 'Medium', href: PERSON.medium },
    { label: 'YouTube', href: PERSON.youtube },
    { label: 'Email', href: `mailto:${PERSON.email}` },
  ]
  const groupLinks = (ids: string[]) =>
    PAGES.filter((p) => ids.includes(p.group)).map((p) => (
      <Link key={p.slug} to={pathOf(p)} className={link}>
        {p.title}
      </Link>
    ))
  return (
    <footer className="w-full border-t border-rail">
      <div className={`${column} grid grid-cols-2 gap-10 px-6 pt-14 pb-10 sm:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
        <Rivets />
        <div className="col-span-2 flex flex-col items-start gap-4 lg:col-span-1">
          <Link to="/" aria-label={PERSON.name} className="flex items-center text-foreground">
            <Monogram />
          </Link>
          <p className="max-w-[30ch] text-ui leading-relaxed text-muted-foreground">{PERSON.title} &amp; {PERSON.role}.</p>
          <Badge asChild size="lg" className="press h-7 gap-2 pr-3 pl-2.5 text-caption">
            <a href={PERSON.cv} download>
              <span aria-hidden className="size-1.5 rounded-full bg-kind-new" />
              <span className="font-mono">CV</span>
              <span aria-hidden className="text-faint">
                ·
              </span>
              Download
            </a>
          </Badge>
        </div>
        <nav aria-label={GROUPS[0].title} className="flex flex-col gap-2">
          <p className={head}>Portfolio</p>
          <Link to="/" className={link}>
            Highlights
          </Link>
          {groupLinks(['profile', 'more'])}
          <Link to="/#contact" className={link}>
            Contact
          </Link>
        </nav>
        <nav aria-label="Elsewhere" className="flex flex-col gap-2 lg:col-start-4 lg:row-start-1">
          <p className={head}>Elsewhere</p>
          {elsewhere.map((e) => (
            <a key={e.label} href={e.href} target={e.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={link}>
              {e.label}
            </a>
          ))}
        </nav>
        <nav aria-label="Work" className="flex flex-col gap-2 lg:col-start-3 lg:row-start-1">
          <p className={head}>Work</p>
          {groupLinks(['work'])}
        </nav>
      </div>
      <div className="border-t border-rail">
        <div className={`${column} flex flex-wrap items-center justify-between gap-3 px-6 py-5 text-caption text-faint sm:px-10`}>
          <Rivets />
          <p>
            © 2026 {PERSON.name}. Glass by{' '}
            <a href="https://github.com/bilalgursen/liquid-glass" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
              Liquid Glass UI
            </a>{' '}
            (MIT).
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="font-mono">React · WebGL2 · UI SDK</p>
            <ThemeSwitch />
          </div>
        </div>
      </div>
    </footer>
  )
}
