import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, type CSSProperties } from 'react'

import { GlassSlideToConfirm } from '@/components/liquid-glass'
import { SWEEP, pullPage, sweepFrom, sweepPage, type SweepFrom } from '@/components/liquid-glass/glass-sweep'

import { FrameSection, column } from './chrome'
import { CodeBlock, ContactCommand } from './code'
import { HERO, LANDING, PAGES, STATS, WHOAMI, pathOf } from './content'
import { Link, navigate } from './router'
import { ENTERED_KEY } from './theme'

/** The landing page's turn, as on the reference: a ring of the kit's own colours opens from where
 *  the slide ended, and the slide goes in with the page. */
const LANDING_TURN = {
  from: 'center' as SweepFrom,
  colors: null as readonly string[] | null,
  tune: { edge: 30, tones: 0.15, linger: 0.3, sink: 1, beat: 380 },
}

/** Entrance delay (and, for blocks, a shorter rise than the 20% the h1 uses). */
const at = (d: number, rise?: string) => ({ '--d': `${d}s`, ...(rise ? { '--rise': rise } : {}) }) as CSSProperties

const h2 = 'font-display text-[32px] leading-[1.06] tracking-[-0.01em] text-balance text-foreground sm:text-[48px]'

const FIRST = '/about'

export function Home() {
  // The slide is the page's one call to action. The page leans in towards it as it is pulled;
  // then the check shows, a ring of colour opens from where the slide ended, and the portfolio is
  // there behind it.
  const slide = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const pill = slide.current?.querySelector('[role="slider"]')
    if (pill) return pullPage(pill, LANDING_TURN.from)
  }, [])
  const open = async () => {
    const pill = slide.current?.querySelector('[role="slider"]')
    if (pill) {
      const work = new Promise((leaned) => window.setTimeout(leaned, SWEEP.gather))
      if (sweepPage({ ...sweepFrom(pill, LANDING_TURN.from), under: null, colors: LANDING_TURN.colors, tune: LANDING_TURN.tune, work, change: () => navigate(FIRST, { sync: true }) }))
        return work
    }
    // No sweep (reduced motion, no WebGL, no view transitions): the check shows for a beat, and the page turns.
    window.setTimeout(() => navigate(FIRST), 520)
  }

  // The entrance plays once per session.
  useEffect(() => {
    const id = window.setTimeout(() => {
      document.documentElement.setAttribute('data-entered', '')
      try {
        sessionStorage.setItem(ENTERED_KEY, '1')
      } catch {}
    }, 2800)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <main className="-mt-16">
      {/* ── Hero: one promise, then the glass ── */}
      <section className="relative overflow-hidden">
        <div className={`${column} bg-background`}>
          <div className="relative flex min-h-[max(560px,calc(100svh-var(--band,0px)))] flex-col items-center justify-center px-4 pt-28 pb-20 text-center sm:px-5 sm:pt-32 sm:pb-24">
            <h1 className="font-display text-[46px] leading-[1.0] tracking-[-0.015em] text-balance text-foreground sm:text-[clamp(46px,9vw,128px)] sm:whitespace-nowrap">
              <span className="enter -m-6 block p-6" style={at(0.4)}>
                {HERO.line}
              </span>
            </h1>
            <p className="enter mt-6 max-w-[40ch] text-lead leading-relaxed text-balance text-muted-foreground sm:text-[19px]" style={at(0.6, '12px')}>
              {HERO.subtitle}
            </p>
            <div ref={slide} className="enter mt-12 flex w-full justify-center" style={at(0.75, '12px')}>
              <div data-sweep-keep="" className="-mx-20 -mt-12 -mb-28 box-content w-full max-w-sm rounded-[80px] px-20 pt-12 pb-28">
                <GlassSlideToConfirm size="xl" fill={false} pendingLabel={HERO.opening} successLabel={HERO.opening} onConfirm={open}>
                  {HERO.slide}
                </GlassSlideToConfirm>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── The pages as a line of names ── */}
      <FrameSection inner="px-6 pt-24 pb-32 sm:pt-28 md:pb-40">
        <p className="mx-auto max-w-[30ch] text-center font-display text-[26px] leading-[1.18] tracking-[-0.01em] text-balance sm:text-[36px]">
          <span className="text-foreground">{LANDING.set.title}</span> <span className="text-muted-foreground">{LANDING.set.description}</span>
        </p>
        <ul className="mx-auto mt-10 flex max-w-[52rem] flex-wrap justify-center gap-x-5 gap-y-2 text-body text-muted-foreground">
          {PAGES.map((page) => (
            <li key={page.slug}>
              <Link to={pathOf(page)} className="transition-colors duration-150 hover:text-foreground">
                {page.title}
              </Link>
            </li>
          ))}
          <li>
            <a href="/assets/ressume/Vinay_Sharma_Resume.pdf" download className="group inline-flex items-center gap-1 text-foreground">
              Download CV
              <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden className="size-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5" />
            </a>
          </li>
        </ul>
      </FrameSection>

      {/* ── Facts: three numbers and a lot of air ── */}
      <FrameSection inner="px-6 py-28 sm:px-10 md:py-40">
        <h2 className={`${h2} mx-auto max-w-[20ch] text-center`}>{LANDING.facts.title}</h2>
        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8">
          {[STATS[0], STATS[2], STATS[3]].map((item, n) => (
            <div key={item.fig} className="flex flex-col items-center text-center">
              <p className="font-mono text-caption text-muted-foreground">Fig 0.{n + 1}</p>
              <p className="mt-6 text-[64px] leading-none font-semibold tracking-[-0.05em] text-foreground tabular-nums sm:text-[80px]">{item.stat}</p>
              <p className="mt-4 text-lead font-medium tracking-[-0.01em] text-foreground">{item.title}</p>
              <p className="mt-3 max-w-[32ch] text-body leading-relaxed text-pretty text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </FrameSection>

      {/* ── Contact: an inset panel whose colour rises out of the page ── */}
      <FrameSection id="start" className="scroll-mt-14" inner="p-2 sm:p-3">
        <div className="rounded-[28px] bg-[linear-gradient(to_bottom,var(--background),var(--muted)_420px)] px-6 pt-24 pb-14 sm:px-12 md:pt-32 md:pb-16">
          <div className="mx-auto flex max-w-[34rem] flex-col items-center gap-4 text-center">
            <h2 className={h2}>{LANDING.contact.title}</h2>
            <p className="max-w-[46ch] text-lead text-pretty text-muted-foreground">{LANDING.contact.description}</p>
          </div>
          <div className="mx-auto mt-14 grid max-w-[1040px] gap-5 md:grid-cols-[5fr_6fr] md:items-start">
            <div className="flex min-w-0 flex-col gap-5">
              <ContactCommand />
              <p className="px-1 text-body-sm leading-relaxed text-muted-foreground">
                Prefer to read first? Start with my published research.{' '}
                <Link to="/advisories" className="text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground">
                  Security advisories
                </Link>
              </p>
            </div>
            <CodeBlock code={WHOAMI} title="whoami.ts" className="min-w-0" />
          </div>
        </div>
      </FrameSection>
    </main>
  )
}
