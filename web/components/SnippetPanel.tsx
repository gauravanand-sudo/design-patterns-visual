'use client'
import { useState } from 'react'
import type { Snippet } from '@/lib/patterns'

export default function SnippetPanel({ snippets, color }: { snippets: Snippet[]; color: string }) {
  const [active, setActive] = useState(0)
  const s = snippets[active]

  return (
    <div style={{ background: '#0d1117', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
      {/* tab bar */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        {snippets.map((sn, i) => (
          <button
            key={sn.title}
            onClick={() => setActive(i)}
            style={{
              fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.08em',
              padding: '10px 16px', border: 'none', cursor: 'pointer',
              color: i === active ? color : 'var(--text-lo)',
              background: 'transparent',
              borderBottom: i === active ? `2px solid ${color}` : '2px solid transparent',
              transition: 'all 150ms ease',
              whiteSpace: 'nowrap',
            }}
          >
            {sn.title}
          </button>
        ))}
      </div>

      {/* description */}
      <div style={{ padding: '12px 20px', borderBottom: '1px solid #21262d' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-mid)', lineHeight: 1.7 }}>
          {s.description}
        </p>
      </div>

      {/* code */}
      <pre style={{
        margin: 0, padding: '20px', overflowX: 'auto',
        fontSize: '12px', lineHeight: 1.75,
        color: 'var(--text-hi)',
        fontFamily: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
        whiteSpace: 'pre',
        maxHeight: '320px',
      }}>
        <code>{s.code}</code>
      </pre>
    </div>
  )
}
