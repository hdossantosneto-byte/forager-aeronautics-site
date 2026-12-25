const DESIGN_INTENT = [
  {
    code: '01.A',
    title: 'Vertical access',
    body: 'Takeoff and landing at constrained origins and destinations without a conventional runway.',
  },
  {
    code: '01.B',
    title: 'Efficient cruise',
    body: 'Fixed-wing flight after transition, enabling point-to-point medical cargo across meaningful coastal corridors.',
  },
  {
    code: '01.C',
    title: 'Unattended recovery',
    body: 'Ground hubs that guide the aircraft in, complete cold-chain payload handoff, and protect cargo at the terminal.',
  },
  {
    code: '01.D',
    title: 'Terminal weather discipline',
    body: 'Hyper-local micro-weather sensing at the dock to inform dispatch, approach, and hold decisions.',
  },
] as const

export function Mission() {
  return (
    <section
      id="mission"
      className="border-b border-white/[0.08] bg-midnight"
      aria-labelledby="mission-heading"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <p className="font-mono text-[11px] tracking-[0.26em] text-brass uppercase">
            <span className="text-emerald-bright">[01]</span> Mission &amp; Problem
          </p>
          <p className="font-mono text-[10px] tracking-[0.22em] text-titanium uppercase">
            Coastal &amp; Underserved Healthcare Corridors
          </p>
        </div>

        <h2
          id="mission-heading"
          className="mt-8 max-w-4xl font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-5xl"
        >
          Time-critical medical transport needs a dependable aviation system.
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div className="space-y-6 text-base leading-relaxed text-platinum/85 sm:text-[1.06rem]">
            <p>
              When medical cargo must move across water, weather, and congested
              ground routes, the constraint is reliability. Coastal and
              underserved healthcare corridors cannot depend on platforms built
              for recreation, short demonstration flights, or fair-weather hops.
            </p>
            <p>
              Hobbyist drones are not a logistics architecture. They lack the
              range discipline, payload handling, all-weather awareness, and
              ground infrastructure required for dependable medical delivery.
              Time-critical transport needs autonomous vertical-lift aviation
              that can depart constrained sites, cruise efficiently between
              points, and recover at a dock that knows the local weather.
            </p>
            <p className="border-l-2 border-emerald-core pl-5 text-white">
              Forager Aeronautics LLC is developing that integrated system: an
              autonomous hybrid VTOL medical-delivery aircraft paired with
              BloomDock unattended ground hubs.
            </p>
          </div>

          <aside className="border border-white/[0.08] bg-obsidian">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <p className="font-mono text-[11px] tracking-[0.24em] text-brass uppercase">
                Design Intent
              </p>
              <span className="font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
                4 Core Pillars
              </span>
            </div>
            <ul className="divide-y divide-white/[0.08]">
              {DESIGN_INTENT.map((item) => (
                <li key={item.code} className="px-6 py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-emerald-bright">
                      {item.code}
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 pl-10 text-sm leading-relaxed text-titanium">{item.body}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
