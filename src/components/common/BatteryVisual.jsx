const accents = {
  car: ['#D71920', '#101827'],
  suv: ['#A90F17', '#1D2939'],
  'two-wheeler': ['#D71920', '#334155'],
  commercial: ['#1D2939', '#D71920'],
  'three-wheeler': ['#A90F17', '#334155'],
  tractor: ['#101827', '#475569'],
  inverter: ['#101827', '#D71920'],
  genset: ['#1D2939', '#D71920'],
  solar: ['#D71920', '#0F766E'],
  industrial: ['#101827', '#475569'],
  special: ['#1D2939', '#D71920'],
}

export default function BatteryVisual({
  category = 'car',
  label = 'EXIDE',
  series = '',
  size = 'md',
  className = '',
}) {
  const [a, b] = accents[category] || accents.car
  const dims = {
    sm: { w: 120, h: 140 },
    md: { w: 180, h: 210 },
    lg: { w: 280, h: 320 },
    xl: { w: 360, h: 420 },
  }[size] || { w: 180, h: 210 }

  return (
    <div
      className={`battery-visual battery-visual--${size} ${className}`}
      aria-hidden="true"
      style={{ width: dims.w, maxWidth: '100%' }}
    >
      <svg viewBox="0 0 200 240" width="100%" height="auto" role="presentation">
        <defs>
          <linearGradient id={`bg-${category}-${label}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={b} />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id={`face-${category}-${label}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1f2a3d" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id={`shine-${category}-${label}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        <rect x="18" y="28" width="164" height="190" rx="18" fill={`url(#bg-${category}-${label})`} />
        <rect x="28" y="42" width="144" height="162" rx="12" fill={`url(#face-${category}-${label})`} />
        <rect x="48" y="18" width="28" height="18" rx="4" fill="#cbd5e1" />
        <rect x="124" y="18" width="28" height="18" rx="4" fill="#f87171" />
        <rect x="40" y="58" width="120" height="8" rx="4" fill={a} />
        <rect x="40" y="78" width="120" height="52" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
        <text
          x="100"
          y="102"
          textAnchor="middle"
          fill="#fff"
          fontFamily="Manrope, sans-serif"
          fontSize="16"
          fontWeight="800"
          letterSpacing="2"
        >
          {label}
        </text>
        <text
          x="100"
          y="120"
          textAnchor="middle"
          fill="rgba(255,255,255,0.7)"
          fontFamily="Inter, sans-serif"
          fontSize="9"
          letterSpacing="1"
        >
          {series || 'CARE'}
        </text>
        <rect x="52" y="148" width="96" height="10" rx="5" fill="rgba(255,255,255,0.08)" />
        <rect x="64" y="168" width="72" height="8" rx="4" fill="rgba(255,255,255,0.06)" />
        <rect x="28" y="42" width="28" height="162" fill={`url(#shine-${category}-${label})`} opacity="0.35" />
      </svg>
    </div>
  )
}
