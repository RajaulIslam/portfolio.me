"use client"

export function HeroBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bg-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#060b18" />
          <stop offset="50%" stopColor="#0a0f20" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>
        <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4a843" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#c99a3a" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#b8862e" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="line-grad-2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4a843" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#c99a3a" stopOpacity="0.04" />
        </linearGradient>
        <radialGradient id="glow-dot" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d4a843" stopOpacity="0.6" />
          <stop offset="40%" stopColor="#d4a843" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#d4a843" stopOpacity="0" />
        </radialGradient>
        <filter id="blur-sm">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <filter id="blur-md">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="glow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1920" height="1080" fill="url(#bg-grad)" />

      {/* Top-right corner flow */}
      <g filter="url(#glow)">
        <path
          d="M1400 80 L1550 80 L1620 140 L1700 140 L1780 200"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <path
          d="M1550 80 L1550 200 L1620 260"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <path
          d="M1620 140 L1620 400 L1700 460"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
      </g>

      {/* Right side vertical flow */}
      <g filter="url(#glow)">
        <path
          d="M1700 200 L1700 350 L1780 420 L1780 550 L1860 620"
          fill="none"
          stroke="url(#line-grad-2)"
          strokeWidth="1.2"
          strokeDasharray="5 8"
        />
        <path
          d="M1780 420 L1860 420"
          fill="none"
          stroke="url(#line-grad-2)"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <path
          d="M1700 350 L1620 350 L1550 420"
          fill="none"
          stroke="url(#line-grad-2)"
          strokeWidth="0.8"
          strokeDasharray="3 7"
        />
      </g>

      {/* Bottom-right flow */}
      <g filter="url(#glow)">
        <path
          d="M1620 600 L1700 600 L1780 660 L1860 660 L1920 720"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <path
          d="M1700 600 L1700 780 L1780 840"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="0.8"
          strokeDasharray="3 9"
        />
        <path
          d="M1550 540 L1620 540 L1620 660 L1700 720"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1"
          strokeDasharray="4 7"
        />
      </g>

      {/* Left side (far left, not near content) */}
      <g filter="url(#glow)">
        <path
          d="M0 200 L80 200 L80 320 L160 380"
          fill="none"
          stroke="url(#line-grad-2)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <path
          d="M80 320 L160 320"
          fill="none"
          stroke="url(#line-grad-2)"
          strokeWidth="0.8"
          strokeDasharray="3 6"
        />
        <path
          d="M0 500 L100 500 L160 560"
          fill="none"
          stroke="url(#line-grad-2)"
          strokeWidth="1"
          strokeDasharray="4 7"
        />
      </g>

      {/* Bottom-left */}
      <g filter="url(#glow)">
        <path
          d="M0 780 L100 780 L180 850 L260 850"
          fill="none"
          stroke="url(#line-grad-2)"
          strokeWidth="0.8"
          strokeDasharray="3 8"
        />
        <path
          d="M100 780 L100 900 L180 960"
          fill="none"
          stroke="url(#line-grad-2)"
          strokeWidth="0.7"
          strokeDasharray="4 9"
        />
      </g>

      {/* Center-right flow - QA pipeline */}
      <g filter="url(#glow)">
        <path
          d="M1300 280 L1380 280 L1450 350 L1530 350 L1600 420"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <path
          d="M1380 280 L1380 420 L1450 490"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <path
          d="M1450 350 L1450 560 L1530 630"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <path
          d="M1300 420 L1380 420"
          fill="none"
          stroke="url(#line-grad)"
          strokeWidth="0.8"
          strokeDasharray="3 7"
        />
      </g>

      {/* Pipeline nodes */}
      <g>
        <circle cx="1620" cy="140" r="3" fill="#d4a843" opacity="0.5" />
        <circle cx="1700" cy="200" r="3" fill="#d4a843" opacity="0.4" />
        <circle cx="1780" cy="420" r="3" fill="#d4a843" opacity="0.45" />
        <circle cx="1860" cy="620" r="3" fill="#d4a843" opacity="0.35" />
        <circle cx="1700" cy="600" r="3" fill="#d4a843" opacity="0.4" />
        <circle cx="1450" cy="350" r="3.5" fill="#d4a843" opacity="0.5" />
        <circle cx="1600" cy="420" r="3" fill="#d4a843" opacity="0.4" />
        <circle cx="1530" cy="630" r="3" fill="#d4a843" opacity="0.35" />
        <circle cx="1380" cy="280" r="2.5" fill="#d4a843" opacity="0.45" />
        <circle cx="1700" cy="780" r="2.5" fill="#d4a843" opacity="0.3" />
        <circle cx="80" cy="320" r="2.5" fill="#d4a843" opacity="0.3" />
        <circle cx="160" cy="380" r="2.5" fill="#d4a843" opacity="0.25" />
      </g>

      {/* Glow dots at key nodes */}
      <g filter="url(#blur-md)">
        <circle cx="1450" cy="350" r="12" fill="url(#glow-dot)" opacity="0.5" />
        <circle cx="1700" cy="200" r="10" fill="url(#glow-dot)" opacity="0.4" />
        <circle cx="1780" cy="420" r="10" fill="url(#glow-dot)" opacity="0.35" />
        <circle cx="1600" cy="420" r="10" fill="url(#glow-dot)" opacity="0.3" />
      </g>

      {/* QA text elements - positioned on right and edges, away from center-left content */}
      <g fontFamily="monospace" fontSize="11" fill="#d4a843" opacity="0.15" filter="url(#blur-sm)">
        <text x="1400" y="70">API</text>
        <text x="1680" y="180">TEST</text>
        <text x="1760" y="400">Selenium</text>
        <text x="1840" y="600">Postman</text>
        <text x="1600" y="520">JMeter</text>
        <text x="1480" y="260">CI/CD</text>
        <text x="1760" y="780">Automation</text>
        <text x="1380" y="400">QA</text>
      </g>

      {/* Additional subtle text elements scattered on right side */}
      <g fontFamily="monospace" fontSize="9" fill="#d4a843" opacity="0.08">
        <text x="1500" y="450">assert</text>
        <text x="1720" y="500">validate</text>
        <text x="1640" y="340">deploy</text>
        <text x="1800" y="320">regression</text>
        <text x="1560" y="580">performance</text>
      </g>

      {/* Very subtle top-right corner lines */}
      <g opacity="0.06">
        <line x1="1300" y1="0" x2="1300" y2="200" stroke="#d4a843" strokeWidth="0.5" />
        <line x1="1400" y1="0" x2="1400" y2="100" stroke="#d4a843" strokeWidth="0.5" />
        <line x1="1500" y1="0" x2="1500" y2="150" stroke="#d4a843" strokeWidth="0.5" />
      </g>
    </svg>
  )
}
