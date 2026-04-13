'use client'
export default function DecoratorDiagram() {
  return (
    <svg viewBox="0 0 460 200" width="100%" style={{ maxHeight: 200 }}>
      <style>{`
        .dec-1 { animation: node-activate 3s ease-in-out infinite; }
        .dec-2 { animation: node-activate 3s 0.8s ease-in-out infinite; }
        .dec-3 { animation: node-activate 3s 1.6s ease-in-out infinite; }
        .dec-4 { animation: node-activate 3s 2.4s ease-in-out infinite; }
        .dec-fl { stroke-dasharray: 7 4; animation: dash-flow 0.9s linear infinite; }
      `}</style>

      {/* layers left to right */}
      <g className="dec-4">
        <rect x="8" y="70" width="90" height="60" rx="8" fill="#1c2430" stroke="var(--as)" strokeWidth="2"/>
        <text x="53" y="94" textAnchor="middle" fill="var(--as)" fontSize="10" fontWeight="700" fontFamily="monospace">FileStream</text>
        <text x="53" y="110" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">read(buf,n)</text>
        <text x="53" y="122" textAnchor="middle" fill="var(--text-lo)" fontSize="8" fontFamily="monospace">«raw I/O»</text>
      </g>
      <line x1="98" y1="100" x2="118" y2="100" className="dec-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#dah)"/>

      <g className="dec-3">
        <rect x="120" y="60" width="90" height="80" rx="8" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="165" y="84" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Buffered</text>
        <text x="165" y="98" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Stream</text>
        <text x="165" y="114" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">read(buf,n)</text>
        <text x="165" y="126" textAnchor="middle" fill="var(--text-lo)" fontSize="8" fontFamily="monospace">«+buffering»</text>
      </g>
      <line x1="210" y1="100" x2="230" y2="100" className="dec-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#dah)"/>

      <g className="dec-2">
        <rect x="232" y="50" width="90" height="100" rx="8" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="277" y="76" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Crypto</text>
        <text x="277" y="90" textAnchor="middle" fill="var(--text-hi)" fontSize="10" fontWeight="600" fontFamily="monospace">Stream</text>
        <text x="277" y="106" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">read(buf,n)</text>
        <text x="277" y="120" textAnchor="middle" fill="var(--text-lo)" fontSize="8" fontFamily="monospace">«+encryption»</text>
        <text x="277" y="134" textAnchor="middle" fill="var(--text-lo)" fontSize="8" fontFamily="monospace">inner_→read()</text>
      </g>
      <line x1="322" y1="100" x2="342" y2="100" className="dec-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#dah)"/>

      <g className="dec-1">
        <rect x="344" y="40" width="108" height="120" rx="8" fill="#161b22" stroke="var(--as)" strokeWidth="2"/>
        <text x="398" y="66" textAnchor="middle" fill="var(--as)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <line x1="352" y1="74" x2="444" y2="74" stroke="var(--border)" strokeWidth="1"/>
        <text x="398" y="90" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">Stream* s =</text>
        <text x="398" y="104" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">Crypto(</text>
        <text x="398" y="118" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">  Buffered(</text>
        <text x="398" y="132" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">    File(fd)))</text>
        <text x="398" y="148" textAnchor="middle" fill="var(--text-lo)" fontSize="8" fontFamily="monospace">s→read(...);</text>
      </g>

      <text x="8" y="188" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">Each layer wraps the inner_ pointer — same Stream interface throughout</text>

      <defs>
        <marker id="dah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--as)"/>
        </marker>
      </defs>
    </svg>
  )
}
