import Link from 'next/link'
import { patterns, categoryLabel, categoryColor, type Category } from '@/lib/patterns'

const categories: Category[] = ['behavioral', 'creational', 'structural']

export default function Home() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px 28px 100px' }}>

      <div style={{ marginBottom: '72px' }}>
        <p style={{
          fontFamily: 'monospace',
          fontSize: '11px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--text-lo)',
          marginBottom: '14px',
        }}>
          Gang of Four · Visual Reference
        </p>
        <h1 style={{
          fontSize: 'clamp(32px, 5vw, 54px)',
          fontWeight: 700,
          color: 'var(--text-hi)',
          letterSpacing: '-0.03em',
          lineHeight: 1.05,
          marginBottom: '18px',
        }}>
          Design Patterns
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-mid)', maxWidth: '560px', lineHeight: 1.8 }}>
          Animated structure diagrams, C++ examples, and real-world usage
          in simulators, compilers, and systems software.
        </p>
      </div>

      {categories.map((cat) => {
        const group = patterns.filter((p) => p.category === cat)
        const color = categoryColor[cat]
        return (
          <div key={cat} style={{ marginBottom: '56px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{
                fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.18em',
                textTransform: 'uppercase', color: color,
                border: `1px solid ${color}40`, background: `${color}12`,
                padding: '3px 10px', borderRadius: '4px',
              }}>
                {categoryLabel[cat]}
              </span>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
              {group.map((p) => (
                <Link key={p.id} href={`/patterns/${p.id}`} style={{ textDecoration: 'none' }}>
                  <div className={`pcard pcard-${cat}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                      <h2 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-hi)', letterSpacing: '-0.01em' }}>
                        {p.name}
                      </h2>
                      <span style={{ fontFamily: 'monospace', fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', color, opacity: 0.7 }}>
                        {p.participants.length}p
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-mid)', lineHeight: 1.7, marginBottom: '16px' }}>
                      {p.tagline}
                    </p>
                    <span style={{ fontSize: '11px', color, fontFamily: 'monospace' }}>View diagram →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )
      })}

      <style>{`
        .pcard {
          border: 1px solid var(--border);
          background: var(--surface);
          padding: 20px 22px;
          border-radius: 10px;
          transition: border-color 180ms ease, background 180ms ease;
          height: 100%;
          display: block;
        }
        .pcard-behavioral:hover  { border-color: #7dd3b0; background: var(--surface-2); }
        .pcard-creational:hover  { border-color: #79c0ff; background: var(--surface-2); }
        .pcard-structural:hover  { border-color: #d2a8ff; background: var(--surface-2); }
      `}</style>
    </main>
  )
}
