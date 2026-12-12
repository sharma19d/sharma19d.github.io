import { useEffect, useRef, type CSSProperties } from 'react'

import { GlassSlideToConfirm } from '@/components/liquid-glass'
import { SWEEP, pullPage, sweepFrom, sweepPage, type SweepFrom } from '@/components/liquid-glass/glass-sweep'

import { FrameSection, column } from './chrome'
import { CodeBlock, ContactCommand } from './code'
import { HERO, LANDING, WHOAMI } from './content'
import { LetterStack } from './letters'
import { Showcase } from './showcase'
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
          <div className="relative flex min-h-[max(640px,100svh)] flex-col items-center justify-center px-4 pt-28 pb-16 text-center sm:px-5 sm:pt-28 sm:pb-20">
            <div className="enter mb-8" style={at(0.2, '12px')}>
              <LetterStack />
              <p className="mt-4 font-mono text-caption text-faint">Letters of appreciation · NASA · LG · Leiden</p>
            </div>
            <h1 className="font-display text-[46px] leading-[1.0] tracking-[-0.015em] text-balance text-foreground sm:text-[clamp(46px,9vw,128px)] sm:whitespace-nowrap">
              <span className="enter -m-6 block p-6" style={at(0.4)}>
                {HERO.line}
              </span>
            </h1>
            <p className="enter mt-6 max-w-[40ch] text-lead leading-relaxed text-balance text-muted-foreground sm:text-[19px]" style={at(0.6, '12px')}>
              {HERO.subtitle}
            </p>
            <ul className="enter mt-6 flex max-w-[44rem] flex-wrap justify-center gap-2" style={at(0.68, '12px')}>
              {LANDING.proof.map((p) => {
                const cve = /CVE/.test(p)
                return (
                <li key={p}>
                  <Link
                    to={cve ? '/research#published-cves' : '/research#halls-of-fame'}
                    className="press inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-caption text-muted-foreground hover:text-foreground"
                  >
                    <span aria-hidden className={`size-1.5 rounded-full ${cve ? 'bg-kind-removed' : 'bg-kind-new'}`} />
                    <span className={p.startsWith('CVE-') ? 'font-mono' : ''}>{p}</span>
                  </Link>
                </li>
                )
              })}
            </ul>
            <div ref={slide} className="enter mt-10 flex w-full justify-center" style={at(0.8, '12px')}>
              <div data-sweep-keep="" className="-mx-20 -mt-12 -mb-28 box-content w-full max-w-sm rounded-[80px] px-20 pt-12 pb-28">
                <GlassSlideToConfirm size="xl" fill={false} pendingLabel={HERO.opening} successLabel={HERO.opening} onConfirm={open}>
                  {HERO.slide}
                </GlassSlideToConfirm>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── The record: every highlight live, in the reference's grid of tiles ── */}
      <FrameSection id="record" className="scroll-mt-14" inner="px-2 pt-24 pb-3 sm:px-3 sm:pt-28">
        <p className="mx-auto mb-14 max-w-[30ch] px-4 text-center font-display text-[26px] leading-[1.18] tracking-[-0.01em] text-balance sm:mb-20 sm:text-[36px]">
          <span className="text-foreground">{LANDING.set.title}</span> <span className="text-muted-foreground">{LANDING.set.description}</span>
        </p>
        <Showcase />
      </FrameSection>

      {/* ── Contact: an inset panel whose colour rises out of the page ── */}
      <FrameSection id="contact" className="scroll-mt-14" inner="p-2 sm:p-3">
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
                <Link to="/research" className="text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground">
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
