'use client'
export default function CommandDiagram() {
  return (
    <svg viewBox="0 0 460 240" width="100%" style={{ maxHeight: 240 }}>
      <style>{`
        .cmd-client   { animation: node-activate 4s ease-in-out infinite; }
        .cmd-invoker  { animation: node-activate 4s 1s ease-in-out infinite; }
        .cmd-cmd      { animation: node-activate 4s 2s ease-in-out infinite; }
        .cmd-receiver { animation: node-activate 4s 3s ease-in-out infinite; }
        .cmd-flow     { stroke-dasharray: 8 4; animation: dash-flow 1s linear infinite; }
      `}</style>

      {/* Client */}
      <g className="cmd-client">
        <rect x="8" y="96" width="90" height="48" rx="7" fill="#1c2430" stroke="var(--ab)" strokeWidth="1.5"/>
        <text x="53" y="118" textAnchor="middle" fill="var(--ab)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <text x="53" y="134" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">creates</text>
      </g>
      <line x1="98" y1="120" x2="128" y2="120" className="cmd-flow" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#cha)"/>

      {/* Invoker */}
      <g className="cmd-invoker">
        <rect x="130" y="96" width="100" height="48" rx="7" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="180" y="117" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Invoker</text>
        <text x="180" y="133" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">execute()</text>
      </g>
      <line x1="230" y1="120" x2="258" y2="120" className="cmd-flow" stroke="var(--text-mid)" strokeWidth="1.5" markerEnd="url(#chb)"/>

      {/* Command */}
      <g className="cmd-cmd">
        <rect x="260" y="70" width="120" height="100" rx="7" fill="#161b22" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="320" y="94" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«Command»</text>
        <text x="320" y="112" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">ICommand</text>
        <line x1="268" y1="120" x2="372" y2="120" stroke="var(--border)" strokeWidth="1"/>
        <text x="320" y="136" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">execute()</text>
        <text x="320" y="152" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">undo()</text>
      </g>

      {/* Receiver */}
      <g className="cmd-receiver">
        <rect x="390" y="96" width="62" height="48" rx="7" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="421" y="118" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Receiver</text>
        <text x="421" y="134" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">action()</text>
      </g>
      <line x1="380" y1="120" x2="390" y2="120" className="cmd-flow" stroke="var(--text-mid)" strokeWidth="1.5" markerEnd="url(#chb)"/>

      {/* undo stack */}
      <rect x="100" y="180" width="220" height="30" rx="5" fill="#161b22" stroke="var(--border)" strokeWidth="1"/>
      <text x="210" y="200" textAnchor="middle" fill="var(--text-lo)" fontSize="10" fontFamily="monospace">history stack  [ cmd3 | cmd2 | cmd1 ]</text>
      <line x1="180" y1="144" x2="180" y2="180" stroke="var(--border-hi)" strokeWidth="1" strokeDasharray="4 3"/>
      <text x="186" y="168" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">push on execute</text>

      <defs>
        <marker id="cha" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ab)"/>
        </marker>
        <marker id="chb" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--text-mid)"/>
        </marker>
      </defs>
    </svg>
  )
}
