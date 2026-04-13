'use client'
import { useState, useEffect } from 'react'
import type { Step } from '@/lib/patterns'

export default function StepWalkthrough({ steps, color }: { steps: Step[]; color: string }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 2800)
    return () => clearInterval(id)
  }, [paused, steps.length])

  return (
    <div>
      {/* controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <p style={{ fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-lo)' }}>
          Execution Walkthrough
        </p>
        <button
          onClick={() => setPaused((p) => !p)}
          style={{
            fontFamily: 'monospace', fontSize: '10px', letterSpacing: '0.1em',
            color: paused ? color : 'var(--text-lo)',
            border: `1px solid ${paused ? color + '60' : 'var(--border)'}`,
            background: paused ? color + '12' : 'transparent',
            borderRadius: '4px', padding: '3px 10px', cursor: 'pointer',
            transition: 'all 180ms ease',
          }}
        >
          {paused ? '▶ play' : '⏸ pause'}
        </button>
      </div>

      {/* progress bar */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
        {steps.map((_, i) => (
          <div
            key={i}
            onClick={() => { setActive(i); setPaused(true) }}
            style={{
              flex: 1, height: '3px', borderRadius: '2px', cursor: 'pointer',
              background: i === active ? color : i < active ? color + '40' : 'var(--border)',
              transition: 'background 300ms ease',
            }}
          />
        ))}
      </div>

      {/* step cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {steps.map((step, i) => (
          <div
            key={step.num}
            onClick={() => { setActive(i); setPaused(true) }}
            style={{
              display: 'flex', gap: '14px', alignItems: 'flex-start',
              padding: '14px 16px', borderRadius: '8px', cursor: 'pointer',
              border: `1px solid ${i === active ? color + '50' : 'var(--border)'}`,
              background: i === active ? color + '08' : 'var(--surface)',
              transition: 'all 250ms ease',
              opacity: i === active ? 1 : 0.55,
            }}
          >
            {/* step number */}
            <div style={{
              width: '24px', height: '24px', borderRadius: '50%', flexShrink: 0,
              border: `1.5px solid ${i === active ? color : 'var(--border)'}`,
              background: i === active ? color + '18' : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'monospace', fontSize: '10px', fontWeight: 700,
              color: i === active ? color : 'var(--text-lo)',
              transition: 'all 250ms ease',
            }}>
              {step.num}
            </div>

            <div style={{ flex: 1 }}>
              <p style={{
                fontFamily: 'monospace', fontSize: '11px', fontWeight: 600,
                color: i === active ? color : 'var(--text-mid)',
                marginBottom: i === active ? '6px' : '0',
                transition: 'all 200ms ease',
              }}>
                {step.label}
              </p>
              {i === active && (
                <p style={{ fontSize: '13px', color: 'var(--text-hi)', lineHeight: 1.75 }}>
                  {step.detail}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
