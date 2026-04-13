'use client'
export default function ObserverDiagram() {
  return (
    <svg viewBox="0 0 460 270" width="100%" style={{ maxHeight: 270 }}>
      <defs>
        <marker id="obs-ah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0,8 3,0 6" fill="var(--ab)"/>
        </marker>
        <filter id="obs-glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <style>{`
          @keyframes obs-pulse    { 0%,100%{opacity:.35;} 50%{opacity:1;} }
          @keyframes obs-glow-on  { 0%,100%{filter:none;stroke-width:1.5;} 50%{filter:url(#obs-glow);stroke-width:2.5;} }
          @keyframes obs-dot      { 0%{offset-distance:0%;opacity:1;} 85%{opacity:1;} 100%{offset-distance:100%;opacity:0;} }
          @keyframes obs-label-in { 0%,70%{opacity:0;transform:translateY(4px);} 80%,90%{opacity:1;transform:translateY(0);} 100%{opacity:0;} }

          .obs-subj { animation: obs-glow-on 3s ease-in-out infinite; }
          .obs-o1   { animation: obs-pulse 3s 0.6s ease-in-out infinite; }
          .obs-o2   { animation: obs-pulse 3s 1.1s ease-in-out infinite; }
          .obs-o3   { animation: obs-pulse 3s 1.6s ease-in-out infinite; }

          .obs-dash1 { stroke-dasharray:8 4; animation: dash-flow 1.2s 0.4s linear infinite; }
          .obs-dash2 { stroke-dasharray:8 4; animation: dash-flow 1.2s 0.9s linear infinite; }
          .obs-dash3 { stroke-dasharray:8 4; animation: dash-flow 1.2s 1.4s linear infinite; }

          .obs-dot1 {
            offset-path: path("M140,118 L198,78");
            animation: obs-dot 3s 0.4s ease-in infinite;
          }
          .obs-dot2 {
            offset-path: path("M140,130 L198,130");
            animation: obs-dot 3s 0.9s ease-in infinite;
          }
          .obs-dot3 {
            offset-path: path("M140,142 L198,182");
            animation: obs-dot 3s 1.4s ease-in infinite;
          }
          .obs-notify-label { animation: obs-label-in 3s 0s linear infinite; }
        `}</style>
      </defs>

      {/* Subject */}
      <g className="obs-subj">
        <rect x="10" y="100" width="130" height="62" rx="8" fill="#1c2430" stroke="var(--ab)" strokeWidth="1.5"/>
        <text x="75" y="125" textAnchor="middle" fill="var(--ab)" fontSize="11" fontWeight="700" fontFamily="monospace">Subject</text>
        <text x="75" y="143" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">notify()</text>
        <text x="75" y="157" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">subscribe(cb)</text>
      </g>

      {/* notify() label animated */}
      <text className="obs-notify-label" x="148" y="96" fill="var(--ab)" fontSize="9" fontFamily="monospace" fontWeight="600">notify(v)</text>

      {/* dashed arrows */}
      <line x1="140" y1="118" x2="198" y2="78"  className="obs-dash1" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#obs-ah)"/>
      <line x1="140" y1="130" x2="198" y2="130" className="obs-dash2" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#obs-ah)"/>
      <line x1="140" y1="142" x2="198" y2="182" className="obs-dash3" stroke="var(--ab)" strokeWidth="1.5" markerEnd="url(#obs-ah)"/>

      {/* traveling dots */}
      <circle r="4" fill="var(--ab)" className="obs-dot1"/>
      <circle r="4" fill="var(--ab)" className="obs-dot2"/>
      <circle r="4" fill="var(--ab)" className="obs-dot3"/>

      {/* Observers */}
      <g className="obs-o1">
        <rect x="200" y="50" width="130" height="55" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="265" y="74" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Logger</text>
        <text x="265" y="92" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">update(v)</text>
      </g>
      <g className="obs-o2">
        <rect x="200" y="103" width="130" height="55" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="265" y="127" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Display</text>
        <text x="265" y="145" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">update(v)</text>
      </g>
      <g className="obs-o3">
        <rect x="200" y="156" width="130" height="55" rx="8" fill="#1c2430" stroke="var(--text-mid)" strokeWidth="1.5"/>
        <text x="265" y="180" textAnchor="middle" fill="var(--text-hi)" fontSize="11" fontWeight="600" fontFamily="monospace">Alerter</text>
        <text x="265" y="198" textAnchor="middle" fill="var(--text-mid)" fontSize="10" fontFamily="monospace">update(v)</text>
      </g>

      {/* subscribe bracket */}
      <text x="336" y="38" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">subscribe(cb)</text>
      <line x1="330" y1="130" x2="420" y2="130" stroke="var(--text-lo)" strokeWidth="1" strokeDasharray="3 3"/>
      <text x="334" y="146" fill="var(--text-lo)" fontSize="9" fontFamily="monospace">1:N dependency</text>
    </svg>
  )
}
