export function Contact() {
  return (
    <section id="contact" className="border-b border-white/8" aria-labelledby="contact-heading">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-24">
        <div>
          <p className="font-mono text-[11px] tracking-[0.28em] text-brass uppercase">
            Contact / institutional inquiries
          </p>
          <h2
            id="contact-heading"
            className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl"
          >
            Research, regulatory, and partnership correspondence.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-platinum/75">
            Forager Aeronautics LLC welcomes institutional inquiries related to
            autonomous medical logistics, unattended ground infrastructure, and
            coastal healthcare corridors.
          </p>
        </div>

        <div className="border border-white/10 bg-navy/80 p-7 sm:p-8">
          <dl className="space-y-7">
            <div>
              <dt className="font-mono text-[11px] tracking-[0.22em] text-brass uppercase">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href="mailto:hairson@forageraeronautics.com?subject=Institutional%20inquiry%20%E2%80%94%20Forager%20Aeronautics"
                  className="font-display text-xl text-white underline decoration-brass/50 underline-offset-4 transition-colors hover:text-brass sm:text-2xl"
                >
                  hairson@forageraeronautics.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.22em] text-brass uppercase">
                Location
              </dt>
              <dd className="mt-2 font-display text-xl text-white">Lighthouse Point, Florida</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-[0.22em] text-brass uppercase">
                Entity
              </dt>
              <dd className="mt-2 text-base text-platinum/85">Forager Aeronautics LLC</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-night">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.16em] text-platinum/55 uppercase">
          © 2026 Forager Aeronautics LLC. All rights reserved.
        </p>
        <p className="font-mono text-[11px] tracking-[0.16em] text-platinum/40 uppercase">
          Lighthouse Point, Florida
        </p>
      </div>
    </footer>
  )
}
