export function Contact() {
  return (
    <section
      id="contact"
      className="border-b border-white/[0.08] bg-obsidian"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <p className="font-mono text-[11px] tracking-[0.26em] text-brass uppercase">
            <span className="text-emerald-bright">[04]</span> Institutional Inquiries
          </p>
          <p className="font-mono text-[10px] tracking-[0.22em] text-titanium uppercase">
            Direct Correspondence
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          <div>
            <h2
              id="contact-heading"
              className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-5xl"
            >
              Research, regulatory, and partnership correspondence.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-titanium">
              Forager Aeronautics LLC welcomes institutional inquiries related
              to autonomous medical logistics, unattended ground infrastructure,
              and coastal healthcare corridors.
            </p>
            <p className="mt-5 font-mono text-[11px] tracking-[0.18em] text-platinum/60 uppercase">
              All programs currently in research &amp; development.
            </p>
          </div>

          <div className="border border-white/[0.08] bg-midnight">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4 font-mono text-[10px] tracking-[0.22em] text-titanium uppercase">
              <span>Institutional Contact Record</span>
              <span className="text-emerald-bright">FL · US</span>
            </div>
            <dl className="divide-y divide-white/[0.08]">
              <div className="px-6 py-6 sm:px-8">
                <dt className="font-mono text-[10px] tracking-[0.22em] text-brass uppercase">
                  Email
                </dt>
                <dd className="mt-2">
                  <a
                    href="mailto:hairson@forageraeronautics.com?subject=Institutional%20inquiry%20%E2%80%94%20Forager%20Aeronautics"
                    className="font-display text-lg break-all text-white underline decoration-emerald-core/60 underline-offset-4 transition-colors hover:text-emerald-bright sm:text-2xl sm:break-normal"
                  >
                    hairson@forageraeronautics.com
                  </a>
                </dd>
              </div>
              <div className="px-6 py-6 sm:px-8">
                <dt className="font-mono text-[10px] tracking-[0.22em] text-brass uppercase">
                  Location
                </dt>
                <dd className="mt-2 font-display text-xl text-white">
                  Lighthouse Point, Florida
                </dd>
              </div>
              <div className="px-6 py-6 sm:px-8">
                <dt className="font-mono text-[10px] tracking-[0.22em] text-brass uppercase">
                  Entity
                </dt>
                <dd className="mt-2 text-base text-platinum/90">Forager Aeronautics LLC</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-obsidian">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.16em] text-titanium uppercase">
          © 2026 Forager Aeronautics LLC. All rights reserved.
        </p>
        <p className="font-mono text-[11px] tracking-[0.16em] text-platinum/45 uppercase">
          Lighthouse Point, Florida · Aerospace R&amp;D
        </p>
      </div>
    </footer>
  )
}
