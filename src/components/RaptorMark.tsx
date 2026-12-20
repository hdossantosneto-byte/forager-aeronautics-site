type RaptorMarkProps = {
  className?: string
  title?: string
  compact?: boolean
}

export function RaptorMark({ className, title }: RaptorMarkProps) {
  return (
    <img
      src="/forager-crest-mark.png"
      width={420}
      height={272}
      alt={title ?? ''}
      aria-hidden={title ? undefined : true}
      decoding="async"
      className={[className, 'object-contain'].filter(Boolean).join(' ')}
    />
  )
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <RaptorMark className={compact ? 'h-10 w-14' : 'h-11 w-16'} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[0.18em] text-white uppercase">
          Forager
        </span>
        <span className="mt-1 font-mono text-[10px] tracking-[0.28em] text-brass uppercase">
          Aeronautics
        </span>
      </span>
    </span>
  )
}
