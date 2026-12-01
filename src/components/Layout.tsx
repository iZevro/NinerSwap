import { Link, Outlet, useLocation } from 'react-router'
import { useState } from 'react'

const NAV = [
  { label: 'Browse', to: '/browse' },
  { label: 'My Listings', to: '/profile' },
  { label: '+ List Item', to: '/create', cta: true },
]

export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-background)' }}>
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
        <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-14">
          {/* Wordmark */}
          <Link to="/" className="flex items-center gap-2.5 no-underline">
            <div className="w-7 h-7 flex items-center justify-center rounded-sm" style={{ background: 'var(--color-primary)' }}>
              <span className="text-white text-xs font-bold" style={{ fontFamily: 'var(--font-sans)' }}>N</span>
            </div>
            <div>
              <span className="text-sm font-bold tracking-tight" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-primary)' }}>NINER</span>
              <span className="text-sm font-bold tracking-tight ml-1" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-accent)' }}>Swap</span>
            </div>
            <span className="hidden sm:inline text-xs px-1.5 py-0.5 rounded font-medium ml-1" style={{ background: 'var(--color-secondary)', color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>
              UNC Charlotte
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map(n => (
              <Link
                key={n.to}
                to={n.to}
                className="text-sm px-4 py-2 font-medium transition-colors no-underline"
                style={{
                  fontFamily: 'var(--font-sans)',
                  borderRadius: 'var(--radius)',
                  ...(n.cta
                    ? { background: 'var(--color-primary)', color: 'white' }
                    : pathname.startsWith(n.to)
                    ? { background: 'var(--color-secondary)', color: 'var(--color-primary)' }
                    : { color: 'var(--color-muted-foreground)' }),
                }}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Mobile */}
          <button className="md:hidden" onClick={() => setOpen(o => !o)} aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="5" width="16" height="1.5" rx="1" fill="currentColor" />
              <rect x="2" y="9.25" width="16" height="1.5" rx="1" fill="currentColor" />
              <rect x="2" y="13.5" width="10" height="1.5" rx="1" fill="currentColor" />
            </svg>
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t px-5 py-4 flex flex-col gap-2" style={{ borderColor: 'var(--color-border)' }}>
            {NAV.map(n => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-sm px-4 py-2 font-medium no-underline"
                style={{
                  fontFamily: 'var(--font-sans)',
                  borderRadius: 'var(--radius)',
                  ...(n.cta ? { background: 'var(--color-primary)', color: 'white' } : { color: 'var(--color-foreground)' }),
                }}
              >
                {n.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* WIREFRAME BANNER */}
      <div className="text-center py-1.5 text-xs font-medium" style={{ background: 'var(--color-accent)', color: 'var(--color-accent-foreground)', fontFamily: 'var(--font-sans)' }}>
        WIREFRAME — NINER Swap · Group 2 · Jesse, Keith, Khai, Richie, Aiden
      </div>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="border-t py-6 mt-auto" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-6xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>
            NINER Swap — ITCS Group 2 Wireframe · UNC Charlotte
          </div>
          <div className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>
            Members: Jesse · Keith · Khai · Richie · Aiden
          </div>
        </div>
      </footer>
    </div>
  )
}
