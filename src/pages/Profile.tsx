import { useState } from 'react'
import { Link } from 'react-router'
import { LISTINGS, MY_TRADES } from '../data'

const MY_LISTINGS = LISTINGS.filter(l => l.seller.startsWith('Jesse'))

const STATUS_COLOR: Record<string, string> = {
  Completed: '#e6f4ec',
  Pending: '#fff7e6',
}
const STATUS_TEXT: Record<string, string> = {
  Completed: 'var(--color-primary)',
  Pending: '#b45309',
}

export default function Profile() {
  const [tab, setTab] = useState<'listings' | 'trades'>('listings')

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      {/* Profile header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-10 pb-10 border-b" style={{ borderColor: 'var(--color-border)' }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold" style={{ background: 'var(--color-primary)', color: 'white', fontFamily: 'var(--font-sans)' }}>
          J
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-0.5" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em' }}>Jesse M.</h1>
          <div className="text-sm mb-2" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>Junior · Computer Science · UNC Charlotte</div>
          <div className="flex flex-wrap gap-4 text-xs" style={{ fontFamily: 'var(--font-sans)' }}>
            <span><strong>{MY_LISTINGS.length}</strong> active listings</span>
            <span><strong>{MY_TRADES.filter(t => t.status === 'Completed').length}</strong> completed trades</span>
            <span><strong>{MY_TRADES.filter(t => t.status === 'Pending').length}</strong> pending</span>
          </div>
        </div>
        <Link
          to="/create"
          className="text-sm px-5 py-2.5 font-semibold no-underline"
          style={{ fontFamily: 'var(--font-sans)', background: 'var(--color-primary)', color: 'white', borderRadius: 'var(--radius)' }}
        >
          + New Listing
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b mb-8" style={{ borderColor: 'var(--color-border)' }}>
        {(['listings', 'trades'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-6 py-3 text-sm font-medium capitalize"
            style={{
              fontFamily: 'var(--font-sans)',
              color: tab === t ? 'var(--color-primary)' : 'var(--color-muted-foreground)',
              borderBottom: tab === t ? '2px solid var(--color-primary)' : '2px solid transparent',
              marginBottom: '-1px',
            }}
          >
            {t === 'listings' ? 'My Listings' : 'Trade History'}
          </button>
        ))}
      </div>

      {tab === 'listings' && (
        <div>
          {MY_LISTINGS.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-4xl mb-3">📦</div>
              <div className="text-sm mb-4" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>No active listings yet.</div>
              <Link to="/create" className="text-sm font-semibold no-underline" style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>+ Post your first item →</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {MY_LISTINGS.map(l => (
                <div key={l.id} className="rounded-lg border overflow-hidden" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
                  <div className="h-36 overflow-hidden" style={{ background: 'var(--color-muted)' }}>
                    <img src={l.image} alt={l.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-semibold mb-1 leading-snug" style={{ fontFamily: 'var(--font-sans)' }}>{l.title}</h3>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t" style={{ borderColor: 'var(--color-border)' }}>
                      <span className="text-xs px-2 py-0.5 rounded font-medium" style={{ background: 'var(--color-secondary)', color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>{l.condition}</span>
                      <div className="flex gap-3">
                        <Link to={`/listing/${l.id}`} className="text-xs font-semibold no-underline" style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>View</Link>
                        <button className="text-xs font-semibold" style={{ color: '#b91c1c', fontFamily: 'var(--font-sans)' }}>Remove</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'trades' && (
        <div className="flex flex-col gap-3">
          {MY_TRADES.map(trade => (
            <div key={trade.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
              <div className="flex-1">
                <div className="text-sm font-semibold mb-0.5" style={{ fontFamily: 'var(--font-sans)' }}>{trade.item}</div>
                <div className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>
                  Traded with <strong>{trade.with}</strong> · Offered: {trade.offered}
                </div>
              </div>
              <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                <span
                  className="text-xs px-2.5 py-1 rounded font-semibold"
                  style={{ background: STATUS_COLOR[trade.status] || 'var(--color-muted)', color: STATUS_TEXT[trade.status] || 'var(--color-foreground)', fontFamily: 'var(--font-sans)' }}
                >
                  {trade.status === 'Completed' ? '✅ Completed' : '⏳ Pending'}
                </span>
                <span className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>{trade.date}</span>
              </div>
            </div>
          ))}

          <div className="mt-4 p-4 rounded-lg border text-xs" style={{ borderColor: 'var(--color-border)', background: 'var(--color-background)', color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>
            🔒 Completed trades are final and non-revocable per NINER Swap policy.
          </div>
        </div>
      )}
    </div>
  )
}
