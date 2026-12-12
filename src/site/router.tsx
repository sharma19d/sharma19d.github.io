import { useSyncExternalStore, type ComponentPropsWithRef, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'

// A small client router: the site is a handful of static pages, so history and one listener
// are enough. GitHub Pages serves 404.html (a copy of the app) for deep links.

const listeners = new Set<() => void>()
const read = () => location.pathname.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '') || '/'

if (typeof window !== 'undefined') window.addEventListener('popstate', () => listeners.forEach((l) => l()))

export function usePath() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
    () => '/',
  )
}

/** Goes to `to`. `sync` renders the new page before returning (inside a view transition). */
export function navigate(to: string, { sync = false }: { sync?: boolean } = {}) {
  const [path, hash] = to.split('#')
  if (path === read() && hash) {
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    history.replaceState(null, '', to)
    return
  }
  history.pushState(null, '', to)
  const run = () => listeners.forEach((l) => l())
  if (sync) flushSync(run)
  else run()
  if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
  else window.scrollTo(0, 0)
}

export function Link({ to, onClick, ...rest }: { to: string } & Omit<ComponentPropsWithRef<'a'>, 'href'>) {
  const current = usePath() === to
  return (
    <a
      href={to}
      aria-current={current ? 'page' : undefined}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    />
  )
}
