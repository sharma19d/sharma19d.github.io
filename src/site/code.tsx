import { HugeiconsIcon } from '@hugeicons/react'
import { CheckIcon, CopyIcon } from '@hugeicons/core-free-icons'
import { useState, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

// One pass over the source: comments, strings, JSX tag names, attributes, keywords.
const TSX = new RegExp(
  [
    String.raw`(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/)`,
    String.raw`(?<string>'[^'\n]*'|"[^"\n]*"|\`[^\`]*\`)`,
    String.raw`(?<=<\/?)(?<tag>[A-Za-z][\w.]*)`,
    String.raw`(?<attr>\b[a-zA-Z][\w-]*)(?=[=:] ?[{"'\[])`,
    String.raw`\b(?<keyword>import|from|export|const|let|function|return|type|default|true|false|null|undefined|new)\b`,
  ].join('|'),
  'g',
)

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of code.matchAll(TSX)) {
    const kind = Object.entries(m.groups ?? {}).find(([, v]) => v !== undefined)?.[0]
    if (!kind || m.index === undefined) continue
    if (m.index > last) out.push(code.slice(last, m.index))
    out.push(
      <span key={m.index} className={`tok-${kind}`}>
        {m[0]}
      </span>,
    )
    last = m.index + m[0].length
  }
  out.push(code.slice(last))
  return out
}

export function CopyButton({ text, className = '' }: { text: string; className?: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return
    }
    setDone(true)
    setTimeout(() => setDone(false), 1400)
  }
  return (
    <>
      <Button variant="ghost" size="icon-sm" onClick={copy} aria-label="Copy" className={className}>
        <span aria-hidden className="icon-swap">
          <HugeiconsIcon icon={CopyIcon} data-shown={!done} className="size-3.5" />
          <HugeiconsIcon icon={CheckIcon} data-shown={done} className="size-3.5" />
        </span>
      </Button>
      <span role="status" className="sr-only">
        {done ? 'Copied' : ''}
      </span>
    </>
  )
}

export function CodeBlock({ code, title, className = '' }: { code: string; title?: string; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-xl border border-border bg-code', className)}>
      {title && (
        <div className="flex h-10 items-center justify-between border-b border-border pr-1.5 pl-4">
          <span className="font-mono text-caption text-muted-foreground">{title}</span>
          <CopyButton text={code} />
        </div>
      )}
      <pre className="max-h-[520px] overflow-auto px-4 py-3.5 font-mono text-ui leading-[1.7] text-foreground">
        <code>{highlight(code)}</code>
      </pre>
    </div>
  )
}

/** Ways to reach me, as a terminal with tabs: the reference's install command, re-pointed. */
const WAYS = [
  { key: 'email', command: 'mail', value: 'vinayyssharma17@gmail.com' },
  { key: 'linkedin', command: 'open', value: 'https://linkedin.com/in/vinay19d/' },
  { key: 'github', command: 'open', value: 'https://github.com/sharma19d' },
  { key: 'medium', command: 'open', value: 'https://medium.com/@Charon19d' },
]

export function ContactCommand({ className = '' }: { className?: string }) {
  const [way, setWay] = useState('email')
  const current = WAYS.find((w) => w.key === way)!
  return (
    <Tabs value={way} onValueChange={setWay} className={cn('min-w-0 overflow-hidden rounded-xl border border-border bg-code', className)}>
      <div className="flex h-10 items-center gap-1 border-b border-border pr-1.5 pl-2">
        <TabsList aria-label="Contact">
          {WAYS.map((w) => (
            <TabsTrigger key={w.key} value={w.key} className="px-2 font-mono text-caption data-[state=active]:font-normal">
              {w.key}
            </TabsTrigger>
          ))}
        </TabsList>
        <CopyButton text={current.value} className="ml-auto" />
      </div>
      {WAYS.map((w) => (
        <TabsContent key={w.key} value={w.key} className="flex min-w-0 items-baseline gap-3 px-4 py-3">
          <span aria-hidden="true" className="font-mono text-ui text-muted-foreground select-none">
            $
          </span>
          <a
            href={w.key === 'email' ? `mailto:${w.value}` : w.value}
            target={w.key === 'email' ? undefined : '_blank'}
            rel="noreferrer"
            className="min-w-0 flex-1 font-mono text-ui whitespace-pre-wrap text-foreground [overflow-wrap:anywhere] hover:underline"
          >
            {w.command} {w.value}
          </a>
        </TabsContent>
      ))}
    </Tabs>
  )
}
