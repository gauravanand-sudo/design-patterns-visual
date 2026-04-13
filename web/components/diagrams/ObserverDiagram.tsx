'use client'
export default function ObserverDiagram() {
  return (
    <svg viewBox="0 0 460 260" width="100%" style={{ maxHeight: 260 }}>
      <style>{`
        .obs-subj  { animation: node-activate 3s ease-in-out infinite; }
        .obs-o1    { animation: node-activate 3s ease-in-out 0.5s infinite; }
        .obs-o2    { animation: node-activate 3s ease-in-out 1s infinite; }
        .obs-o3    { animation: node-activate 3s ease-in-out 1.5s infinite; }
        .obs-arr   { stroke-dasharray: 8 4; animation: dash-flow 1.2s linear infinite; }
      `}</style>

      {/* Subject */}
      <g className="obs-subj">
        <rect x="10" y="100" width="130" height="60" rx="8"
          fill="#1c2430" stroke="var(--ab)" strokeWidth="1.5" />
        <text x="75" y="126" textAnchor="middle" fill="var(--ab)" fontSize="11" fontWeight="700" fontFamily="monospace">Subject</text>
        <text x="75" y="144" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">notify()</text>
      </g>

      {/* arrows */}
      <line x1="140" y1="118" x2="198" y2="78"  className="obs-arr" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#ah)"/>
      <line x1="140" y1="130" x2="198" y2="130" className="obs-arr" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#ah)"/>
      <line x1="140" y1="142" x2="198" y2="182" className="obs-arr" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#ah)"/>

      {/* Observers */}
      <g className="obs-o1">
        <rect x="200" y="48" width="130" height="56" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="265" y="73" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Logger</text>
        <text x="265" y="91" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">update(v)</text>
      </g>
      <g className="obs-o2">
        <rect x="200" y="102" width="130" height="56" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="265" y="127" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Display</text>
        <text x="265" y="145" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">update(v)</text>
      </g>
      <g className="obs-o3">
        <rect x="200" y="156" width="130" height="56" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="265" y="181" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Alerter</text>
        <text x="265" y="199" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">update(v)</text>
      </g>

      {/* subscribe labels */}
      <text x="350" y="44" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">subscribe(cb)</text>
      <line x1="330" y1="130" x2="430" y2="130" stroke="var(--text-lo)" strokeWidth="1" strokeDasharray="4 3"/>
      <text x="335" y="145" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">1 subject : N observers</text>

      <defs>
        <marker id="ah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ab)"/>
        </marker>
      </defs>
    </svg>
  )
}
