const CAPABILITIES = [
  {
    index: '01',
    title: 'Flight and cold-chain leadership',
    body: 'Founded by an experienced commercial airline pilot and medical cold-chain logistics operator.',
  },
  {
    index: '02',
    title: 'In-house prototyping',
    body: 'Rapid in-house additive manufacturing and hardware-in-the-loop prototyping for aircraft and dock hardware.',
  },
  {
    index: '03',
    title: 'Safety-first regulatory approach',
    body: 'Development proceeds within evolving FAA UAS frameworks, with operational safety treated as a design requirement.',
  },
] as const

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-b border-white/8 bg-navy/40"
      aria-labelledby="capabilities-heading"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <p className="font-mono text-[11px] tracking-[0.28em] text-brass uppercase">
          Operational &amp; R&amp;D capabilities
        </p>
        <h2
          id="capabilities-heading"
          className="mt-4 max-w-3xl font-display text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl"
        >
          Built from flight operations, cold-chain practice, and disciplined prototyping.
        </h2>

        <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <article key={item.index} className="bg-night p-7 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.24em] text-brass">{item.index}</p>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-platinum/75 sm:text-[0.95rem]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
