import { Link } from 'react-router'
import { LISTINGS } from '../data'

const PERKS = [
  { icon: '🔄', title: 'Propose a Trade', body: 'Browse listings and submit offers directly to other 49ers.' },
  { icon: '📋', title: 'List What You Have', body: 'Post items with a specific want or mark them open to any offer.' },
  { icon: '✅', title: 'Confirm On Campus', body: 'Both parties confirm the in-person swap. Completed trades are final.' },
  { icon: '🔒', title: '49ers Only', body: 'Authenticated UNC Charlotte accounts keep the community trusted.' },
]

export default function Home() {
  const recent = LISTINGS.slice(0, 3)

  return (
    <div>
      {/* HERO */}
      <section className="border-b" style={{ borderColor: 'var(--color-border)', background: 'var(--color-primary)' }}>
        <div className="max-w-6xl mx-auto px-5 py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'rgba(179,163,105,0.2)', color: 'var(--color-accent)', fontFamily: 'var(--font-sans)' }}>
              ⚡ Student-to-student trading platform
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-5" style={{ fontFamily: 'var(--font-sans)', color: 'white', letterSpacing: '-0.03em' }}>
              Swap what you<br />
              have. Get what<br />
              <span style={{ color: 'var(--color-accent)' }}>you need.</span>
            </h1>
            <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
              NINER Swap is the dedicated trading platform for UNC Charlotte students. No ads. No middlemen. Just 49ers exchanging items directly with each other.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/browse"
                className="text-sm px-6 py-3 font-semibold no-underline transition-opacity hover:opacity-90"
                style={{ fontFamily: 'var(--font-sans)', background: 'var(--color-accent)', color: 'var(--color-accent-foreground)', borderRadius: 'var(--radius)' }}
              >
                Browse Listings →
              </Link>
              <Link
                to="/create"
                className="text-sm px-6 py-3 font-semibold no-underline"
                style={{ fontFamily: 'var(--font-sans)', border: '1px solid rgba(255,255,255,0.25)', color: 'white', borderRadius: 'var(--radius)' }}
              >
                + List an Item
              </Link>
            </div>
          </div>

          {/* Mock card stack */}
          <div className="hidden md:block relative">
            <div className="absolute -top-3 -right-3 w-64 h-40 rounded-lg border" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.12)' }} />
            <div className="absolute -top-1.5 -right-1.5 w-64 h-40 rounded-lg border" style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.15)' }} />
            <div className="relative w-64 rounded-lg p-5 border" style={{ background: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded flex items-center justify-center text-sm" style={{ background: 'var(--color-secondary)' }}>📚</div>
                <div>
                  <div className="text-xs font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-foreground)' }}>ITCS 2214 Textbook</div>
                  <div className="text-xs" style={{ color: 'var(--color-muted-foreground)' }}>Jesse M. · Junior, CS</div>
                </div>
              </div>
              <div className="text-xs mb-3" style={{ color: 'var(--color-muted-foreground)' }}>Wants: MATH 2164 textbook</div>
              <div className="flex items-center justify-between">
                <span className="text-xs px-2 py-0.5 rounded font-medium" style={{ background: 'var(--color-secondary)', color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>Good</span>
                <span className="text-xs font-semibold" style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>Offer Trade →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-b py-16" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex items-center gap-3 mb-10">
            <span className="text-xs uppercase tracking-widest font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-primary)' }}>How It Works</span>
            <span className="flex-1 h-px" style={{ background: 'var(--color-border)' }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {PERKS.map((p, i) => (
              <div key={p.title} className="p-5 rounded-lg border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
                <div className="text-2xl mb-3">{p.icon}</div>
                <div className="flex items-start gap-2 mb-2">
                  <span className="text-xs font-mono font-bold mt-0.5" style={{ color: 'var(--color-muted-foreground)' }}>0{i + 1}</span>
                  <h3 className="text-sm font-semibold" style={{ fontFamily: 'var(--font-sans)' }}>{p.title}</h3>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--color-muted-foreground)' }}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT LISTINGS */}
      <section className="border-b py-16" style={{ borderColor: 'var(--color-border)' }}>
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-primary)' }}>Recent Listings</span>
              <span className="flex-1 h-px w-16" style={{ background: 'var(--color-border)' }} />
            </div>
            <Link to="/browse" className="text-xs font-semibold no-underline" style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {recent.map(l => (
              <Link key={l.id} to={`/listing/${l.id}`} className="no-underline group">
                <div className="rounded-lg border overflow-hidden transition-shadow hover:shadow-md" style={{ borderColor: 'var(--color-border)', background: 'var(--color-card)' }}>
                  <div className="h-40 overflow-hidden bg-gray-100">
                    <img src={l.image} alt={l.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>{l.category}</span>
                      <span className="text-xs px-2 py-0.5 rounded font-medium" style={{ background: 'var(--color-secondary)', color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>{l.condition}</span>
                    </div>
                    <h3 className="text-sm font-semibold mb-2 leading-snug" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-foreground)' }}>{l.title}</h3>
                    <div className="flex items-center gap-1 text-xs" style={{ color: 'var(--color-muted-foreground)' }}>
                      <span>Wants:</span>
                      <span className="font-medium truncate" style={{ color: l.openToOffers ? 'var(--color-primary)' : 'var(--color-foreground)' }}>
                        {l.openToOffers ? 'Open to offers' : l.wants}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT BANNER */}
      <section className="py-16" style={{ background: 'var(--color-secondary)' }}>
        <div className="max-w-3xl mx-auto px-5 text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-primary)', letterSpacing: '-0.02em' }}>
            Built by 49ers, for 49ers
          </h2>
          <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--color-muted-foreground)' }}>
            NINER Swap was created to solve a real gap: UNC Charlotte students have no dedicated, structured platform to trade with one another. Existing tools like Facebook Marketplace or informal group chats are general-purpose, ad-supported, or unreliable. NINER Swap focuses on on-campus, peer-to-peer item exchange with clear trade status and confirmation.
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {['Jesse', 'Keith', 'Khai', 'Richie', 'Aiden'].map(m => (
              <span key={m} className="text-xs px-3 py-1.5 rounded-full font-semibold" style={{ background: 'var(--color-primary)', color: 'white', fontFamily: 'var(--font-sans)' }}>
                {m}
              </span>
            ))}
          </div>
          <div className="mt-4 text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>Group 2 · ITCS Capstone</div>
        </div>
      </section>
    </div>
  )
}
