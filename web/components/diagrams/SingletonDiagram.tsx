'use client'
export default function SingletonDiagram() {
  return (
    <svg viewBox="0 0 460 240" width="100%" style={{ maxHeight: 240 }}>
      <defs>
        <marker id="sah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ab)"/>
        </marker>
        <filter id="sgl-glow">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <style>{`
          @keyframes sgl-core { 0%,100%{filter:none;} 50%{filter:url(#sgl-glow);} }
          @keyframes sgl-call { 0%,100%{opacity:.25;} 30%,70%{opacity:1;} }
          @keyframes sgl-dot  { 0%{offset-distance:0%;opacity:1;} 85%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes sgl-same { 0%,100%{opacity:.2;} 45%,75%{opacity:.8;} }

          .sgl-inst { animation: sgl-core 3s ease-in-out infinite; }
          .sgl-c1   { animation: sgl-call 3s 0.3s ease-in-out infinite; }
          .sgl-c2   { animation: sgl-call 3s 0.8s ease-in-out infinite; }
          .sgl-c3   { animation: sgl-call 3s 1.3s ease-in-out infinite; }
          .sgl-fl   { stroke-dasharray:6 4; animation: dash-flow 0.9s linear infinite; }

          .sgl-dot1 { offset-path: path("M120,68 L155,108"); animation: sgl-dot 3s 0.3s ease-in infinite; }
          .sgl-dot2 { offset-path: path("M120,130 L155,130"); animation: sgl-dot 3s 0.8s ease-in infinite; }
          .sgl-dot3 { offset-path: path("M120,192 L155,152"); animation: sgl-dot 3s 1.3s ease-in infinite; }
          .sgl-same { animation: sgl-same 3s ease-in-out infinite; }
        `}</style>
      </defs>

      {/* Instance (center) */}
      <g className="sgl-inst">
        <rect x="155" y="80" width="150" height="80" rx="10" fill="#161b22" stroke="var(--ab)" strokeWidth="2"/>
        <text x="230" y="106" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«singleton»</text>
        <text x="230" y="122" textAnchor="middle" fill="var(--ab)" fontSize="13" fontWeight="700" fontFamily="monospace">Logger</text>
        <line x1="163" y1="130" x2="297" y2="130" stroke="var(--border)" strokeWidth="1"/>
        <text x="230" y="145" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">instance()  log(msg)</text>
      </g>

      {/* static guard label */}
      <rect x="178" y="50" width="104" height="22" rx="4" fill="#1c2430" stroke="var(--border)" strokeWidth="1"/>
      <text x="230" y="65" textAnchor="middle" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">static Logger inst;</text>

      {/* Callers */}
      <g className="sgl-c1">
        <rect x="10" y="48" width="110" height="40" rx="6" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="65" y="72" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontFamily="monospace">Subsystem A</text>
      </g>
      <g className="sgl-c2">
        <rect x="10" y="110" width="110" height="40" rx="6" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="65" y="134" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontFamily="monospace">Subsystem B</text>
      </g>
      <g className="sgl-c3">
        <rect x="10" y="172" width="110" height="40" rx="6" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="65" y="196" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontFamily="monospace">Subsystem C</text>
      </g>

      {/* arrows all → Logger */}
      <line x1="120" y1="68"  x2="155" y2="108" className="sgl-fl" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#sah)"/>
      <line x1="120" y1="130" x2="155" y2="130" className="sgl-fl" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#sah)"/>
      <line x1="120" y1="192" x2="155" y2="152" className="sgl-fl" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#sah)"/>

      {/* Traveling dots */}
      <circle r="4" fill="var(--ab)" className="sgl-dot1"/>
      <circle r="4" fill="var(--ab)" className="sgl-dot2"/>
      <circle r="4" fill="var(--ab)" className="sgl-dot3"/>

      <text x="128" y="96"  fill="var(--text-lo)" fontSize="9" fontFamily="monospace">instance()</text>
      <text x="128" y="128" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">instance()</text>
      <text x="128" y="173" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">instance()</text>

      <g className="sgl-same">
        <text x="320" y="120" fill="var(--ab)" fontSize="10" fontFamily="monospace" fontWeight="600">same</text>
        <text x="318" y="134" fill="var(--ab)" fontSize="10" fontFamily="monospace" fontWeight="600">object</text>
        <text x="316" y="148" fill="var(--ab)" fontSize="10" fontFamily="monospace" fontWeight="600">returned</text>
      </g>
    </svg>
  )
}
