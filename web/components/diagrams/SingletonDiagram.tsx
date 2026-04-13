'use client'
export default function SingletonDiagram() {
  return (
    <svg viewBox="0 0 460 240" width="100%" style={{ maxHeight: 240 }}>
      <style>{`
        .sgl-inst  { animation: node-activate 2s ease-in-out infinite; }
        .sgl-c1    { animation: node-activate 2s 0.4s ease-in-out infinite; }
        .sgl-c2    { animation: node-activate 2s 0.8s ease-in-out infinite; }
        .sgl-c3    { animation: node-activate 2s 1.2s ease-in-out infinite; }
        .sgl-flow  { stroke-dasharray: 6 4; animation: dash-flow 0.9s linear infinite; }
      `}</style>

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
      <line x1="120" y1="68"  x2="155" y2="108" className="sgl-flow" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#sah)"/>
      <line x1="120" y1="130" x2="155" y2="130" className="sgl-flow" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#sah)"/>
      <line x1="120" y1="192" x2="155" y2="150" className="sgl-flow" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#sah)"/>

      <text x="126" y="96"  fill="var(--text-lo)" fontSize="9" fontFamily="monospace">instance()</text>
      <text x="126" y="125" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">instance()</text>
      <text x="126" y="175" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">instance()</text>

      <text x="320" y="120" fill="var(--text-lo)" fontSize="10" fontFamily="monospace">same</text>
      <text x="318" y="134" fill="var(--text-lo)" fontSize="10" fontFamily="monospace">object</text>
      <text x="316" y="148" fill="var(--text-lo)" fontSize="10" fontFamily="monospace">returned</text>

      <defs>
        <marker id="sah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ab)"/>
        </marker>
      </defs>
    </svg>
  )
}
