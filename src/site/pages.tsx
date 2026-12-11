import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Award01Icon,
  Bug01Icon,
  Download01Icon,
  Mail01Icon,
  PlayIcon,
  Shield01Icon,
} from '@hugeicons/core-free-icons'
import { useState, type CSSProperties, type ReactNode } from 'react'

import { GlassActionButton, GlassBadge, GlassButton, GlassCard, GlassSlideToConfirm, GlassTabs } from '@/components/liquid-glass'
import {
  GlassCarousel,
  GlassCarouselControls,
  GlassCarouselIndicators,
  GlassCarouselItem,
  GlassCarouselPlay,
  GlassCarouselSlides,
} from '@/components/liquid-glass/glass-carousel'
import { Badge } from '@/components/ui/badge'

import { GitHubMark, Inline, LinkedInMark } from './chrome'
import { CodeBlock, ContactCommand } from './code'
import {
  ABOUT,
  ADVISORIES,
  ARSENAL,
  ARTICLES,
  CERTIFICATIONS,
  EXPERIENCE,
  GALLERY,
  HALL_OF_FAME,
  LETTERS,
  ORGS,
  PERSON,
  PROJECTS,
  STATS,
  TOOLS,
  VIDEOS,
  WHOAMI,
  pageBySlug,
} from './content'
import { Action, DocArticle, H2, P, Preview } from './doc-page'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const linkCls = 'group inline-flex items-center gap-1 text-ui font-medium text-foreground'
const Arrow = () => (
  <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-3.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5" />
)
const card = 'rounded-xl border border-border bg-background p-5'

/** The grid only the glass bends, centred on it: the reference's Press scene. */
function Grid({ children, cols = 13, rows = 7 }: { children: ReactNode; cols?: number; rows?: number }) {
  const fade = (col: number, row: number) => {
    const d = Math.hypot((col - (cols - 1) / 2) / (cols / 2), (row - (rows - 1) / 2) / (rows / 2))
    return Math.min(1, Math.max(0, (1 - d) / 0.45))
  }
  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2" style={{ gridTemplateColumns: `repeat(${cols},40px)` }}>
        {Array.from({ length: cols * rows }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % cols, Math.floor(i / cols)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {children}
    </div>
  )
}

const download = () => {
  const a = document.createElement('a')
  a.href = PERSON.cv
  a.download = 'Vinay_Sharma_Resume.pdf'
  a.click()
}

const Tags = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-1.5">
    {items.map((t) => (
      <Badge key={t} size="lg" className="font-mono">
        {t}
      </Badge>
    ))}
  </div>
)

// ── About ──

