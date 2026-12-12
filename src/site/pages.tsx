import { HugeiconsIcon } from '@hugeicons/react'
import { Activity01Icon, ApiIcon, ArrowRight02Icon, ArrowUpRight01Icon, Award01Icon, Bug01Icon, Download01Icon, NetworkIcon, PlayIcon, Shield01Icon } from '@hugeicons/core-free-icons'
import { useEffect, useState, type ReactNode } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { Badge } from '@/components/ui/badge'

import { GitHubMark, Inline, LinkedInMark, XMark } from './chrome'
import { Link } from './router'
import {
  ABOUT,
  ADVISORIES,
  ARSENAL,
  EDUCATION,
  ARTICLES,
  CERTIFICATIONS,
  EXPERIENCE,
  GALLERY,
  HALL_OF_FAME,
  LETTERS,
  FIINNY_SECTION,
  ORGS,
  PERSON,
  PROJECTS,
  STATS,
  TOOLS,
  VIDEOS,
  pageBySlug, advisoryAnchor } from './content'
import { Action, DocArticle, H2, P, Preview } from './doc-page'
import { CertDemo, CveDemo, FameDemo, GalleryDemo, Grid, ImpactDemo, NowDemo, ProjectsDemo, SearchDemo } from './showcase'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const linkCls = 'group inline-flex items-center gap-1 text-ui font-medium text-foreground'
const Arrow = () => (
  <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-3.5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5" />
)
const card = 'rounded-xl border border-border bg-background p-5'
const company = (c: string) => c.replace(/ \(.*\)/, '')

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

const CvAction = () => (
  <Action href={PERSON.cv} download icon={<HugeiconsIcon icon={Download01Icon} aria-hidden />}>
    Download CV
  </Action>
)

function Letters() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {LETTERS.map((l) => (
        <a key={l.org} href={l.src} {...ext} className="press group flex flex-col gap-2 rounded-xl border border-border bg-background p-2 hover:bg-muted">
          <img src={l.src} alt={l.title} className="aspect-[3/4] w-full rounded-lg object-cover object-top" />
          <span className="px-1 pb-1 text-caption text-muted-foreground group-hover:text-foreground">{l.org}</span>
        </a>
      ))}
    </div>
  )
}

// ── About: profile, toolkit, numbers, letters ──

const toolIcons = { postman: ApiIcon, nmap: NetworkIcon, wireshark: Activity01Icon }

