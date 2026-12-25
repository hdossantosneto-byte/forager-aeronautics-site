import { RaptorMark } from './RaptorMark'
import { TopographicBackdrop } from './TopographicBackdrop'

const STACK_TAGS = [
  { code: '/0.1', label: 'Aircraft' },
  { code: '/0.2', label: 'BloomDock' },
  { code: '/0.3', label: 'Weather' },
  { code: '/0.4', label: 'Software' },
] as const

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-white/[0.08] bg-obsidian"
      aria-labelledby="hero-heading"
    >
      <div className="coastal-atmosphere pointer-events-none absolute inset-0" />
      <div className="architectural-grid pointer-events-none absolute inset-0" />
      <TopographicBackdrop variant="hero" className="absolute inset-0 h-full w-full" />

      <div className="relative mx-auto max-w-7xl px-5 pt-14 pb-16 sm:px-8 lg:pt-20 lg:pb-24">
        {/* Top telemetry status bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/[0.08] pb-5 font-mono text-[11px] tracking-[0.22em] text-titanium uppercase">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-emerald-bright">●</span>
            <span className="text-platinum/90">Florida Aerospace R&amp;D</span>
            <span className="text-white/20" aria-hidden="true">
              /
            </span>
            <span>Lighthouse Point, FL</span>
          </p>
          <p className="text-brass">Autonomous Medical Aviation</p>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:gap-16">
          <div>
            <h1
              id="hero-heading"
              className="font-display text-4xl leading-[0.98] font-semibold tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.65rem]"
            >
              Forager Aeronautics
            </h1>

            <p className="mt-7 max-w-2xl font-display text-xl leading-[1.35] font-medium tracking-[-0.015em] text-platinum sm:text-2xl">
              Autonomous hybrid VTOL medical-delivery aircraft and BloomDock
              unattended ground hubs for weather-aware critical logistics.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-titanium">
              Point-to-point vertical-lift aviation engineered for coastal and
              underserved healthcare corridors, pairing runway-independent
              flight with terminal-area sensing at the dock.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <a
                href="#stack"
                className="inline-flex items-center gap-3 border border-emerald-core bg-emerald-core px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.22em] text-obsidian uppercase transition-colors hover:border-emerald-bright hover:bg-emerald-bright"
              >
                <span>Explore Architecture</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center border border-white/[0.16] bg-midnight/80 px-6 py-3.5 font-mono text-[11px] tracking-[0.22em] text-platinum uppercase transition-colors hover:border-brass hover:text-brass"
              >
                Institutional Inquiries
              </a>
            </div>
          </div>

          {/* Architectural emblem frame */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative border border-white/[0.08] bg-midnight/85 p-6 sm:p-8">
              {/* Hairline corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t border-l border-emerald-core/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t border-r border-emerald-core/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b border-l border-brass/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b border-r border-brass/70"
              />

              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[10px] tracking-[0.22em] text-titanium uppercase">
                <span>FA-SYS · OVERVIEW</span>
                <span className="text-emerald-bright">R&amp;D STAGE</span>
              </div>

              <div className="relative my-6 flex items-center justify-center py-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-emerald-core/[0.07] blur-2xl"
                />
                <RaptorMark
                  className="relative mx-auto h-auto w-full max-w-[18.5rem] sm:max-w-[21rem]"
                  title="Forager Aeronautics Stealth Rescue Crest"
                />
              </div>

              <div className="grid grid-cols-2 gap-px border-t border-white/[0.08] bg-white/[0.08] pt-px sm:grid-cols-4">
                {STACK_TAGS.map((tag) => (
                  <div key={tag.code} className="bg-obsidian/90 px-3 py-2.5">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-emerald-bright">
                      {tag.code}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-platinum/80 uppercase">
                      {tag.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
