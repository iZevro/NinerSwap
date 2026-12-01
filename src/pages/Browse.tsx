import { useState } from 'react'
import { Link } from 'react-router'
import { LISTINGS, CATEGORIES } from '../data'

const CONDITIONS = ['Any', 'New', 'Like New', 'Good', 'Fair']

export default function Browse() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [condition, setCondition] = useState('Any')
  const [openOnly, setOpenOnly] = useState(false)

  const filtered = LISTINGS.filter(l => {
    const matchSearch = l.title.toLowerCase().includes(search.toLowerCase()) || l.wants.toLowerCase().includes(search.toLowerCase())
    const matchCat = category === 'All' || l.category === category
    const matchCond = condition === 'Any' || l.condition === condition
    const matchOpen = !openOnly || l.openToOffers
    return matchSearch && matchCat && matchCond && matchOpen
  })

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em' }}>Browse Listings</h1>
        <p className="text-sm" style={{ color: 'var(--color-muted-foreground)' }}>Find items listed by UNC Charlotte students ready to trade.</p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'var(--color-muted-foreground)' }}>🔍</span>
          <input
            type="text"
            placeholder="Search listings or wanted items…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border outline-none focus:ring-2"
            style={{
              borderColor: 'var(--color-border)',
              borderRadius: 'var(--radius)',
              background: 'var(--color-card)',
              fontFamily: 'var(--font-body)',
              '--tw-ring-color': 'var(--color-primary)',
            } as React.CSSProperties}
          />
        </div>
        <select
          value={condition}
          onChange={e => setCondition(e.target.value)}
          className="px-3 py-2.5 text-sm border outline-none"
          style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius)', background: 'var(--color-card)', fontFamily: 'var(--font-body)' }}
        >
          {CONDITIONS.map(c => <option key={c}>{c}</option>)}
        </select>
        <label className="flex items-center gap-2 text-sm cursor-pointer" style={{ fontFamily: 'var(--font-sans)' }}>
          <input type="checkbox" checked={openOnly} onChange={e => setOpenOnly(e.target.checked)} style={{ accentColor: 'var(--color-primary)' }} />
          Open to offers only
        </label>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className="text-xs px-3 py-1.5 font-medium transition-colors"
            style={{
              fontFamily: 'var(--font-sans)',
              borderRadius: '999px',
              border: '1px solid',
              borderColor: category === cat ? 'var(--color-primary)' : 'var(--color-border)',
              background: category === cat ? 'var(--color-primary)' : 'var(--color-card)',
              color: category === cat ? 'white' : 'var(--color-muted-foreground)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="text-xs mb-5" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>
        Showing <strong>{filtered.length}</strong> listing{filtered.length !== 1 ? 's' : ''}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20" style={{ color: 'var(--color-muted-foreground)' }}>
          <div className="text-4xl mb-3">🔍</div>
          <div className="text-sm" style={{ fontFamily: 'var(--font-sans)' }}>No listings match your filters.</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {filtered.map(l => (
            <Link key={l.id} to={`/listing/${l.id}`} className="no-underline group">
              <div className="rounded-lg border overflow-hidden transition-shadow hover:shadow-md h-full flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
                <div className="h-44 overflow-hidden flex-shrink-0" style={{ background: 'var(--color-muted)' }}>
                  <img src={l.image} alt={l.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>{l.category}</span>
                    <span className="text-xs px-2 py-0.5 rounded font-medium" style={{ background: 'var(--color-secondary)', color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>{l.condition}</span>
                  </div>
                  <h3 className="text-sm font-semibold mb-1 leading-snug" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-foreground)' }}>{l.title}</h3>
                  <p className="text-xs leading-relaxed mb-3 flex-1" style={{ color: 'var(--color-muted-foreground)' }}>{l.description.slice(0, 80)}…</p>
                  <div className="flex items-center gap-1 text-xs mb-3" style={{ color: 'var(--color-muted-foreground)' }}>
                    <span>Wants:</span>
                    <span className="font-medium truncate" style={{ color: l.openToOffers ? 'var(--color-primary)' : 'var(--color-foreground)' }}>
                      {l.openToOffers ? '🟢 Open to offers' : l.wants}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>{l.seller} · {l.postedDaysAgo}d ago</span>
                    <span className="text-xs font-semibold" style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>View →</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
