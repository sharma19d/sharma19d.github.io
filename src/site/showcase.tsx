import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  Briefcase01Icon,
  ChevronDownIcon,
  Download01Icon,
  File01Icon,
  Folder01Icon,
  Mail01Icon,
  News01Icon,
  PlayIcon,
  Shield01Icon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import { GlassActionButton, GlassBadge, GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import {
  GlassCarousel,
  GlassCarouselControls,
  GlassCarouselIndicators,
  GlassCarouselItem,
  GlassCarouselPlay,
  GlassCarouselSlides,
} from '@/components/liquid-glass/glass-carousel'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuSeparator, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import { followGlass } from '@/components/liquid-glass/glass-layer'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSearch, type GlassSearchLayer } from '@/components/liquid-glass/glass-search'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { createToaster } from '@/components/liquid-glass/glass-toast'

import { GitHubMark, LinkedInMark, XMark } from './chrome'
import { ADVISORIES, ARTICLES, CERTIFICATIONS, FIINNY_SECTION, GALLERY, HALL_OF_FAME, NOW, PAGES, PERSON, PROJECTS, STATS, VIDEOS, pathOf } from './content'
import { Link, navigate } from './router'

/** One toaster for the whole site; <GlassToaster> for it is mounted once in the app. */
export const toaster = createToaster()

const open = (href: string) => {
  if (href.startsWith('/')) navigate(href)
  else window.open(href, '_blank', 'noopener,noreferrer')
}

/** The fine grid only the glass bends, centred on it: the reference's Press scene. */
export function Grid({ children, cols = 13, rows = 7, className = 'h-72' }: { children: ReactNode; cols?: number; rows?: number; className?: string }) {
  const fade = (col: number, row: number) => {
    const d = Math.hypot((col - (cols - 1) / 2) / (cols / 2), (row - (rows - 1) / 2) / (rows / 2))
    return Math.min(1, Math.max(0, (1 - d) / 0.45))
  }
  return (
    <div className={`relative isolate flex w-full max-w-xl items-center justify-center ${className}`}>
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

// ── The highlights, one component each ──

/** Badge: the critical CVE, with its disclosure one press away. */
export function CveDemo() {
  const cve = ADVISORIES[0]
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="relative w-full max-w-sm rounded-[28px] border border-neutral-950/15 p-6 dark:border-white/20">
        <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">{cve.id}</p>
        <p className="mt-2 font-display text-2xl text-neutral-950 dark:text-white">{cve.title}</p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">150+ colleges and universities, patched through coordinated disclosure.</p>
        <GlassBadge className="absolute top-5 right-5 bg-red-600">Critical</GlassBadge>
      </div>
      <GlassButton size="lg" icon={<HugeiconsIcon icon={ArrowUpRight01Icon} />} onClick={() => open(cve.link!.href)}>
        Read the disclosure
      </GlassButton>
    </div>
  )
}

type StatKey = 'cves' | 'orgs' | 'inst' | 'acc'
const STAT_KEYS: StatKey[] = ['cves', 'orgs', 'inst', 'acc']

/** Tabs: the numbers, one at a time, under a lens that travels. */
export function ImpactDemo() {
  const [pick, setPick] = useState<StatKey>('inst')
  const s = STATS[STAT_KEYS.indexOf(pick)]
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <p className="text-6xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">{s.stat}</p>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{s.title}</p>
      </div>
      <GlassTabs
        aria-label="Statistic"
        size="md"
        value={pick}
        onValueChange={setPick}
        options={[
          { value: 'cves', label: 'CVEs' },
          { value: 'orgs', label: 'Orgs' },
          { value: 'inst', label: 'Reach' },
          { value: 'acc', label: 'AUC' },
        ]}
      />
    </div>
  )
}

