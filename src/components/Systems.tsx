const SYSTEMS = [
  {
    index: '01',
    title: 'Autonomous Hybrid VTOL Aircraft',
    summary:
      'Vertical takeoff and landing paired with efficient fixed-wing cruise for extended-range point-to-point medical cargo delivery and resilient coastal operations.',
    points: [
      'Vertical lift for constrained departure and arrival sites',
      'Fixed-wing cruise after transition for range and efficiency',
      'Autonomous flight architecture for repeatable medical cargo routes',
    ],
  },
  {
    index: '02',
    title: 'BloomDock Unattended Ground Hubs',
    summary:
      'Automated landing, precision guidance, cold-chain payload handoff, and hyper-local terminal-area micro-weather sensing nodes.',
    points: [
      'Automated landing and precision guidance at the dock',
      'Cold-chain payload handoff for temperature-sensitive cargo',
      'Hyper-local terminal-area micro-weather sensing',
    ],
  },
] as const

export function Systems() {
  return (
    <section id="systems" className="border-b border-white/8" aria-labelledby="systems-heading">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <p className="font-mono text-[11px] tracking-[0.28em] text-brass uppercase">
          Core systems
        </p>
        <h2
          id="systems-heading"
          className="mt-4 max-w-3xl font-display text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl"
        >
          Aircraft and dock, designed as one logistics architecture.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-platinum/75">
          The aircraft provides vertical access and efficient cruise. BloomDock
          provides the unattended ground interface, payload handoff, and
          terminal-area weather awareness required for dependable recovery.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {SYSTEMS.map((system) => (
            <article
              key={system.index}
              className="flex h-full flex-col border border-white/10 bg-navy/80 p-7 sm:p-8"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-mono text-[11px] tracking-[0.24em] text-brass uppercase">
                  System {system.index}
                </p>
                <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white">
                {system.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-platinum/80">{system.summary}</p>
              <ul className="mt-8 space-y-3">
                {system.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-platinum/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-instrument" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
