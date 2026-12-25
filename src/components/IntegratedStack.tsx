import { useId, useState, type KeyboardEvent } from 'react'
import { TopographicBackdrop } from './TopographicBackdrop'

type LayerId = 'aircraft' | 'bloomdock' | 'weather' | 'software'

type StackLayer = {
  id: LayerId
  code: string
  shortLabel: string
  title: string
  role: string
  summary: string
  capabilities: readonly string[]
  interfaceNote: string
  status: string
}

const LAYERS: readonly StackLayer[] = [
  {
    id: 'aircraft',
    code: '/0.1',
    shortLabel: 'Hybrid VTOL',
    title: 'Autonomous Hybrid VTOL Aircraft',
    role: 'Airborne Delivery Platform',
    summary:
      'Vertical takeoff and landing paired with efficient fixed-wing cruise for extended-range point-to-point medical cargo delivery and resilient coastal operations.',
    capabilities: [
      'Vertical lift for constrained departure and arrival sites without runways',
      'Fixed-wing cruise after transition for range and corridor efficiency',
      'Autonomous flight architecture designed for repeatable medical cargo routes',
    ],
    interfaceNote:
      'Interfaces with BloomDock for automated recovery and cold-chain payload transfer.',
    status: 'R&D · In Development',
  },
  {
    id: 'bloomdock',
    code: '/0.2',
    shortLabel: 'BloomDock',
    title: 'BloomDock Ground Hub',
    role: 'Unattended Ground Infrastructure',
    summary:
      'Unattended ground hubs providing automated landing, precision guidance, cold-chain payload handoff, and terminal-area support at healthcare origins and destinations.',
    capabilities: [
      'Automated landing and precision guidance at constrained terminal sites',
      'Cold-chain payload handoff for temperature-sensitive medical cargo',
      'Unattended ground turnaround architecture designed for repeatable operations',
    ],
    interfaceNote:
      'Hosts local terminal weather instrumentation and reports dock readiness to operations software.',
    status: 'R&D · In Development',
  },
  {
    id: 'weather',
    code: '/0.3',
    shortLabel: 'Weather Sensing',
    title: 'Weather & Terminal Sensing',
    role: 'Hyper-Local Environmental Awareness',
    summary:
      'Terminal-area micro-weather sensing nodes integrated at the dock so dispatch and recovery decisions rely on local surface conditions rather than distant regional estimates.',
    capabilities: [
      'Hyper-local terminal-area micro-weather observation at departure and arrival hubs',
      'Corridor weather awareness supporting go, hold, and divert safety discipline',
      'Freshness-checked environmental feeds structured for automated pre-flight gating',
    ],
    interfaceNote:
      'Feeds real-time terminal condition checks into Mission & Operations Software prior to launch and recovery.',
    status: 'R&D · In Development',
  },
  {
    id: 'software',
    code: '/0.4',
    shortLabel: 'Mission Software',
    title: 'Mission & Operations Software',
    role: 'Supervisory Coordination & Oversight',
    summary:
      'Unified operational software layer coordinating corridor readiness, hub status, weather gating, and human-on-the-loop supervisory oversight across the delivery architecture.',
    capabilities: [
      'Structured operational readiness checks across aircraft, dock, and terminal weather',
      'Human-on-the-loop supervisory visibility with clear status hierarchy',
      'Strict architectural separation between business logistics workflows and flight safety systems',
    ],
    interfaceNote:
      'Unifies /0.1 Aircraft, /0.2 BloomDock, and /0.3 Weather Sensing into one coherent operational picture.',
    status: 'R&D · In Development',
  },
] as const

