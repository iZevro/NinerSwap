import { useState } from 'react'
import { useParams, Link } from 'react-router'
import { LISTINGS } from '../data'

export default function ListingDetail() {
  const { id } = useParams()
  const listing = LISTINGS.find(l => l.id === id)
  const [offerText, setOfferText] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!listing) {
    return (
      <div className="max-w-6xl mx-auto px-5 py-20 text-center">
        <div className="text-4xl mb-3">🤷</div>
        <p className="text-sm" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>Listing not found.</p>
        <Link to="/browse" className="text-sm font-semibold no-underline mt-4 inline-block" style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>← Back to browse</Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8 text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>
        <Link to="/" className="no-underline hover:underline" style={{ color: 'var(--color-muted-foreground)' }}>Home</Link>
        <span>/</span>
        <Link to="/browse" className="no-underline hover:underline" style={{ color: 'var(--color-muted-foreground)' }}>Browse</Link>
        <span>/</span>
        <span style={{ color: 'var(--color-foreground)' }}>{listing.title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Left — image + details */}
        <div className="md:col-span-7 flex flex-col gap-6">
          {/* Image */}
          <div className="rounded-lg overflow-hidden h-72 md:h-96" style={{ background: 'var(--color-muted)' }}>
            <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
          </div>

          {/* Title + meta */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs px-2.5 py-1 rounded font-medium" style={{ background: 'var(--color-secondary)', color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>{listing.category}</span>
              <span className="text-xs px-2.5 py-1 rounded font-medium border" style={{ borderColor: 'var(--color-border)', color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>{listing.condition}</span>
              {listing.openToOffers && (
                <span className="text-xs px-2.5 py-1 rounded font-medium" style={{ background: '#e6f4ec', color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>🟢 Open to offers</span>
              )}
            </div>
            <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em' }}>{listing.title}</h1>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted-foreground)' }}>{listing.description}</p>
          </div>

          {/* What they want */}
          <div className="p-4 rounded-lg border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-secondary)' }}>
            <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-primary)' }}>Requesting in exchange</div>
            <div className="text-sm font-medium" style={{ fontFamily: 'var(--font-sans)' }}>
              {listing.openToOffers ? 'Open to any reasonable offer' : listing.wants}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {listing.tags.map(t => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'var(--color-muted)', color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Right — seller + trade offer */}
        <div className="md:col-span-5 flex flex-col gap-5">
          {/* Seller card */}
          <div className="rounded-lg border p-5" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
            <div className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-muted-foreground)' }}>Listed by</div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: 'var(--color-primary)', color: 'white', fontFamily: 'var(--font-sans)' }}>
                {listing.seller[0]}
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ fontFamily: 'var(--font-sans)' }}>{listing.seller}</div>
                <div className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>{listing.sellerYear}</div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs pt-3 border-t" style={{ borderColor: 'var(--color-border)', color: 'var(--color-muted-foreground)' }}>
              <span>Posted {listing.postedDaysAgo}d ago</span>
              <span>·</span>
              <span>UNC Charlotte</span>
            </div>
          </div>

          {/* Trade offer form */}
          {submitted ? (
            <div className="rounded-lg border p-6 text-center" style={{ borderColor: 'var(--color-border)', background: '#e6f4ec' }}>
              <div className="text-3xl mb-3">✅</div>
              <div className="text-sm font-semibold mb-1" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-primary)' }}>Trade offer sent!</div>
              <div className="text-xs" style={{ color: 'var(--color-muted-foreground)' }}>
                {listing.seller.split(' ')[0]} will review your offer. You'll be notified when they respond.
              </div>
              <button onClick={() => setSubmitted(false)} className="mt-4 text-xs underline" style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>
                Send another offer
              </button>
            </div>
          ) : (
            <div className="rounded-lg border p-5" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
              <div className="text-sm font-semibold mb-1" style={{ fontFamily: 'var(--font-sans)' }}>Propose a Trade</div>
              <div className="text-xs mb-4" style={{ color: 'var(--color-muted-foreground)' }}>Describe what you're offering in exchange.</div>
              <textarea
                value={offerText}
                onChange={e => setOfferText(e.target.value)}
                placeholder="e.g. I have a MATH 2164 textbook (8th ed.) in good condition that I'd like to trade…"
                rows={4}
                className="w-full text-sm p-3 border outline-none resize-none mb-3"
                style={{
                  borderColor: 'var(--color-border)',
                  borderRadius: 'var(--radius)',
                  fontFamily: 'var(--font-body)',
                  background: 'var(--color-background)',
                }}
              />
              <button
                disabled={!offerText.trim()}
                onClick={() => setSubmitted(true)}
                className="w-full py-2.5 text-sm font-semibold transition-opacity"
                style={{
                  fontFamily: 'var(--font-sans)',
                  background: offerText.trim() ? 'var(--color-primary)' : 'var(--color-muted)',
                  color: offerText.trim() ? 'white' : 'var(--color-muted-foreground)',
                  borderRadius: 'var(--radius)',
                  opacity: offerText.trim() ? 1 : 0.6,
                  cursor: offerText.trim() ? 'pointer' : 'not-allowed',
                }}
              >
                Submit Trade Offer
              </button>
            </div>
          )}

          {/* Trade rules */}
          <div className="rounded-lg p-4 border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-background)' }}>
            <div className="text-xs font-semibold mb-2" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-muted-foreground)' }}>Trade rules</div>
            <ul className="text-xs leading-relaxed space-y-1" style={{ color: 'var(--color-muted-foreground)' }}>
              <li>🏫 Swaps must be completed on UNC Charlotte campus</li>
              <li>✅ Both parties must confirm completion</li>
              <li>🔒 Completed trades are final and non-revocable</li>
              <li>⚠️ Misrepresented items may be reported</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
