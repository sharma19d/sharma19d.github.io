import { useState } from 'react'

import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

import { LETTERS } from './content'

// The three letters of appreciation, fanned like cards on a desk: NASA in front, Leiden and LG
// behind it. A press lifts one into a pane of frosted glass that rises over the page.
const ORDER = [0, 2, 1] // left, front, right: Leiden, NASA, LG
const POSE = [
  'z-0 -rotate-[8deg] translate-x-[38%] translate-y-2 group-hover/letters:-rotate-[12deg] group-hover/letters:translate-x-[18%]',
  'z-10 -translate-y-1 group-hover/letters:-translate-y-3',
  'z-0 rotate-[8deg] -translate-x-[38%] translate-y-2 group-hover/letters:rotate-[12deg] group-hover/letters:-translate-x-[18%]',
]

export function LetterStack() {
  const [shown, setShown] = useState<number | null>(null)
  const letter = shown === null ? null : LETTERS[shown]
  return (
    <>
      <div className="group/letters flex items-end justify-center" aria-label="Letters of appreciation">
        {ORDER.map((i, k) => (
          <button
            key={LETTERS[i].org}
            type="button"
            onClick={() => setShown(i)}
            aria-label={`Open the letter from ${LETTERS[i].org}`}
            className={`press relative w-[84px] shrink-0 cursor-pointer overflow-hidden rounded-[10px] border border-border bg-surface p-1 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.25)] transition-[translate,rotate,scale] duration-500 ease-(--ease-out) hover:z-20 hover:scale-105 sm:w-[104px] ${POSE[k]}`}
          >
            <img src={LETTERS[i].src} alt="" className="aspect-[3/4] w-full rounded-[7px] object-cover object-top" draggable={false} />
          </button>
        ))}
      </div>
      <GlassDialog open={shown !== null} onOpenChange={(o) => !o && setShown(null)}>
        <GlassDialogContent className="w-[min(36rem,calc(100vw-2rem))]">
          {letter && (
            <>
              <GlassDialogTitle>{letter.org}</GlassDialogTitle>
              <GlassDialogDescription>{letter.title}</GlassDialogDescription>
              <img src={letter.src} alt={letter.title} className="max-h-[62vh] w-full rounded-2xl object-contain" />
              <GlassDialogFooter>
                <GlassDialogClose>Close</GlassDialogClose>
                <GlassDialogClose variant="solid" onClick={() => window.open(letter.src, '_blank', 'noopener')}>
                  Open full size
                </GlassDialogClose>
              </GlassDialogFooter>
            </>
          )}
        </GlassDialogContent>
      </GlassDialog>
    </>
  )
}
