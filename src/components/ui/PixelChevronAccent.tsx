'use client'

interface PixelChevronAccentProps {
  variant?: 'gold' | 'navy' | 'mixed'
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Inspired directly by the official KPI Kraft pixelated upward chevron logo.
 * Renders an animated cluster of diamond pixel tiles that disperse outward.
 */
export function PixelChevronAccent({
  variant = 'gold',
  className = '',
  size = 'md',
}: PixelChevronAccentProps) {
  const scaleClass =
    size === 'sm' ? 'scale-75' : size === 'lg' ? 'scale-125' : 'scale-100'

  const primaryFill =
    variant === 'navy' ? '#334155' : '#FEDA15'
  const secondaryFill =
    variant === 'navy' ? '#FEDA15' : variant === 'mixed' ? '#334155' : '#FFB800'

  return (
    <div
      className={`inline-flex items-center justify-center pointer-events-none select-none ${scaleClass} ${className}`}
      aria-hidden="true"
    >
      <svg
        width="120"
        height="88"
        viewBox="0 0 120 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* Core Chevron Apex */}
        <path
          d="M60 6L84 30L73 41L60 28L47 41L36 30L60 6Z"
          fill={primaryFill}
          className="animate-pixel-float"
        />

        {/* Left Wing Dispersing Pixel Tiles */}
        <rect
          x="29"
          y="35"
          width="9"
          height="9"
          transform="rotate(45 29 35)"
          fill={primaryFill}
          className="animate-pixel-pulse-1"
        />
        <rect
          x="40"
          y="46"
          width="8"
          height="8"
          transform="rotate(45 40 46)"
          fill={secondaryFill}
          className="animate-pixel-pulse-2"
        />
        <rect
          x="19"
          y="47"
          width="7.5"
          height="7.5"
          transform="rotate(45 19 47)"
          fill={primaryFill}
          className="animate-pixel-pulse-3"
        />
        <rect
          x="29"
          y="58"
          width="6.5"
          height="6.5"
          transform="rotate(45 29 58)"
          fill={primaryFill}
          className="animate-pixel-pulse-1"
        />
        <rect
          x="10"
          y="59"
          width="5.5"
          height="5.5"
          transform="rotate(45 10 59)"
          fill={secondaryFill}
          className="animate-pixel-pulse-2"
        />
        <rect
          x="19"
          y="70"
          width="4.5"
          height="4.5"
          transform="rotate(45 19 70)"
          fill={primaryFill}
          className="animate-pixel-pulse-3"
        />

        {/* Right Wing Dispersing Pixel Tiles */}
        <rect
          x="91"
          y="35"
          width="9"
          height="9"
          transform="rotate(45 91 35)"
          fill={primaryFill}
          className="animate-pixel-pulse-2"
        />
        <rect
          x="80"
          y="46"
          width="8"
          height="8"
          transform="rotate(45 80 46)"
          fill={secondaryFill}
          className="animate-pixel-pulse-1"
        />
        <rect
          x="101"
          y="47"
          width="7.5"
          height="7.5"
          transform="rotate(45 101 47)"
          fill={primaryFill}
          className="animate-pixel-pulse-3"
        />
        <rect
          x="91"
          y="58"
          width="6.5"
          height="6.5"
          transform="rotate(45 91 58)"
          fill={primaryFill}
          className="animate-pixel-pulse-2"
        />
        <rect
          x="110"
          y="59"
          width="5.5"
          height="5.5"
          transform="rotate(45 110 59)"
          fill={secondaryFill}
          className="animate-pixel-pulse-1"
        />
        <rect
          x="101"
          y="70"
          width="4.5"
          height="4.5"
          transform="rotate(45 101 70)"
          fill={primaryFill}
          className="animate-pixel-pulse-3"
        />
      </svg>
    </div>
  )
}