export function AboutPage() {
  const [letter, setLetter] = useState<number | null>(null)
  return (
    <DocArticle
      page={pageBySlug('about')!}
      toc={['Profile', 'Toolkit', 'Technical arsenal', 'Appreciation letters']}
      actions={
        <>
          <Action href={PERSON.cv} download icon={<HugeiconsIcon icon={Download01Icon} aria-hidden />}>
            Download CV
          </Action>
          <Action href={PERSON.linkedin} icon={<LinkedInMark className="size-3.5" />}>
            LinkedIn
          </Action>
          <Action href={PERSON.github} icon={<GitHubMark className="size-3.5" />}>
            GitHub
          </Action>
        </>
      }
    >
      <P>
        <Inline text={ABOUT[0]} />
      </P>
      <Preview name="download-cv.tsx">
        <Grid>
          <GlassButton size="xl" tint={0} icon={<HugeiconsIcon icon={Download01Icon} />} iconPosition="start" onClick={download}>
            Download CV
          </GlassButton>
        </Grid>
      </Preview>
      <H2>Profile</H2>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <img src={PERSON.photo} alt={PERSON.name} className="size-28 shrink-0 rounded-2xl border border-border bg-muted object-cover" />
        <div className="flex flex-col gap-4">
          {ABOUT.slice(1).map((p) => (
            <P key={p}>
              <Inline text={p} />
            </P>
          ))}
        </div>
      </div>
      <H2>Toolkit</H2>
      <ul className="-mr-px -mb-px grid grid-cols-2 overflow-hidden rounded-xl border border-border sm:grid-cols-5">
        {TOOLS.map((t) => (
          <li key={t.name} className="flex flex-col items-center gap-2 border-r border-b border-border px-3 py-5">
            <img src={t.src} alt="" className="size-9 object-contain" />
            <span className="text-caption text-muted-foreground">{t.name}</span>
          </li>
        ))}
      </ul>
      <H2>Technical arsenal</H2>
      <P>Tools and practices used to find, validate and remediate security risks.</P>
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
        {ARSENAL.map((g) => (
          <div key={g.title} className="flex flex-col gap-3 bg-background p-5">
            <p className="text-ui font-medium text-foreground">{g.title}</p>
            <Tags items={g.items} />
          </div>
        ))}
      </div>
      <H2>Appreciation letters</H2>
      <P>Letters received after responsible disclosures. Select one to read it.</P>
      <div className="grid grid-cols-3 gap-3">
        {LETTERS.map((l, n) => (
          <button
            key={l.org}
            type="button"
            onClick={() => setLetter(letter === n ? null : n)}
            aria-expanded={letter === n}
            className="press group flex cursor-pointer flex-col gap-2 rounded-xl border border-border bg-background p-2 text-left hover:bg-muted"
          >
            <img src={l.src} alt={`Appreciation letter from ${l.org}`} className="aspect-[3/4] w-full rounded-lg object-cover object-top" />
            <span className="px-1 pb-1 text-caption text-muted-foreground group-hover:text-foreground">{l.org}</span>
          </button>
        ))}
      </div>
      {letter !== null && (
        <figure className="flex flex-col gap-3 rounded-2xl border border-border bg-stage p-3">
          <img src={LETTERS[letter].src} alt={LETTERS[letter].title} className="w-full rounded-xl" />
          <figcaption className="px-1 text-body-sm text-muted-foreground">
            <span className="font-medium text-foreground">{LETTERS[letter].title}</span> · {LETTERS[letter].org}
          </figcaption>
        </figure>
      )}
    </DocArticle>
  )
}

// ── Impact ──

type StatKey = 'cves' | 'orgs' | 'inst' | 'acc'
const STAT_KEYS: StatKey[] = ['cves', 'orgs', 'inst', 'acc']

export function ImpactPage() {
  const [pick, setPick] = useState<StatKey>('inst')
  const s = STATS[STAT_KEYS.indexOf(pick)]
  return (
    <DocArticle page={pageBySlug('impact')!} toc={['In numbers', 'Recognized by']}>
      <Preview name="impact.tsx">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center">
            <p className="text-6xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">{s.stat}</p>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{s.title}</p>
          </div>
          <GlassTabs
            aria-label="Statistic"
            size="lg"
            value={pick}
            onValueChange={setPick}
            options={[
              { value: 'cves', label: 'CVEs' },
              { value: 'orgs', label: 'Orgs' },
              { value: 'inst', label: 'Reach' },
              { value: 'acc', label: 'ML' },
            ]}
          />
        </div>
      </Preview>
      <H2>In numbers</H2>
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {STATS.map((st) => (
          <div key={st.fig} className="flex flex-col gap-2 bg-background p-6">
            <p className="font-mono text-caption text-muted-foreground">{st.fig}</p>
            <p className="mt-2 text-[44px] leading-none font-semibold tracking-[-0.05em] text-foreground tabular-nums">{st.stat}</p>
            <p className="mt-2 text-body font-medium text-foreground">{st.title}</p>
            <p className="text-body-sm leading-relaxed text-muted-foreground">{st.body}</p>
          </div>
        ))}
      </div>
      <H2>Recognized by</H2>
      <P>Discovered critical vulnerabilities for:</P>
      <ul className="-mr-px -mb-px grid grid-cols-2 overflow-hidden rounded-xl border border-border sm:grid-cols-4">
        {ORGS.map((o) => (
          <li key={o.name} className="flex h-24 items-center justify-center border-r border-b border-border px-4">
            <img src={o.src} alt={o.name} className="max-h-10 max-w-[110px] object-contain dark:invert-[0.9] dark:hue-rotate-180" />
          </li>
        ))}
      </ul>
    </DocArticle>
  )
}

