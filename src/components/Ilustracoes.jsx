// Ilustrações da academia feitas em SVG (cores vêm das variáveis do CSS).

// Halter: barra de aço com duas anilhas de cada lado
export function Halter() {
  return (
    <svg viewBox="0 0 320 140" role="img" aria-label="Halter" className="ilustracao">
      <rect x="62" y="61" width="196" height="18" rx="9" fill="#c9c9c9" />
      <g stroke="#8d8d8d" strokeWidth="2">
        {[120, 130, 140, 150, 160, 170, 180, 190, 200].map((x) => (
          <line key={x} x1={x} y1="63" x2={x} y2="77" />
        ))}
      </g>
      <rect x="40" y="18" width="26" height="104" rx="6" fill="var(--cor-destaque)" />
      <rect x="14" y="38" width="22" height="64" rx="5" fill="var(--cor-destaque-escura)" />
      <rect x="254" y="18" width="26" height="104" rx="6" fill="var(--cor-destaque)" />
      <rect x="284" y="38" width="22" height="64" rx="5" fill="var(--cor-destaque-escura)" />
      <rect x="45" y="26" width="5" height="88" rx="2.5" fill="#fff" opacity=".25" />
      <rect x="259" y="26" width="5" height="88" rx="2.5" fill="#fff" opacity=".25" />
    </svg>
  )
}

// Kettlebell: bola de ferro com alça
export function Kettlebell() {
  return (
    <svg viewBox="0 0 200 230" role="img" aria-label="Kettlebell" className="ilustracao">
      <path d="M58 92 C54 18 146 18 142 92" fill="none" stroke="#c9c9c9" strokeWidth="20" strokeLinecap="round" />
      <circle cx="100" cy="146" r="66" fill="#1b1b1b" stroke="var(--cor-destaque)" strokeWidth="5" />
      <path d="M52 120 A54 54 0 0 1 96 92" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".2" />
      <rect x="62" y="206" width="76" height="12" rx="6" fill="var(--cor-destaque-escura)" />
      <text x="100" y="160" textAnchor="middle" fontSize="38" fontWeight="800" fill="var(--cor-destaque)"
        style={{ fontFamily: 'var(--fonte-titulo)' }}>16 kg</text>
    </svg>
  )
}
