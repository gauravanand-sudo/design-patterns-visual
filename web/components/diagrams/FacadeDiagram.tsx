'use client'
export default function FacadeDiagram() {
  return (
    <svg viewBox="0 0 460 248" width="100%" style={{ maxHeight: 248 }}>
      <defs>
        <marker id="fcdah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--as)"/>
        </marker>
        <filter id="fcd-glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <style>{`
          @keyframes fcd-client { 0%,100%{opacity:.35;} 15%,85%{opacity:1;} }
          @keyframes fcd-facade { 0%,100%{filter:none;} 40%,60%{filter:url(#fcd-glow);} }
          @keyframes fcd-sub    { 0%,100%{opacity:.2;} 30%,60%{opacity:1;} }
          @keyframes fcd-dot    { 0%{offset-distance:0%;opacity:1;} 85%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes fcd-sub1   { 0%,50%{opacity:.2;} 60%,80%{opacity:1;} 90%{opacity:.2;} }
          @keyframes fcd-sub2   { 0%,58%{opacity:.2;} 65%,85%{opacity:1;} 95%{opacity:.2;} }
          @keyframes fcd-sub3   { 0%,65%{opacity:.2;} 72%,90%{opacity:1;} 100%{opacity:.2;} }

          .fcd-cl  { animation: fcd-client 4s ease-in-out infinite; }
          .fcd-fc  { animation: fcd-facade 4s ease-in-out infinite; }
          .fcd-s1  { animation: fcd-sub1 4s ease-in-out infinite; }
          .fcd-s2  { animation: fcd-sub2 4s ease-in-out infinite; }
          .fcd-s3  { animation: fcd-sub3 4s ease-in-out infinite; }
          .fcd-fl  { stroke-dasharray:7 4; animation: dash-flow 1s linear infinite; }

          .fcd-dot { offset-path: path("M88,120 L120,120"); animation: fcd-dot 4s ease-in infinite; }
        `}</style>
      </defs>

      {/* Client */}
      <g className="fcd-cl">
        <rect x="8" y="96" width="80" height="48" rx="8" fill="#1c2430" stroke="var(--as)" strokeWidth="1.5"/>
        <text x="48" y="118" textAnchor="middle" fill="var(--as)" fontSize="11" fontWeight="700" fontFamily="monospace">Client</text>
        <text x="48" y="134" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">run()</text>
      </g>
      <circle r="4" fill="var(--as)" className="fcd-dot"/>
      <line x1="88" y1="120" x2="120" y2="120" className="fcd-fl" stroke="var(--as)" strokeWidth="1.5" markerEnd="url(#fcdah)"/>
      <text x="90" y="112" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">one call</text>

      {/* Facade */}
      <g className="fcd-fc">
        <rect x="122" y="72" width="148" height="96" rx="10" fill="#161b22" stroke="var(--as)" strokeWidth="2"/>
        <text x="196" y="96" textAnchor="middle" fill="var(--as)" fontSize="12" fontWeight="700" fontFamily="monospace">SimEngine</text>
        <text x="196" y="112" textAnchor="middle" fill="var(--text-mid)" fontSize="9" fontFamily="monospace">«Facade»</text>
        <line x1="130" y1="118" x2="262" y2="118" stroke="var(--border)" strokeWidth="1"/>
        <text x="196" y="133" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">run(events)</text>
        <text x="196" y="150" textAnchor="middle" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">orchestrates all below</text>
      </g>

      {/* branch lines from facade to subsystems */}
      <line x1="196" y1="168" x2="196" y2="190" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="196" y1="190" x2="320" y2="190" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="280" y1="190" x2="280" y2="206" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="350" y1="190" x2="350" y2="206" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="420" y1="190" x2="420" y2="206" stroke="var(--border-hi)" strokeWidth="1"/>
      <line x1="320" y1="190" x2="456" y2="190" stroke="var(--border-hi)" strokeWidth="1"/>

      {/* Subsystems */}
      <g className="fcd-s1">
        <rect x="240" y="206" width="80" height="38" rx="6" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="280" y="222" textAnchor="middle" fill="var(--text-hi)" fontSize="9" fontWeight="600" fontFamily="monospace">EventSched</text>
        <text x="280" y="235" textAnchor="middle" fill="var(--text-mid)" fontSize="8" fontFamily="monospace">schedule()</text>
      </g>
      <g className="fcd-s2">
        <rect x="308" y="206" width="84" height="38" rx="6" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="350" y="222" textAnchor="middle" fill="var(--text-hi)" fontSize="9" fontWeight="600" fontFamily="monospace">BarrierSync</text>
        <text x="350" y="235" textAnchor="middle" fill="var(--text-mid)" fontSize="8" fontFamily="monospace">sync(n)</text>
      </g>
      <g className="fcd-s3">
        <rect x="380" y="206" width="74" height="38" rx="6" fill="#1c2430" stroke="var(--border-hi)" strokeWidth="1.5"/>
        <text x="417" y="222" textAnchor="middle" fill="var(--text-hi)" fontSize="9" fontWeight="600" fontFamily="monospace">Profiler</text>
        <text x="417" y="235" textAnchor="middle" fill="var(--text-mid)" fontSize="8" fontFamily="monospace">report()</text>
      </g>

      <text x="8" y="14" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">Client calls one method — Facade orchestrates 3+ subsystems internally</text>
    </svg>
  )
}