function ArchitectureSchematic({ activeId }: { activeId: LayerId }) {
  const is = (id: LayerId) => activeId === id

  const strokeFor = (id: LayerId) =>
    is(id) ? '#34d399' : 'rgba(255, 255, 255, 0.16)'
  const fillFor = (id: LayerId) =>
    is(id) ? 'rgba(16, 185, 129, 0.12)' : 'rgba(9, 17, 28, 0.92)'
  const labelFor = (id: LayerId) => (is(id) ? '#34d399' : '#94a3b8')
  const titleFor = (id: LayerId) => (is(id) ? '#ffffff' : '#cbd5e1')

  return (
    <div className="border-b border-white/[0.08] bg-obsidian/90 p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-titanium uppercase">
        <span>Conceptual System Integration</span>
        <span className="text-emerald-bright">4-Layer Closed Loop</span>
      </div>

      <svg
        viewBox="0 0 680 228"
        fill="none"
        role="img"
        aria-label="Conceptual four-layer architecture diagram showing how Autonomous Hybrid VTOL Aircraft, BloomDock Ground Hub, Weather and Terminal Sensing, and Mission and Operations Software integrate."
        className="h-auto w-full"
      >
        {/* Subtle horizontal alignment guide */}
        <line
          x1="24"
          y1="92"
          x2="656"
          y2="92"
          stroke="rgba(255,255,255,0.06)"
          strokeDasharray="3 5"
        />

        {/* Conceptual flow links between top three operational layers */}
        <path
          d="M 206 72 L 244 72"
          stroke={is('aircraft') || is('bloomdock') ? '#34d399' : 'rgba(255,255,255,0.2)'}
          strokeWidth="1.5"
        />
        <path
          d="M 436 72 L 474 72"
          stroke={is('bloomdock') || is('weather') ? '#34d399' : 'rgba(255,255,255,0.2)'}
          strokeWidth="1.5"
        />

        {/* Vertical supervisory bus links to /0.4 Software */}
        <path
          d="M 115 112 L 115 150"
          stroke={is('software') || is('aircraft') ? '#c4a46b' : 'rgba(255,255,255,0.14)'}
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />
        <path
          d="M 340 112 L 340 150"
          stroke={is('software') || is('bloomdock') ? '#c4a46b' : 'rgba(255,255,255,0.14)'}
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />
        <path
          d="M 565 112 L 565 150"
          stroke={is('software') || is('weather') ? '#c4a46b' : 'rgba(255,255,255,0.14)'}
          strokeWidth="1.25"
          strokeDasharray="3 4"
        />

        {/* /0.1 Aircraft node */}
        <g>
          <rect
            x="24"
            y="32"
            width="182"
            height="80"
            fill={fillFor('aircraft')}
            stroke={strokeFor('aircraft')}
            strokeWidth={is('aircraft') ? '1.5' : '1'}
          />
          <text
            x="38"
            y="55"
            fill={labelFor('aircraft')}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            letterSpacing="1.6"
          >
            /0.1 · AIRCRAFT
          </text>
          <text
            x="38"
            y="78"
            fill={titleFor('aircraft')}
            fontFamily="Space Grotesk, sans-serif"
            fontSize="13.5"
            fontWeight="600"
          >
            Hybrid VTOL
          </text>
          <text
            x="38"
            y="96"
            fill="#94a3b8"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
          >
            VERTICAL LIFT + CRUISE
          </text>
        </g>

        {/* /0.2 BloomDock node */}
        <g>
          <rect
            x="244"
            y="32"
            width="192"
            height="80"
            fill={fillFor('bloomdock')}
            stroke={strokeFor('bloomdock')}
            strokeWidth={is('bloomdock') ? '1.5' : '1'}
          />
          <text
            x="258"
            y="55"
            fill={labelFor('bloomdock')}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            letterSpacing="1.6"
          >
            /0.2 · GROUND HUB
          </text>
          <text
            x="258"
            y="78"
            fill={titleFor('bloomdock')}
            fontFamily="Space Grotesk, sans-serif"
            fontSize="13.5"
            fontWeight="600"
          >
            BloomDock
          </text>
          <text
            x="258"
            y="96"
            fill="#94a3b8"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
          >
            RECOVERY + COLD CHAIN
          </text>
        </g>

        {/* /0.3 Weather node */}
        <g>
          <rect
            x="474"
            y="32"
            width="182"
            height="80"
            fill={fillFor('weather')}
            stroke={strokeFor('weather')}
            strokeWidth={is('weather') ? '1.5' : '1'}
          />
          <text
            x="488"
            y="55"
            fill={labelFor('weather')}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            letterSpacing="1.6"
          >
            /0.3 · SENSING
          </text>
          <text
            x="488"
            y="78"
            fill={titleFor('weather')}
            fontFamily="Space Grotesk, sans-serif"
            fontSize="13.5"
            fontWeight="600"
          >
            Terminal Weather
          </text>
          <text
            x="488"
            y="96"
            fill="#94a3b8"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
          >
            MICRO-WEATHER NODES
          </text>
        </g>

        {/* /0.4 Mission & Operations Software spine */}
        <g>
          <rect
            x="24"
            y="150"
            width="632"
            height="60"
            fill={fillFor('software')}
            stroke={strokeFor('software')}
            strokeWidth={is('software') ? '1.5' : '1'}
          />
          <text
            x="40"
            y="173"
            fill={labelFor('software')}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            letterSpacing="1.6"
          >
            /0.4 · MISSION &amp; OPERATIONS SOFTWARE
          </text>
          <text
            x="40"
            y="194"
            fill={is('software') ? '#ffffff' : '#94a3b8'}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            letterSpacing="1.2"
          >
            READINESS · SUPERVISORY OVERSIGHT · WEATHER GATING
          </text>
        </g>
      </svg>
    </div>
  )
}