export function AboutPage() {
  return (
    <DocArticle
      page={pageBySlug('about')!}
      toc={['Profile', 'Education', 'Toolkit', 'Skills', 'In numbers', 'Letters of appreciation']}
      actions={
        <>
          <CvAction />
          <Action href={PERSON.linkedin} icon={<LinkedInMark className="size-3.5" />}>
            LinkedIn
          </Action>
          <Action href={PERSON.github} icon={<GitHubMark className="size-3.5" />}>
            GitHub
          </Action>
          <Action href={PERSON.x} icon={<XMark className="size-3" />}>
            X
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
        <img
          src={PERSON.photo}
          alt={PERSON.name}
          width={1200}
          height={900}
          className="h-auto w-full max-w-64 shrink-0 rounded-2xl border border-border bg-muted object-cover sm:aspect-square sm:w-40 sm:object-[46%_center]"
        />
        <div className="flex flex-col gap-4">
          {ABOUT.slice(1).map((p) => (
            <P key={p}>
              <Inline text={p} />
            </P>
          ))}
        </div>
      </div>
      <H2>Education</H2>
      <div className="flex flex-col gap-1 rounded-xl border border-border p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-body font-medium text-foreground">{EDUCATION.school}</p>
          <p className="font-mono text-caption text-faint">{EDUCATION.date}</p>
        </div>
        <p className="text-body-sm text-muted-foreground">
          {EDUCATION.degree} · {EDUCATION.grade} · {EDUCATION.where}
        </p>
      </div>
      <H2>Toolkit</H2>
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-background">
        {TOOLS.map((t) => (
          <li key={t.id} className="flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-muted/60 sm:px-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted">
              {'src' in t ? (
                <img src={t.src} alt="" className="size-6 object-contain" />
              ) : (
                <HugeiconsIcon icon={toolIcons[t.id]} aria-hidden className="size-5 text-muted-foreground" />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-body-sm font-medium text-foreground">{t.name}</p>
              <p className="text-ui leading-relaxed text-muted-foreground">{t.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <H2>Skills</H2>
      <P>Tools and practices used to find, validate and remediate security risks.</P>
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
        {ARSENAL.map((g) => (
          <div key={g.title} className="flex flex-col gap-3 bg-background p-5">
            <p className="text-ui font-medium text-foreground">{g.title}</p>
            <Tags items={g.items} />
          </div>
        ))}
      </div>
      <H2>In numbers</H2>
      <Preview name="impact.tsx">
        <ImpactDemo />
      </Preview>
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
      <ul className="-mr-px -mb-px grid grid-cols-2 overflow-hidden rounded-xl border border-border sm:grid-cols-4">
        {ORGS.map((o) => (
          <li key={o.name} className="border-r border-b border-border">
            <Link to="/research#halls-of-fame" aria-label={`${o.name}: halls of fame`} className="flex h-24 items-center justify-center px-4 transition-colors hover:bg-muted/60">
              <img src={o.src} alt={o.name} className="max-h-10 max-w-[110px] object-contain dark:invert-[0.9] dark:hue-rotate-180" />
            </Link>
          </li>
        ))}
      </ul>
      <H2>Letters of appreciation</H2>
      <P>Letters received after responsible disclosures.</P>
      <Letters />
    </DocArticle>
  )
}

// ── Research: CVEs, vendor credits, halls of fame ──

export function ResearchPage() {
  const cves = ADVISORIES.filter((a) => a.id.startsWith('CVE'))
  const credits = ADVISORIES.filter((a) => !a.id.startsWith('CVE'))
  const item = (a: (typeof ADVISORIES)[number]) => (
    <div key={a.id} id={advisoryAnchor(a.id)} className={`${card} flex scroll-mt-24 flex-col gap-3`}>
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
    <DocArticle page={pageBySlug('research')!} toc={['Published CVEs', 'Vendor credits', 'Halls of fame']}>
      <Preview name="cve-2025-61148.tsx">
        <Grid className="h-[22rem]">
          <CveDemo />
        </Grid>
      </Preview>
      <H2>Published CVEs</H2>
      <div className="grid gap-3">{cves.map(item)}</div>
      <H2>Vendor credits</H2>
      <div className="grid gap-3 sm:grid-cols-2">{credits.map(item)}</div>
      <H2>Halls of fame</H2>
      <P>Responsible disclosures acknowledged by universities, global brands and public institutions.</P>
      <Preview name="hall-of-fame.tsx">
        <FameDemo />
      </Preview>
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
      <Letters />
    </DocArticle>
  )
}

// ── Projects ──

export function ProjectsPage() {
  return (
    <DocArticle
      page={pageBySlug('projects')!}
      toc={PROJECTS.map((p) => p.name)}
      actions={
        <Action href={PERSON.github} icon={<GitHubMark className="size-3.5" />}>
          Source on GitHub
        </Action>
      }
    >
      <Preview name="sentinel.tsx" stage="px-0! py-0!">
        <ProjectsDemo />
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
          {p.links && (
            <p className="flex flex-wrap gap-x-5 gap-y-2 text-ui">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-foreground">
                  {l.label} ↗
                </a>
              ))}
            </p>
          )}
        </section>
      ))}
    </DocArticle>
  )
}

// ── Experience: roles and certifications ──

export function ExperiencePage() {
  useEffect(() => {
    if (window.location.hash === `#${FIINNY_SECTION}`) document.getElementById(FIINNY_SECTION)?.scrollIntoView()
  }, [])

  return (
    <DocArticle page={pageBySlug('experience')!} toc={[...EXPERIENCE.map((e) => company(e.company)), 'Certifications']} actions={<CvAction />}>
      <Preview name="currently.tsx">
        <Grid className="h-[24rem]">
          <NowDemo />
        </Grid>
      </Preview>
      {EXPERIENCE.map((e) => (
        <section key={e.role} className="flex flex-col gap-3">
          <H2 tabIndex={'work' in e ? -1 : undefined}>{company(e.company)}</H2>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-body font-medium text-foreground">{e.role}</p>
            <p className="font-mono text-caption text-faint">{e.date}</p>
          </div>
          <p className="text-body-sm text-muted-foreground">{e.company}</p>
          {'work' in e ? (
            <>
              <P>{e.summary}</P>
              <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                {e.work.map(({ title, detail }, index) => (
                  <div key={title} className={`flex flex-col gap-2 bg-background p-5 ${index === e.work.length - 1 ? 'sm:col-span-2' : ''}`}>
                    <h3 className="text-body-sm font-medium text-foreground">{title}</h3>
                    <p className="text-body-sm leading-relaxed text-muted-foreground">{detail}</p>
                  </div>
                ))}
              </div>
              <Tags items={e.stack} />
            </>
          ) : (
            <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-muted-foreground marker:text-border-strong">
              {e.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <H2>Certifications</H2>
      <Preview name="verify.tsx">
        <Grid className="h-80">
          <CertDemo />
        </Grid>
      </Preview>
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

// ── Media: gallery, videos, articles ──

function Section({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-3">{children}</div>
}

export function MediaPage() {
  const [all, setAll] = useState(false)
  const photos = all ? GALLERY : GALLERY.slice(0, 9)
  return (
    <DocArticle
      page={pageBySlug('media')!}
      toc={['Gallery', 'Videos', 'Articles']}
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
      <Preview name="find.tsx">
        <Grid className="h-[26rem]">
          <SearchDemo />
        </Grid>
      </Preview>
      <H2>Gallery</H2>
      <Preview name="gallery.tsx" stage="px-0! py-0!">
        <GalleryDemo />
      </Preview>
      <Section>
        <div className="columns-2 gap-3 sm:columns-3">
          {photos.map((src, i) => (
            <a key={src} href={src} {...ext} className="mb-3 block overflow-hidden rounded-xl border border-border bg-muted">
              <img loading="lazy" src={src} alt={`Gallery photo ${i + 1}`} className="photo w-full motion-safe:hover:scale-[1.03]" />
            </a>
          ))}
        </div>
        {!all && (
          <button type="button" onClick={() => setAll(true)} className="press mx-auto h-9 cursor-pointer rounded-full border border-border px-4 text-ui text-muted-foreground hover:bg-muted hover:text-foreground">
            Show all {GALLERY.length} photos
          </button>
        )}
      </Section>
      <H2>Videos</H2>
      <div className="grid gap-3 sm:grid-cols-2">
        {VIDEOS.map((v) => (
          <a key={v.href} href={v.href} {...ext} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors hover:bg-muted">
            <img loading="lazy" src={v.thumb} alt={v.title} className="aspect-video w-full bg-muted object-cover" />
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
