const CAPABILITIES = [
  {
    index: '03.1',
    label: 'Leadership',
    title: 'Flight and cold-chain leadership',
    body: 'Founded by an experienced commercial airline pilot and medical cold-chain logistics operator.',
  },
  {
    index: '03.2',
    label: 'Engineering',
    title: 'In-house prototyping',
    body: 'Rapid in-house additive manufacturing and hardware-in-the-loop prototyping for aircraft and dock hardware.',
  },
  {
    index: '03.3',
    label: 'Governance',
    title: 'Safety-first regulatory approach',
    body: 'Development proceeds within evolving FAA UAS frameworks, with operational safety treated as a design requirement.',
  },
] as const

const PROGRAM_POSTURE = [
  { label: 'Operating Entity', value: 'Forager Aeronautics LLC' },
  { label: 'Program Stage', value: 'Research & Development' },
  { label: 'Regulatory Alignment', value: 'Evolving FAA UAS Frameworks' },
  { label: 'Corridor Focus', value: 'Coastal & Underserved Healthcare' },
] as const

export function OperationalArchitecture() {
  return (
    <section
      id="architecture"
      className="border-b border-white/[0.08] bg-midnight"
      aria-labelledby="architecture-heading"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <p className="font-mono text-[11px] tracking-[0.26em] text-brass uppercase">
            <span className="text-emerald-bright">[03]</span> Operational Architecture
          </p>
          <p className="font-mono text-[10px] tracking-[0.22em] text-titanium uppercase">
            Capabilities &amp; Program Discipline
          </p>
        </div>

        <h2
          id="architecture-heading"
          className="mt-8 max-w-4xl font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-5xl"
        >
          Built from flight operations, cold-chain practice, and disciplined prototyping.
        </h2>

        <div className="mt-12 grid gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <article key={item.index} className="flex flex-col justify-between bg-obsidian p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] tracking-[0.22em] text-emerald-bright">
                    {item.index}
                  </p>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
                    {item.label}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-titanium sm:text-[0.95rem]">
                  {item.body}
                </p>
              </div>
              <div className="mt-8 h-px w-10 bg-emerald-core/50" aria-hidden="true" />
            </article>
          ))}
        </div>

        {/* Institutional Program Posture Ledger */}
        <dl className="mt-8 grid gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAM_POSTURE.map((entry) => (
            <div key={entry.label} className="bg-slate-panel/80 px-6 py-5">
              <dt className="font-mono text-[10px] tracking-[0.22em] text-titanium uppercase">
                {entry.label}
              </dt>
              <dd className="mt-2 font-display text-base font-medium text-white">
                {entry.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