export function IntegratedStack() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabBaseId = useId()
  const activeLayer = LAYERS[activeIndex]

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % LAYERS.length
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + LAYERS.length) % LAYERS.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = LAYERS.length - 1
    }

    if (nextIndex !== null) {
      event.preventDefault()
      setActiveIndex(nextIndex)
      const target = document.getElementById(`${tabBaseId}-tab-${nextIndex}`)
      target?.focus()
    }
  }

  return (
    <section
      id="stack"
      className="relative isolate overflow-hidden border-b border-white/[0.08] bg-obsidian"
      aria-labelledby="stack-heading"
    >
      <TopographicBackdrop variant="stack" className="absolute inset-0 h-full w-full opacity-80" />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <p className="font-mono text-[11px] tracking-[0.26em] text-brass uppercase">
            <span className="text-emerald-bright">[02]</span> Integrated Stack
          </p>
          <p className="font-mono text-[10px] tracking-[0.22em] text-titanium uppercase">
            /0.1 — /0.4 Modular System Architecture
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <h2
            id="stack-heading"
            className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-5xl"
          >
            Aircraft, dock, sensing, and software engineered as one architecture.
          </h2>
          <p className="text-base leading-relaxed text-titanium">
            Each layer is designed around a single operational objective:
            repeatable, weather-aware point-to-point medical cargo delivery.
            Select a layer to inspect its conceptual role and system interfaces.
          </p>
        </div>

        <div className="mt-12 grid border border-white/[0.08] bg-midnight/90 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
          {/* Interactive /0.1–/0.4 Layer Selector */}
          <div
            role="tablist"
            aria-label="Integrated architecture layers"
            aria-orientation="vertical"
            className="divide-y divide-white/[0.08] border-b border-white/[0.08] lg:border-r lg:border-b-0"
          >
            {LAYERS.map((layer, index) => {
              const selected = index === activeIndex
              return (
                <button
                  key={layer.id}
                  id={`${tabBaseId}-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${tabBaseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`group relative flex w-full flex-col items-start px-6 py-6 text-left transition-colors ${
                    selected
                      ? 'bg-slate-panel text-white'
                      : 'bg-midnight/60 text-platinum/70 hover:bg-slate-panel/50 hover:text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 left-0 w-[3px] transition-colors ${
                      selected ? 'bg-emerald-core' : 'bg-transparent group-hover:bg-white/20'
                    }`}
                  />
                  <div className="flex w-full items-center justify-between gap-4">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] ${
                        selected ? 'text-emerald-bright' : 'text-brass/80'
                      }`}
                    >
                      {layer.code}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-titanium uppercase">
                      {layer.shortLabel}
                    </span>
                  </div>
                  <span className="mt-2.5 font-display text-xl font-semibold tracking-tight">
                    {layer.title}
                  </span>
                  <span className="mt-1 text-xs text-titanium">{layer.role}</span>
                </button>
              )
            })}
          </div>

          {/* Active Layer Panel + Conceptual Schematic */}
          <div
            id={`${tabBaseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${tabBaseId}-tab-${activeIndex}`}
            className="flex flex-col justify-between bg-midnight"
          >
            <ArchitectureSchematic activeId={activeLayer.id} />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[11px] tracking-[0.22em] text-emerald-bright uppercase">
                  {activeLayer.code} · {activeLayer.role}
                </p>
                <span className="border border-white/[0.1] bg-obsidian px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-brass uppercase">
                  {activeLayer.status}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {activeLayer.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-platinum/85">
                {activeLayer.summary}
              </p>

              <ul className="mt-7 space-y-3 border-t border-white/[0.08] pt-6">
                {activeLayer.capabilities.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-platinum/85">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-emerald-core"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border border-white/[0.08] bg-obsidian/70 px-4 py-3.5">
                <p className="font-mono text-[10px] tracking-[0.2em] text-brass uppercase">
                  System Interface
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-titanium">
                  {activeLayer.interfaceNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
