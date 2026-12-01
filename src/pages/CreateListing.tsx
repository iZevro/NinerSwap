import { useState } from 'react'
import { Link } from 'react-router'
import { CATEGORIES } from '../data'

const CONDITIONS = ['New', 'Like New', 'Good', 'Fair']
const CATS = CATEGORIES.filter(c => c !== 'All')

export default function CreateListing() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [condition, setCondition] = useState('')
  const [wants, setWants] = useState('')
  const [openToOffers, setOpenToOffers] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const valid = title.trim() && description.trim() && category && condition && (openToOffers || wants.trim())

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24 text-center">
        <div className="text-5xl mb-6">🎉</div>
        <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em' }}>Listing posted!</h2>
        <p className="text-sm mb-8" style={{ color: 'var(--color-muted-foreground)' }}>
          Your item is now live for other UNC Charlotte students to find and offer trades.
        </p>
        <div className="flex flex-col gap-3">
          <Link to="/browse" className="text-sm px-6 py-3 font-semibold no-underline text-center" style={{ fontFamily: 'var(--font-sans)', background: 'var(--color-primary)', color: 'white', borderRadius: 'var(--radius)' }}>
            Browse Listings
          </Link>
          <button onClick={() => { setTitle(''); setDescription(''); setCategory(''); setCondition(''); setWants(''); setOpenToOffers(false); setSubmitted(false) }}
            className="text-sm px-6 py-3 font-semibold"
            style={{ fontFamily: 'var(--font-sans)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius)', color: 'var(--color-foreground)' }}>
            Post another item
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.02em' }}>List an Item</h1>
        <p className="text-sm" style={{ color: 'var(--color-muted-foreground)' }}>Tell other 49ers what you have and what you'd like in return.</p>
      </div>

      <form className="flex flex-col gap-6" onSubmit={e => { e.preventDefault(); if (valid) setSubmitted(true) }}>
        {/* Item title */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: 'var(--font-sans)' }}>Item title <span style={{ color: 'var(--color-accent)' }}>*</span></label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="e.g. ITCS 2214 Data Structures Textbook (8th ed.)"
            className="w-full px-4 py-2.5 text-sm border outline-none"
            style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius)', fontFamily: 'var(--font-body)', background: 'var(--color-card)' }}
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: 'var(--font-sans)' }}>Description <span style={{ color: 'var(--color-accent)' }}>*</span></label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Describe the item's condition, edition, included accessories, etc."
            rows={4}
            className="w-full px-4 py-2.5 text-sm border outline-none resize-none"
            style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius)', fontFamily: 'var(--font-body)', background: 'var(--color-card)' }}
          />
        </div>

        {/* Category + condition */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: 'var(--font-sans)' }}>Category <span style={{ color: 'var(--color-accent)' }}>*</span></label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border outline-none"
              style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius)', fontFamily: 'var(--font-body)', background: 'var(--color-card)' }}
            >
              <option value="">Select…</option>
              {CATS.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: 'var(--font-sans)' }}>Condition <span style={{ color: 'var(--color-accent)' }}>*</span></label>
            <select
              value={condition}
              onChange={e => setCondition(e.target.value)}
              className="w-full px-4 py-2.5 text-sm border outline-none"
              style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius)', fontFamily: 'var(--font-body)', background: 'var(--color-card)' }}
            >
              <option value="">Select…</option>
              {CONDITIONS.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>

        {/* What you want */}
        <div className="p-5 rounded-lg border" style={{ borderColor: 'var(--color-border)', background: 'var(--color-secondary)' }}>
          <div className="text-sm font-semibold mb-1" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-primary)' }}>What do you want in exchange?</div>
          <div className="text-xs mb-4" style={{ color: 'var(--color-muted-foreground)' }}>Specify an item or check "Open to offers" to let others propose anything.</div>

          <label className="flex items-center gap-2 mb-3 cursor-pointer text-sm" style={{ fontFamily: 'var(--font-sans)' }}>
            <input type="checkbox" checked={openToOffers} onChange={e => setOpenToOffers(e.target.checked)} style={{ accentColor: 'var(--color-primary)' }} />
            Open to any offer
          </label>

          {!openToOffers && (
            <input
              type="text"
              value={wants}
              onChange={e => setWants(e.target.value)}
              placeholder="e.g. MATH 2164 Linear Algebra textbook"
              className="w-full px-4 py-2.5 text-sm border outline-none"
              style={{ borderColor: 'var(--color-border)', borderRadius: 'var(--radius)', fontFamily: 'var(--font-body)', background: 'var(--color-card)' }}
            />
          )}
        </div>

        {/* Photo placeholder */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ fontFamily: 'var(--font-sans)' }}>Photos <span className="font-normal" style={{ color: 'var(--color-muted-foreground)' }}>(optional)</span></label>
          <div
            className="w-full h-28 flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer"
            style={{ borderColor: 'var(--color-border)', background: 'var(--color-background)' }}
          >
            <span className="text-2xl mb-1">📷</span>
            <span className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>Click to upload photos</span>
            <span className="text-xs" style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-sans)' }}>PNG, JPG up to 10MB</span>
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={!valid}
            className="flex-1 py-3 text-sm font-semibold transition-opacity"
            style={{
              fontFamily: 'var(--font-sans)',
              background: valid ? 'var(--color-primary)' : 'var(--color-muted)',
              color: valid ? 'white' : 'var(--color-muted-foreground)',
              borderRadius: 'var(--radius)',
              opacity: valid ? 1 : 0.5,
              cursor: valid ? 'pointer' : 'not-allowed',
            }}
          >
            Post Listing
          </button>
          <Link
            to="/browse"
            className="px-6 py-3 text-sm font-semibold no-underline"
            style={{ fontFamily: 'var(--font-sans)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius)', color: 'var(--color-foreground)' }}
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