// ── Advisories ──

export function AdvisoriesPage() {
  const cves = ADVISORIES.filter((a) => a.id.startsWith('CVE'))
  const credits = ADVISORIES.filter((a) => !a.id.startsWith('CVE'))
  const item = (a: (typeof ADVISORIES)[number]) => (
    <div key={a.id} className={`${card} flex flex-col gap-3`}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-mono text-ui text-foreground">
          <HugeiconsIcon icon={a.id.startsWith('CVE') ? Bug01Icon : Shield01Icon} aria-hidden className="size-4 text-muted-foreground" />
          {a.id}
        </span>
        {a.severity && (
          <span
            className={`inline-flex h-5 items-center rounded-[5px] px-1.5 text-micro font-medium ${
              a.severity === 'Critical' ? 'bg-kind-removed/13 text-kind-removed' : 'bg-kind-fixed/13 text-kind-fixed'
            }`}
          >
            {a.severity}
          </span>
        )}
      </div>
      <p className="text-body font-medium text-foreground">{a.title}</p>
      <p className="text-body-sm leading-relaxed text-muted-foreground">{a.body}</p>
      {a.tags && <Tags items={a.tags} />}
      {a.link && (
        <a href={a.link.href} {...ext} className={linkCls}>
          {a.link.label}
          <Arrow />
        </a>
      )}
    </div>
  )
  return (
    <DocArticle page={pageBySlug('advisories')!} toc={['Published CVEs', 'Vendor credits']}>
      <Preview name="cve-2025-61148.tsx">
        <div className="relative w-full max-w-xs rounded-[28px] border border-neutral-950/15 p-6 dark:border-white/20">
          <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">CVE-2025-61148</p>
          <p className="mt-2 font-display text-2xl text-neutral-950 dark:text-white">Zero-Day in University ERP</p>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">150+ colleges and universities, patched through coordinated disclosure.</p>
          <GlassBadge className="absolute -top-2.5 -right-2.5 bg-red-600">Critical</GlassBadge>
        </div>
      </Preview>
      <H2>Published CVEs</H2>
      <div className="grid gap-3">{cves.map(item)}</div>
      <H2>Vendor credits</H2>
      <div className="grid gap-3 sm:grid-cols-2">{credits.map(item)}</div>
    </DocArticle>
  )
}

// ── Hall of Fame ──

