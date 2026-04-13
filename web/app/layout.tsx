import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Design Patterns — Visual Reference',
  description: 'Interactive visual reference for Gang of Four design patterns with C++ examples and real-world usage.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: 'var(--bg)', color: 'var(--text-hi)', minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  )
}
