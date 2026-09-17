import React from 'react';

/**
 * Saudi National Day 96 Vector Motifs
 * Official Reference: GEA Saudi National Day (https://www.gea.gov.sa/nd/)
 * Campaign Slogan: "عزّنا بطبعنا"
 * 
 * Vector-based, lightweight, GPU-accelerated graphics designed for non-intrusive
 * atmospheric depth and background storytelling.
 */

// Elegant 96 Commemorative Seal / Badge
export function NationalDay96Emblem({ className = "w-12 h-12", variant = "full" }: { className?: string; variant?: 'full' | 'compact' | 'minimal' }) {
  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
        <defs>
          <linearGradient id="nd96-emerald-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#006C35" />
            <stop offset="60%" stopColor="#014122" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>
          <linearGradient id="nd96-gold-shine" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C5A059" />
            <stop offset="50%" stopColor="#F6E0A4" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>
          <linearGradient id="nd96-ribbon-stream" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#006C35" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#22C55E" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Outer Circular Aura */}
        <circle cx="80" cy="80" r="74" stroke="url(#nd96-gold-shine)" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
        <circle cx="80" cy="80" r="68" fill="url(#nd96-emerald-gold)" fillOpacity="0.12" stroke="url(#nd96-ribbon-stream)" strokeWidth="1.5" />

        {/* Intertwined Dynamic Ribbon - Symbol of Kingdom's Topography & Continuity */}
        <path
          d="M32 98C40 68 62 42 90 44C118 46 130 76 116 104C106 124 82 130 64 122C46 114 36 94 48 76C56 64 74 58 88 64"
          stroke="url(#nd96-ribbon-stream)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />

        {/* Dynamic Stylized 96 Figure */}
        <g fill="none" stroke="url(#nd96-gold-shine)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          {/* Digit 9 */}
          <path d="M68 64C68 56 61 50 53 50C45 50 38 56 38 64C38 72 45 78 53 78C65 78 70 88 68 106" />
          <circle cx="53" cy="64" r="10" stroke="url(#nd96-gold-shine)" strokeWidth="3" />

          {/* Digit 6 */}
          <path d="M92 102C92 110 99 116 107 116C115 116 122 110 122 102C122 94 115 88 107 88C95 88 90 78 92 60" />
          <circle cx="107" cy="102" r="10" stroke="url(#nd96-gold-shine)" strokeWidth="3" />
        </g>

        {/* Subtle Central Palm Star Burst */}
        <path
          d="M80 34L82 40L88 42L82 44L80 50L78 44L72 42L78 40Z"
          fill="#F6E0A4"
          opacity="0.9"
        />
      </svg>
    </div>
  );
}

// Low-Opacity Background Watermark "96"
export function NationalDay96Watermark({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 400 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full opacity-[0.045] dark:opacity-[0.065] text-nd96-emerald"
      >
        <defs>
          <linearGradient id="watermark-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#006C35" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#006C35" />
          </linearGradient>
        </defs>
        
        {/* Outlined Flowing 96 */}
        <text
          x="40"
          y="250"
          fontSize="260"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
          stroke="url(#watermark-stroke)"
          strokeWidth="3.5"
          fill="none"
          letterSpacing="-0.06em"
        >
          96
        </text>

        {/* Atmospheric sweeping curve */}
        <path
          d="M-20 280C80 200 200 320 420 180"
          stroke="url(#watermark-stroke)"
          strokeWidth="2"
          strokeDasharray="8 6"
        />
      </svg>
    </div>
  );
}

// Flowing Curved Ribbon Paths (Topographic Lines of Saudi Arabia)
export function NationalDayRibbons({ stage = 0 }: { stage: number }) {
  return (
    <svg
      viewBox="0 0 1440 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full pointer-events-none opacity-40 dark:opacity-30"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ribbonGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#006C35" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#22C55E" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="ribbonGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.25" />
          <stop offset="70%" stopColor="#014122" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#006C35" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Primary sweeping ribbon */}
      <path
        d="M-100 220C250 80 550 480 980 240C1220 100 1380 320 1540 260"
        stroke="url(#ribbonGrad1)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Secondary parallel wave */}
      <path
        d="M-80 280C280 140 580 540 1010 300C1250 160 1410 380 1560 320"
        stroke="url(#ribbonGrad2)"
        strokeWidth="1.5"
        strokeDasharray="6 8"
      />
    </svg>
  );
}

// Geometric Decorative Accent for side desktop gutters
export function NationalDaySideMotif({ side = 'right' }: { side: 'left' | 'right' }) {
  const isRight = side === 'right';
  return (
    <div
      className={`hidden 2xl:flex flex-col items-center gap-6 fixed top-1/3 ${
        isRight ? 'right-6' : 'left-6'
      } pointer-events-none select-none z-0 opacity-40 hover:opacity-60 transition-opacity`}
      aria-hidden="true"
    >
      {/* Vertical decorative thread */}
      <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-nd96-emerald/40 to-nd96-gold/50" />
      
      {/* 96 Micro Accent */}
      <div className="writing-vertical-rl text-[11px] font-bold tracking-widest text-nd96-gold/70 uppercase">
        ND 96 • 2026
      </div>

      {/* Geometric diamond cluster */}
      <div className="flex flex-col gap-1.5 items-center">
        <span className="w-1.5 h-1.5 rotate-45 border border-nd96-gold/60" />
        <span className="w-2.5 h-2.5 rotate-45 bg-nd96-emerald/40 border border-nd96-emerald" />
        <span className="w-1.5 h-1.5 rotate-45 border border-nd96-gold/60" />
      </div>

      <div className="w-[1px] h-24 bg-gradient-to-b from-nd96-gold/50 via-nd96-emerald/40 to-transparent" />
    </div>
  );
}