const FAME: { value: string; question: string; answer: string }[] = [
  { value: 'nasa', question: 'NASA', answer: 'Hall of Fame and a letter of appreciation for reporting critical vulnerabilities.' },
  { value: 'who', question: 'World Health Organization', answer: 'Recognized for a responsible disclosure to WHO.' },
  { value: 'harvard', question: 'Harvard University', answer: 'Acknowledged for reporting a security issue to Harvard.' },
  {
    value: 'more',
    question: 'And more',
    answer: HALL_OF_FAME.filter((h) => !/NASA|WHO|Harvard/.test(h.name))
      .map((h) => h.name)
      .join(' · '),
  },
]

/** Accordion: the halls of fame as tiles that part to let one open. */
export function FameDemo() {
  return (
    <GlassAccordion variant="tiles" defaultValue={['nasa']} className="w-full max-w-sm">
      {FAME.map((item) => (
        <GlassAccordionItem key={item.value} value={item.value}>
          <GlassAccordionTrigger>{item.question}</GlassAccordionTrigger>
          <GlassAccordionContent>{item.answer}</GlassAccordionContent>
        </GlassAccordionItem>
      ))}
    </GlassAccordion>
  )
}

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

/** Card: SENTINEL and the DDoS model as glass cards over moving colour. */
export function ProjectsDemo() {
  const sentinel = PROJECTS[0]
  return (
    <div data-bleed className="@container relative flex w-full items-center justify-center gap-5 py-14">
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
          <p className="text-[22px] leading-tight font-semibold tracking-[-0.03em]">Local IoT Security</p>
          <p className="mt-1 text-[11px] font-medium opacity-60">0.983 ROC-AUC · no cloud</p>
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
  )
}

/** Select: pick a certification, verify it. */
export function CertDemo() {
  const [value, setValue] = useState<string | null>(null)
  const cert = CERTIFICATIONS.find((c) => c.name === value)
  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-5">
      <GlassSelect
        label="Certification"
        placeholder="Choose a credential"
        options={CERTIFICATIONS.map((c) => ({ value: c.name, label: c.name.replace(/ \(.*\)/, '') }))}
        value={value}
        onValueChange={setValue}
        className="w-full"
      />
      <p className={`min-h-10 text-center text-sm text-neutral-600 transition-opacity duration-300 dark:text-neutral-400 ${cert ? 'opacity-100' : 'opacity-0'}`}>
        {cert && (
          <>
            {cert.issuer} ·{' '}
            <a href={cert.href} target="_blank" rel="noreferrer" className="font-medium text-neutral-900 underline underline-offset-4 dark:text-white">
              Verify
            </a>
          </>
        )}
      </p>
    </div>
  )
}

/** Popover: what I am doing now, unfolding out of its button. */
export function NowDemo() {
  const followExperience = useRef(false)

  return (
    <GlassPopover
      onOpenChangeComplete={(open) => {
        if (open || !followExperience.current) return
        followExperience.current = false
        requestAnimationFrame(() => {
          navigate(NOW.href, { sync: true })
          document.getElementById(FIINNY_SECTION)?.focus({ preventScroll: true })
        })
      }}
    >
      <GlassPopoverTrigger>
        <span className="size-2 rounded-full bg-[#30d158]" />
        {NOW.label}
      </GlassPopoverTrigger>
      <GlassPopoverContent>
        <GlassPopoverTitle>{NOW.title}</GlassPopoverTitle>
        <GlassPopoverDescription>{NOW.where}</GlassPopoverDescription>
        <ul className="flex flex-col gap-1.5 px-1 pb-1 text-sm">
          {NOW.points.map((p) => (
            <li key={p} className="flex gap-2">
              <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-current opacity-50" />
              {p}
            </li>
          ))}
        </ul>
        <GlassPopoverClose onClick={() => { followExperience.current = true }}>
          Full experience
        </GlassPopoverClose>
      </GlassPopoverContent>
    </GlassPopover>
  )
}

