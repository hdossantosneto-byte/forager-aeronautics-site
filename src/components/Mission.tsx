export function Mission() {
  return (
    <section
      id="mission"
      className="border-b border-white/8 bg-navy/40"
      aria-labelledby="mission-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <p className="font-mono text-[11px] tracking-[0.28em] text-brass uppercase">
          Mission &amp; problem
        </p>
        <h2
          id="mission-heading"
          className="mt-4 max-w-3xl font-display text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl"
        >
          Time-critical medical transport needs a dependable aviation system.
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="space-y-5 text-base leading-relaxed text-platinum/85 sm:text-[1.05rem]">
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
            <p>
              Forager Aeronautics is developing that integrated system: an
              autonomous hybrid VTOL medical-delivery aircraft paired with
              BloomDock unattended ground hubs.
            </p>
          </div>

          <aside className="border border-white/10 bg-night/70 p-6 sm:p-8">
            <p className="font-mono text-[11px] tracking-[0.24em] text-brass uppercase">
              Design intent
            </p>
            <ul className="mt-6 space-y-5">
              {[
                {
                  title: 'Vertical access',
                  body: 'Takeoff and landing at constrained origins and destinations without a conventional runway.',
                },
                {
                  title: 'Efficient cruise',
                  body: 'Fixed-wing flight after transition, so point-to-point medical cargo can cover meaningful range.',
                },
                {
                  title: 'Unattended recovery',
                  body: 'Ground hubs that guide the aircraft in, complete payload handoff, and sense terminal-area weather.',
                },
              ].map((item) => (
                <li key={item.title} className="border-l border-brass/50 pl-4">
                  <p className="font-display text-lg text-white">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-platinum/75">{item.body}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}
