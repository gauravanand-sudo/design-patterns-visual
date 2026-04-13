'use client'
export default function FacadeDiagram() {
  return (
    <svg viewBox="0 0 460 240" width="100%" style={{ maxHeight: 240 }}>
      <style>{`
        .fcd-cl  { animation: node-activate 3s ease-in-out infinite; }
        .fcd-fc  { animation: node-activate 3s 0.6s ease-in-out infinite; }
        .fcd-s1  { animation: node-activate 3s 1.2s ease-in-out infinite; }
        .fcd-s2  { animation: node-activate 3s 1.6s ease-in-out infinite; }
        .fcd-s3  { animation: node-activate 3s 2s ease-in-out infinite; }
        .fcd-s4  { animation: node-activate 3s 2.4s ease-in-out infinite; }
        .fcd-fl  { stroke-dasharray: 7 4; animation: dash-flow 1s linear infinite; }
      `}</style>

      {/* Client */}
      <g className="fcd-cl">
        <rect x="8" y="96" width="80" height="48" rx="8" fill="#1c2430" stroke="var(--as)" strokeWidth="1.5"/>
        <text x="48" y="118" textAnchor="middle" fill="var(--as)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <text x="48" y="134" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">run()</text>
      </g>
      <line x1="88" y1="120" x2="118" y2="120" className="fcd-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#fcdah)"/>

      {/* Facade */}
      <g className="fcd-fc">
        <rect x="120" y="70" width="150" height="100" rx="10" fill="#161b22" stroke="var(--as)" strokeWidth="2"/>
        <text x="195" y="96" textAnchor="middle" fill="var(--as)" fontSize="12" fontWeight="700" fontFamily="monospace">SimEngine</text>
        <text x="195" y="112" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«Facade»</text>
        <line x1="128" y1="118" x2="262" y2="118" stroke="var(--border)" strokeWidth="1"/>
        <text x="195" y="133" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">run(events)</text>
        <text x="195" y="150" textAnchor="middle" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">orchestrates all below</text>
      </g>

      {/* subsystems */}
      <line x1="195" y1="170" x2="195" y2="195" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="195" y1="195" x2="290" y2="195" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="310" y1="195" x2="420" y2="195" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="290" y1="195" x2="290" y2="210" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="360" y1="195" x2="360" y2="210" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="420" y1="195" x2="420" y2="210" stroke="var(--border-hi)" strokeWidth="1"/>

      {[
        { x: 250, label: 'EventScheduler', sub: 'schedule()' },
        { x: 320, label: 'BarrierSync',    sub: 'sync(n)'    },
        { x: 388, label: 'Profiler',        sub: 'report()'   },
      ].map(({ x, label, sub }, i) => (
        <g key={i} className={i === 0 ? 'fcd-s1' : i === 1 ? 'fcd-s2' : 'fcd-s3'}>
          <rect x={x - 42} y={210} width={88} height={44} rx="6" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
          <text x={x + 2} y={229} textAnchor="middle" fill="var(--text-hi)" fontSize="9" fontWeight="600" fontFamily="monospace">{label}</text>
          <text x={x + 2} y={244} textAnchor="middle" fill="var(--text-mid)" fontSize="8" fontFamily="monospace">{sub}</text>
        </g>
      ))}

      <text x="8" y="14" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">Client calls one method. Facade orchestrates 4+ subsystems internally.</text>

      <defs>
        <marker id="fcdah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--as)"/>
        </marker>
      </defs>
    </svg>
  )
}
