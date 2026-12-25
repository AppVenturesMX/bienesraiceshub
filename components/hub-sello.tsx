import { brandFont } from "@/lib/fonts"

// Sello 3D del Hub: una medalla con canto y con la casa conectada en relieve.
// El volumen se logra apilando capas en CSS 3D, sin librerías ni imágenes que
// descargar. Es decorativo; el movimiento vive en globals.css y se detiene con
// "reducir movimiento".
const CANTO = 13
const RELIEVE = 6

function Marca() {
  return (
    <svg viewBox="-19 -26 122 122" fill="none">
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <line x1="42" y1="34" x2="55" y2="17" />
        <line x1="42" y1="38" x2="59" y2="36" />
        <line x1="42" y1="44" x2="55" y2="53" />
      </g>
      <path d="M19 32 32 21 45 32H42V48H22V32Z" fill="currentColor" />
      <circle cx="55" cy="17" r="5" fill="currentColor" />
      <circle cx="59" cy="36" r="5" fill="currentColor" />
      <circle cx="55" cy="53" r="5" fill="currentColor" />
    </svg>
  )
}

function Cara({ lado }: { lado: "frente" | "reverso" }) {
  return (
    <div className={`sello-cara sello-${lado}`}>
      <svg viewBox="0 0 200 200" className={brandFont.className}>
        <defs>
          <linearGradient id={`sello-metal-${lado}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6ee7b7" />
            <stop offset="0.45" stopColor="#10b981" />
            <stop offset="1" stopColor="#047857" />
          </linearGradient>
          <path id={`sello-arco-${lado}`} d="M100 100m0 79a79 79 0 1 1 .01 0" />
        </defs>
        <circle cx="100" cy="100" r="100" fill={`url(#sello-metal-${lado})`} />
        <circle cx="100" cy="100" r="94" stroke="#d1fae5" strokeWidth="2" fill="none" />
        <circle cx="100" cy="100" r="66" fill="#022c22" stroke="#d1fae5" strokeWidth="2" />
        <text transform="rotate(94 100 100)" fill="#022c22" fontSize="17" fontWeight="700" dominantBaseline="middle">
          <textPath href={`#sello-arco-${lado}`} textLength="488" lengthAdjust="spacing">
            BIENES RAÍCES HUB • BAJA CALIFORNIA •
          </textPath>
        </text>
      </svg>
      {Array.from({ length: RELIEVE }, (_, i) => (
        <div
          key={i}
          className="sello-marca"
          style={{ transform: `translateZ(calc(var(--sello) * ${(i + 1) * 0.011}))`, color: i === RELIEVE - 1 ? "#a7f3d0" : "#059669" }}
        >
          <Marca />
        </div>
      ))}
    </div>
  )
}

export function HubSello({ className = "" }: { className?: string }) {
  return (
    <div className={`sello ${className}`} aria-hidden="true">
      <div className="sello-giro">
        {Array.from({ length: CANTO }, (_, i) => (
          <div
            key={i}
            className="sello-canto"
            style={{ transform: `translateZ(calc(var(--sello) * ${(i / (CANTO - 1) - 0.5) * 0.12}))` }}
          />
        ))}
        <Cara lado="frente" />
        <Cara lado="reverso" />
      </div>
    </div>
  )
}
