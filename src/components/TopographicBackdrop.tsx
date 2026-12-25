type TopographicBackdropProps = {
  variant?: 'hero' | 'stack'
  className?: string
}

export function TopographicBackdrop({
  variant = 'hero',
  className = '',
}: TopographicBackdropProps) {
  if (variant === 'stack') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className={['pointer-events-none select-none', className].filter(Boolean).join(' ')}
      >
        <g stroke="rgba(16, 185, 129, 0.09)" strokeWidth="1">
          <path d="M-80 560 C 210 470, 420 610, 740 500 C 1020 405, 1210 490, 1520 390" />
          <path d="M-80 610 C 230 520, 450 650, 780 545 C 1060 455, 1250 530, 1520 440" />
          <path d="M-80 665 C 250 575, 480 695, 820 595 C 1100 505, 1280 575, 1520 495" />
        </g>
        <g stroke="rgba(226, 232, 240, 0.045)" strokeWidth="1">
          <path d="M-80 180 C 190 120, 440 230, 760 155 C 1040 90, 1240 165, 1520 110" />
          <path d="M-80 235 C 210 175, 460 280, 780 205 C 1060 140, 1260 210, 1520 165" />
        </g>
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={['pointer-events-none select-none', className].filter(Boolean).join(' ')}
    >
      {/* Coastal elevation & bathymetric contour lines — future meets nature */}
      <g stroke="rgba(16, 185, 129, 0.12)" strokeWidth="1">
        <path d="M-100 720 C 180 610, 390 730, 680 610 C 960 495, 1180 575, 1540 430" />
        <path d="M-100 760 C 200 655, 415 775, 710 655 C 990 540, 1200 615, 1540 480" />
        <path d="M-100 805 C 220 705, 440 820, 745 705 C 1020 595, 1225 660, 1540 535" />
      </g>
      <g stroke="rgba(226, 232, 240, 0.055)" strokeWidth="1">
        <path d="M-100 660 C 155 555, 360 670, 645 555 C 930 440, 1150 520, 1540 365" />
        <path d="M-100 590 C 130 495, 330 605, 610 495 C 895 385, 1120 465, 1540 300" />
        <path d="M-100 220 C 210 155, 460 275, 790 190 C 1080 115, 1260 185, 1540 120" />
        <path d="M-100 155 C 225 95, 480 210, 815 130 C 1100 60, 1280 125, 1540 65" />
      </g>
      <g stroke="rgba(196, 164, 107, 0.09)" strokeWidth="1" strokeDasharray="3 7">
        <path d="M-60 440 C 240 390, 520 460, 860 360 C 1120 285, 1300 325, 1520 250" />
      </g>
    </svg>
  )
}