/** Carousel: the gallery, bent at both ends. */
export function GalleryDemo({ count = 9 }: { count?: number }) {
  return (
    <div data-bleed className="flex w-full items-center justify-center py-6">
      <GlassCarousel aria-label="Gallery" interval={3000} defaultPage={2} slideSize="min(72cqw, 308px)">
        <GlassCarouselSlides bend>
          {GALLERY.slice(0, count).map((src, i) => (
            <GlassCarouselItem key={src}>
              <div className="aspect-square overflow-hidden rounded-[20px] bg-neutral-200 dark:bg-neutral-800">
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
  )
}

const LINKS = new Map<string, string>()
const item = (layer: string, value: string, label: string, href: string, description?: string, keywords?: string[]) => {
  LINKS.set(`${layer}:${value}`, href)
  return { value, label, description, keywords }
}

const LAYERS: GlassSearchLayer[] = [
  {
    value: 'pages',
    label: 'Pages',
    icon: <HugeiconsIcon icon={Folder01Icon} />,
    items: PAGES.map((p) => item('pages', p.slug, p.title, pathOf(p), p.description.split('.')[0])),
  },
  {
    value: 'research',
    label: 'Research',
    icon: <HugeiconsIcon icon={Shield01Icon} />,
    items: ADVISORIES.map((a) => item('research', a.id, a.id, a.link?.href ?? '/research', a.title, ['cve', 'vulnerability'])),
  },
  {
    value: 'projects',
    label: 'Projects',
    icon: <HugeiconsIcon icon={Briefcase01Icon} />,
    items: PROJECTS.map((p) => item('projects', p.name, p.name, '/projects#' + p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''), p.sub, p.tech)),
  },
  {
    value: 'writing',
    label: 'Writing',
    icon: <HugeiconsIcon icon={News01Icon} />,
    items: [
      ...ARTICLES.map((a) => item('writing', a.href, a.title, a.href, 'Article · Medium', ['article', 'blog'])),
      ...VIDEOS.map((v) => item('writing', v.href, v.title, v.href, 'Video · YouTube', ['video', 'android'])),
    ],
  },
]

/** Search: everything on the site, in layers that bud off the field. */
export function SearchDemo() {
  return (
    <GlassSearch
      label="Search the portfolio"
      placeholder="Search CVEs, projects, articles"
      layers={LAYERS}
      limit={3}
      className="w-full max-w-md"
      onAction={(it, layer) => open(LINKS.get(`${layer.value}:${it.value}`) ?? '/')}
    />
  )
}

/** Dropdown Menu: the résumé in every form. */
export function ResumeDemo() {
  return (
    <GlassDropdownMenu over="center">
      <GlassDropdownMenuTrigger className="h-12 px-6 text-[15px]">
        Resume
        <HugeiconsIcon icon={ChevronDownIcon} className="opacity-60" />
      </GlassDropdownMenuTrigger>
      <GlassDropdownMenuContent>
        <GlassDropdownMenuItem onClick={() => open(PERSON.cv)}>
          <HugeiconsIcon icon={Download01Icon} />
          Download CV
        </GlassDropdownMenuItem>
        <GlassDropdownMenuItem onClick={() => open('/Profile.pdf')}>
          <HugeiconsIcon icon={File01Icon} />
          LinkedIn profile (PDF)
        </GlassDropdownMenuItem>
        <GlassDropdownMenuSeparator />
        <GlassDropdownMenuItem onClick={() => navigate('/experience')}>
          <HugeiconsIcon icon={Briefcase01Icon} />
          Experience
        </GlassDropdownMenuItem>
        <GlassDropdownMenuItem onClick={() => navigate('/about')}>
          <HugeiconsIcon icon={UserIcon} />
          About me
        </GlassDropdownMenuItem>
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  )
}

/** Button Group: everywhere I am, as one body of glass. */
export function ConnectDemo() {
  return (
    <div className="@container flex w-full justify-center">
      <GlassButtonGroup aria-label="Elsewhere">
        <GlassButtonGroup className="bg-neutral-900 text-white">
          <GlassButtonGroupItem reveal="Email" onClick={() => open(`mailto:${PERSON.email}`)}>
            <HugeiconsIcon icon={Mail01Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="LinkedIn" className="@min-[440px]:[--glass-open:1]" onClick={() => open(PERSON.linkedin)}>
            <LinkedInMark />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="GitHub" className="@min-[440px]:[--glass-open:1]" onClick={() => open(PERSON.github)}>
            <GitHubMark />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup material="clear">
          <GlassButtonGroupItem reveal="X" onClick={() => open(PERSON.x)}>
            <XMark className="size-[15px]" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="Medium" onClick={() => open(PERSON.medium)}>
            <HugeiconsIcon icon={News01Icon} />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="YouTube" onClick={() => open(PERSON.youtube)}>
            <HugeiconsIcon icon={PlayIcon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </GlassButtonGroup>
    </div>
  )
}

/** Input + Toast: leave your email, and your mail app opens with a note to me. */
export function HelloDemo() {
  const [missing, setMissing] = useState(false)
  const [mismatch, setMismatch] = useState(false)
  const room = missing || mismatch
  const slot = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (slot.current) followGlass(slot.current)
  }, [room])
  return (
    <form
      className="flex w-full max-w-md flex-col gap-2 sm:flex-row sm:items-center"
      onSubmit={(event) => {
        event.preventDefault()
        const from = String(new FormData(event.currentTarget).get('email'))
        const body = encodeURIComponent(`Hi Vinay,\n\nI saw your portfolio and would like to talk.\n\nYou can reach me at ${from}.`)
        window.location.href = `mailto:${PERSON.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${body}`
        toaster('Opening your mail app', { description: `A note to ${PERSON.email} is ready to send.` })
      }}
    >
      <div className="relative min-w-0 sm:flex-1">
        <Field name="email" className="relative">
          <FieldLabel className="absolute bottom-full mb-2 px-4 text-sm font-medium text-neutral-900 dark:text-white">Your email</FieldLabel>
          <GlassInput size="lg" type="email" required autoComplete="email" placeholder="you@company.com" clearable={false} start={<HugeiconsIcon icon={Mail01Icon} />} className="w-full" />
          <div className="absolute inset-x-0 top-full mt-2">
            <GlassInputError match="valueMissing" onShownChange={setMissing}>
              Enter your email address.
            </GlassInputError>
            <GlassInputError match="typeMismatch" onShownChange={setMismatch}>
              Enter a valid email address.
            </GlassInputError>
          </div>
        </Field>
      </div>
      <div ref={slot} className={`max-sm:self-center transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${room ? 'max-sm:translate-y-11' : ''}`}>
        <GlassButton type="submit" size="lg" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          Say hello
        </GlassButton>
      </div>
    </form>
  )
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Action Button + Toast: the address, copied. */
export function CopyEmailDemo() {
  const [run, setRun] = useState(0)
  return (
    <GlassActionButton
      resetKey={run}
      size="lg"
      material="tinted"
      className="bg-[#0a6cff] text-white"
      pendingLabel="Copying"
      successLabel="Copied"
      onAction={async () => {
        await Promise.all([navigator.clipboard?.writeText(PERSON.email).catch(() => {}), wait(700)])
        toaster('Email copied', { description: PERSON.email })
        window.setTimeout(() => setRun((n) => n + 1), 2600)
      }}
    >
      Copy my email
    </GlassActionButton>
  )
}

// ── The grid ──

/** Mounts its demo only once it comes near the screen: a page of glass costs nothing until it is seen. */
function useNear<T extends Element>() {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && setNear(true), { rootMargin: '300px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [near])
  return [ref, near] as const
}

type TileProps = { title: string; signature: string; to: string; wide?: boolean; grid?: boolean | string; children: ReactNode }

/** One highlight: a live demo on the quiet stage, and under it its name, a line, and the way to the full story. */
export function Tile({ title, signature, to, wide = false, grid = false, children }: TileProps) {
  const [ref, near] = useNear<HTMLDivElement>()
  const external = !to.startsWith('/')
  const label = (
    <>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-[19px] leading-tight font-semibold tracking-[-0.02em] text-foreground">{title}</span>
        <span className="max-w-[40ch] text-body-sm leading-snug text-muted-foreground">{signature}</span>
      </span>
      <span
        aria-hidden
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-foreground/[0.06] text-foreground transition-[background-color,translate] duration-150 group-hover/link:bg-foreground/[0.11] motion-safe:group-hover/link:translate-x-0.5"
      >
        <HugeiconsIcon icon={ArrowRight02Icon} className="size-4" />
      </span>
    </>
  )
  const linkCls = 'group/link relative flex items-end justify-between gap-6 px-7 pt-4 pb-6'
  return (
    <article className={`group/tile @container relative flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-stage ${wide ? 'sm:col-span-2' : ''}`}>
      <div
        ref={ref}
        className={`flex w-full flex-1 items-center justify-center pt-16 pb-2 sm:pt-24 sm:pb-6 has-[[data-bleed]]:px-0! ${
          wide ? 'min-h-[320px] px-5 sm:min-h-[460px] sm:px-6' : 'min-h-[280px] px-5 sm:min-h-[420px] sm:px-6'
        }`}
      >
        {near && (grid ? <Grid className={typeof grid === 'string' ? grid : 'h-72'}>{children}</Grid> : children)}
      </div>
      {external ? (
        <a href={to} target={to.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={`Open: ${title}`} className={linkCls}>
          {label}
        </a>
      ) : (
        <Link to={to} aria-label={`Open: ${title}`} className={linkCls}>
          {label}
        </Link>
      )}
    </article>
  )
}

/** The landing page's record: every highlight, two by two, with the wide ones on rows of their own. */
export function Showcase() {
  return (
    <div className="grid grid-flow-dense gap-3 sm:grid-cols-2">
      <Tile wide grid="h-[22rem]" title="CVE-2025-61148" signature="A critical zero-day in a city-wide university ERP. 150+ institutions protected." to="/research">
        <CveDemo />
      </Tile>
      <Tile title="Impact" signature="Two published CVEs, 100+ organizations secured." to="/about#in-numbers">
        <ImpactDemo />
      </Tile>
      <Tile title="Hall of Fame" signature="NASA, WHO, Harvard and more acknowledged my disclosures." to="/research#halls-of-fame">
        <FameDemo />
      </Tile>
      <Tile wide title="SENTINEL" signature="Agentic AI IoT security on a Raspberry Pi 5. My final year project." to="/projects">
        <ProjectsDemo />
      </Tile>
      <Tile grid="h-80" title="Certifications" signature="APIsec, CNSP, Hackviser, Google. Each one verifiable." to="/experience#certifications">
        <CertDemo />
      </Tile>
      <Tile grid title="Currently" signature="Building secure payments and fulfillment systems at Fiinny." to={NOW.href}>
        <NowDemo />
      </Tile>
      <Tile wide title="Gallery" signature="Hackathons, team wins and prize distributions." to="/media">
        <GalleryDemo />
      </Tile>
      <Tile grid="h-[26rem]" title="Find anything" signature="CVEs, projects, articles and videos, in one field." to="/media#articles">
        <SearchDemo />
      </Tile>
      <Tile grid title="Resume" signature="My CV and LinkedIn profile, a press away." to={PERSON.cv}>
        <ResumeDemo />
      </Tile>
      <Tile grid title="Connect" signature="LinkedIn, GitHub, X, Medium, YouTube, or straight to my inbox." to={PERSON.linkedin}>
        <ConnectDemo />
      </Tile>
      <Tile grid title="Copy my email" signature={PERSON.email} to={`mailto:${PERSON.email}`}>
        <CopyEmailDemo />
      </Tile>
      <Tile wide grid="h-80" title="Say hello" signature="Leave your email and your mail app opens with a note to me." to={`mailto:${PERSON.email}`}>
        <HelloDemo />
      </Tile>
    </div>
  )
}
