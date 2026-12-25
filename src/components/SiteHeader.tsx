import { useEffect, useId, useState } from 'react'
import { Wordmark } from './RaptorMark'

const NAV = [
  { index: '01', href: '#mission', label: 'Mission' },
  { index: '02', href: '#stack', label: 'Stack' },
  { index: '03', href: '#architecture', label: 'Architecture' },
  { index: '04', href: '#contact', label: 'Inquiries' },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-obsidian/92 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:border focus:border-emerald-core focus:bg-midnight focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="rounded-xs" aria-label="Forager Aeronautics home">
          <Wordmark compact />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-baseline gap-2 font-mono text-[11px] tracking-[0.2em] text-platinum/75 uppercase transition-colors hover:text-white"
            >
              <span className="text-emerald-bright/70 transition-colors group-hover:text-emerald-bright">
                {item.index}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <span className="inline-flex items-center gap-2 border border-white/[0.08] bg-midnight px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-core" aria-hidden="true" />
            Program · R&amp;D
          </span>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] bg-midnight text-platinum md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span aria-hidden="true" className="flex w-4 flex-col gap-1.5">
            <span
              className={`h-px bg-current transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span className={`h-px bg-current transition ${open ? 'opacity-0' : ''}`} />
            <span
              className={`h-px bg-current transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id={menuId}
          className="border-t border-white/[0.08] bg-midnight px-5 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="divide-y divide-white/[0.06]">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex items-center justify-between py-3.5 font-mono text-xs tracking-[0.22em] text-platinum uppercase"
                  onClick={() => setOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="text-emerald-bright/80">[{item.index}]</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center gap-2 border-t border-white/[0.08] pt-3 font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-core" aria-hidden="true" />
            Program Status · R&amp;D In Development
          </div>
        </nav>
      ) : null}
    </header>
  )
}
