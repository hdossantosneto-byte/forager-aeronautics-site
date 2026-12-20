import { RaptorMark } from './RaptorMark'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-white/8"
      aria-labelledby="hero-heading"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-24">
        <div>
          <p className="font-mono text-[11px] tracking-[0.28em] text-brass uppercase">
            <span className="block sm:inline">Florida aerospace R&amp;D</span>
            <span className="hidden sm:inline"> · </span>
            <span className="mt-1 block whitespace-nowrap sm:mt-0 sm:inline">
              Lighthouse Point
            </span>
          </p>
          <h1
            id="hero-heading"
            className="mt-5 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.35rem]"
          >
            Forager Aeronautics
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-platinum sm:text-xl">
            Autonomous hybrid VTOL medical-delivery aircraft and BloomDock
            unattended ground hub infrastructure for reliable, weather-aware
            critical medical logistics.
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-platinum/75">
            Point-to-point vertical-lift aviation for coastal and underserved
            healthcare corridors, with terminal-area sensing at the dock.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#systems"
              className="inline-flex items-center justify-center bg-instrument px-5 py-3 font-mono text-[11px] tracking-[0.2em] text-white uppercase transition-colors hover:bg-clinical"
            >
              View systems
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center border border-brass/50 px-5 py-3 font-mono text-[11px] tracking-[0.2em] text-brass uppercase transition-colors hover:border-brass hover:text-white"
            >
              Institutional inquiries
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute inset-8 rounded-full bg-instrument/10 blur-3xl" />
          <RaptorMark
            className="relative mx-auto h-auto w-full max-w-[22rem] lg:max-w-[26rem]"
            title="Forager Aeronautics Stealth Rescue Crest"
          />
          <p className="mt-4 text-center font-mono text-[10px] tracking-[0.24em] text-platinum/50 uppercase">
            Aircraft · Dock · Terminal weather
          </p>
        </div>
      </div>
    </section>
  )
}