export function RecognitionPage() {
  return (
    <DocArticle page={pageBySlug('recognition')!} toc={['Halls of fame', 'Letters']}>
      <P>Responsible disclosures acknowledged by universities, global brands and public institutions.</P>
      <H2>Halls of fame</H2>
      <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border">
        {HALL_OF_FAME.map((h) => {
          const inner = (
            <>
              <HugeiconsIcon icon={Award01Icon} aria-hidden className="size-4 shrink-0 text-muted-foreground" />
              <span className="text-body text-foreground">{h.name}</span>
              {h.href && <HugeiconsIcon icon={ArrowUpRight01Icon} aria-hidden className="ml-auto size-3.5 text-faint group-hover:text-foreground" />}
            </>
          )
          return (
            <li key={h.name}>
              {h.href ? (
                <a href={h.href} {...ext} className="group flex h-12 items-center gap-3 px-4 transition-colors hover:bg-muted/60">
                  {inner}
                </a>
              ) : (
                <div className="flex h-12 items-center gap-3 px-4">{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
      <H2>Letters</H2>
      <div className="grid grid-cols-3 gap-3">
        {LETTERS.map((l) => (
          <a key={l.org} href={l.src} {...ext} className="press group flex flex-col gap-2 rounded-xl border border-border bg-background p-2 hover:bg-muted">
            <img src={l.src} alt={l.title} className="aspect-[3/4] w-full rounded-lg object-cover object-top" />
            <span className="px-1 pb-1 text-caption text-muted-foreground group-hover:text-foreground">{l.org}</span>
          </a>
        ))}
      </div>
    </DocArticle>
  )
}

// ── Projects ──

const colours = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2']

function Row({ shift, seconds, reverse = false }: { shift: number; seconds: number; reverse?: boolean }) {
  const pills = [...colours, ...colours].map((_, i) => colours[(i + shift) % colours.length])
  return (
    <div data-glass-marquee className="flex w-max" style={{ '--glass-marquee-duration': `${seconds}s`, animationDirection: reverse ? 'reverse' : undefined } as CSSProperties}>
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, i) => (
            <span key={i} className="h-12 w-24 shrink-0 rounded-full" style={{ background: colour }} />
          ))}
        </div>
      ))}
    </div>
  )
}

const FADE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>',
)}")`
const fade: CSSProperties = { maskImage: FADE, WebkitMaskImage: FADE, maskSize: '100% 100%', WebkitMaskSize: '100% 100%', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' }

export function ProjectsPage() {
  const sentinel = PROJECTS[0]
  return (
    <DocArticle page={pageBySlug('projects')!} toc={PROJECTS.map((p) => p.name)} actions={<Action href={PERSON.github} icon={<GitHubMark className="size-3.5" />}>Source on GitHub</Action>}>
      <Preview name="sentinel.tsx" stage="px-0! py-0!">
        <div className="@container relative flex w-full items-center justify-center gap-5 py-14">
          <div aria-hidden className="absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden" style={fade}>
            <Row shift={0} seconds={40} />
            <Row shift={3} seconds={48} reverse />
          </div>
          <GlassCard live className="flex h-44 w-64 flex-col justify-between p-5">
            <div className="flex items-baseline justify-between">
              <p className="text-[14px] font-semibold">{sentinel.name}</p>
              <span className="flex items-center gap-1.5 text-[11px] font-medium opacity-70">
                <span className="size-1.5 rounded-full bg-[#30d158]" /> Active
              </span>
            </div>
            <div>
              <p className="text-[22px] leading-tight font-semibold tracking-[-0.03em]">Agentic AI IoT Security</p>
              <p className="mt-1 text-[11px] font-medium opacity-60">Raspberry Pi 5 · no cloud</p>
            </div>
          </GlassCard>
          <GlassCard live className="hidden size-44 flex-col justify-between p-4 @min-[452px]:flex">
            <p className="text-[13px] font-semibold">DDoS model</p>
            <div>
              <p className="text-[40px] leading-none font-light tracking-[-0.04em]">99.35%</p>
              <p className="mt-1 text-[11px] font-medium opacity-60">detection accuracy</p>
            </div>
          </GlassCard>
        </div>
      </Preview>
      {PROJECTS.map((p) => (
        <section key={p.name} className="flex flex-col gap-3">
          <H2>{p.name}</H2>
          <p className="flex flex-wrap items-center gap-2 font-mono text-caption text-faint">
            {p.date}
            {p.active && <span className="inline-flex h-[18px] items-center rounded-[5px] bg-kind-new/13 px-1.5 font-sans text-micro font-medium text-kind-new">Final year project</span>}
          </p>
          <p className="text-body font-medium text-foreground">{p.sub}</p>
          <P>{p.body}</P>
          <Tags items={p.tech} />
        </section>
      ))}
    </DocArticle>
  )
}

// ── Experience ──

export function ExperiencePage() {
  return (
    <DocArticle page={pageBySlug('experience')!} toc={EXPERIENCE.map((e) => e.company.replace(/ \(.*\)/, ''))} actions={<Action href={PERSON.cv} download icon={<HugeiconsIcon icon={Download01Icon} aria-hidden />}>Download CV</Action>}>
      {EXPERIENCE.map((e) => (
        <section key={e.role} className="flex flex-col gap-3">
          <H2>{e.company.replace(/ \(.*\)/, '')}</H2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-body font-medium text-foreground">{e.role}</p>
            <p className="font-mono text-caption text-faint">{e.date}</p>
          </div>
          <p className="text-body-sm text-muted-foreground">{e.company}</p>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground marker:text-border-strong">
            {e.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </section>
      ))}
    </DocArticle>
  )
}

// ── Certifications ──

export function CertificationsPage() {
  return (
    <DocArticle page={pageBySlug('certifications')!} toc={[]}>
      <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border">
        {CERTIFICATIONS.map((c) => (
          <li key={c.name}>
            <a href={c.href} {...ext} className="group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-muted/60">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted">
                <HugeiconsIcon icon={Shield01Icon} aria-hidden className="size-4 text-muted-foreground" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-body font-medium text-foreground">{c.name}</span>
                <span className="text-ui text-muted-foreground">{c.issuer}</span>
              </span>
              <HugeiconsIcon icon={ArrowUpRight01Icon} aria-hidden className="ml-auto size-3.5 shrink-0 text-faint group-hover:text-foreground" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 border-l-2 border-border-strong pl-4 text-ui leading-relaxed text-muted-foreground">Each entry links to its public verification page.</p>
    </DocArticle>
  )
}

// ── Gallery ──

export function GalleryPage() {
  return (
    <DocArticle page={pageBySlug('gallery')!} toc={['Highlights', 'All photos']}>
      <H2>Highlights</H2>
      <Preview name="gallery.tsx" stage="px-0! py-0!">
        <div className="flex w-full items-center justify-center py-6">
          <GlassCarousel aria-label="Gallery" interval={3000} defaultPage={2} slideSize="min(72cqw, 308px)">
            <GlassCarouselSlides bend>
              {GALLERY.slice(0, 9).map((src, i) => (
                <GlassCarouselItem key={src}>
                  <div className="aspect-square overflow-hidden rounded-[20px] bg-muted">
                    <img src={src} alt={`Gallery photo ${i + 1}`} className="size-full object-cover" draggable={false} />
                  </div>
                </GlassCarouselItem>
              ))}
            </GlassCarouselSlides>
            <GlassCarouselControls className="justify-center">
              <GlassCarouselPlay />
              <GlassCarouselIndicators />
            </GlassCarouselControls>
          </GlassCarousel>
        </div>
      </Preview>
      <H2>All photos</H2>
      <div className="columns-2 gap-3 sm:columns-3">
        {GALLERY.map((src, i) => (
          <a key={src} href={src} {...ext} className="mb-3 block overflow-hidden rounded-xl border border-border bg-muted">
            <img loading="lazy" src={src} alt={`Gallery photo ${i + 1}`} className="photo w-full motion-safe:hover:scale-[1.03]" />
          </a>
        ))}
      </div>
    </DocArticle>
  )
}

// ── Writing ──

export function WritingPage() {
  const [tab, setTab] = useState<'articles' | 'videos'>('articles')
  return (
    <DocArticle
      page={pageBySlug('writing')!}
      toc={['Videos', 'Articles']}
      actions={
        <>
          <Action href={PERSON.medium} icon={<HugeiconsIcon icon={ArrowUpRight01Icon} aria-hidden />}>
            Medium
          </Action>
          <Action href={PERSON.youtube} icon={<HugeiconsIcon icon={PlayIcon} aria-hidden />}>
            YouTube
          </Action>
        </>
      }
    >
      <Preview name="latest.tsx">
        <div className="flex w-full max-w-md flex-col items-center gap-6">
          <GlassTabs
            aria-label="Kind"
            size="lg"
            value={tab}
            onValueChange={setTab}
            options={[
              { value: 'articles', label: `Articles · ${ARTICLES.length}` },
              { value: 'videos', label: `Videos · ${VIDEOS.length}` },
            ]}
          />
          <ul className="flex w-full flex-col gap-2">
            {(tab === 'articles' ? ARTICLES : VIDEOS).slice(0, 3).map((a) => (
              <li key={a.href}>
                <a href={a.href} {...ext} className="press group flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 text-sm text-neutral-900 hover:bg-white dark:bg-white/5 dark:text-white dark:hover:bg-white/10">
                  <span className="min-w-0 flex-1 truncate font-medium">{a.title}</span>
                  <HugeiconsIcon icon={ArrowUpRight01Icon} aria-hidden className="size-3.5 shrink-0 opacity-50 group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Preview>
      <H2>Videos</H2>
      <div className="grid gap-3 sm:grid-cols-2">
        {VIDEOS.map((v) => (
          <a key={v.href} href={v.href} {...ext} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors hover:bg-muted">
            <img loading="lazy" src={v.thumb} alt={v.title} className="aspect-video w-full object-cover" />
            <div className="flex flex-col gap-2 p-4">
              <p className="text-body font-medium text-foreground">{v.title}</p>
              <p className="text-body-sm leading-relaxed text-muted-foreground">{v.body}</p>
              <span className={linkCls}>
                Watch now <Arrow />
              </span>
            </div>
          </a>
        ))}
      </div>
      <H2>Articles</H2>
      <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border">
        {ARTICLES.map((a) => (
          <li key={a.href}>
            <a href={a.href} {...ext} className="group flex flex-col gap-1 px-4 py-4 transition-colors hover:bg-muted/60">
              <span className="flex items-center gap-2 text-body font-medium text-foreground">
                {a.title}
                <HugeiconsIcon icon={ArrowUpRight01Icon} aria-hidden className="ml-auto size-3.5 shrink-0 text-faint group-hover:text-foreground" />
              </span>
              <span className="text-body-sm leading-relaxed text-muted-foreground">{a.body}</span>
            </a>
          </li>
        ))}
      </ul>
    </DocArticle>
  )
}

// ── Contact ──

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function ContactPage() {
  const [run, setRun] = useState(0)
  return (
    <DocArticle
      page={pageBySlug('contact')!}
      toc={['Reach me', 'whoami']}
      actions={
        <>
          <Action href={`mailto:${PERSON.email}`} icon={<HugeiconsIcon icon={Mail01Icon} aria-hidden />}>
            Email
          </Action>
          <Action href={PERSON.linkedin} icon={<LinkedInMark className="size-3.5" />}>
            LinkedIn
          </Action>
        </>
      }
    >
      <Preview name="lets-connect.tsx">
        <div className="flex w-full max-w-sm flex-col items-center gap-6">
          <GlassSlideToConfirm size="xl" fill={false} successLabel="Opening mail" resetAfter={2600} onConfirm={() => void (location.href = `mailto:${PERSON.email}`)}>
            Slide to say hello
          </GlassSlideToConfirm>
          <GlassActionButton
            resetKey={run}
            size="lg"
            material="tinted"
            className="bg-[#0a6cff] text-white"
            pendingLabel="Copying"
            successLabel="Email copied"
            onAction={async () => {
              await Promise.all([navigator.clipboard?.writeText(PERSON.email).catch(() => {}), wait(900)])
              window.setTimeout(() => setRun((n) => n + 1), 2600)
            }}
          >
            Copy my email
          </GlassActionButton>
        </div>
      </Preview>
      <H2>Reach me</H2>
      <ContactCommand />
      <H2>whoami</H2>
      <CodeBlock code={WHOAMI} title="whoami.ts" />
    </DocArticle>
  )
}
