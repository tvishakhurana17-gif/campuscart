import { useState } from 'react';
import { Plus, ShieldCheck, Sparkles, X } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { formatHostelLabel, IITD_HOSTELS } from '../utils/validation';

export default function SellModal({
  isOpen,
  onClose,
  user,
  onOpenAuth,
  onCreateListing,
  onNotify,
}) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('TEXTBOOKS');
  const [service, setService] = useState('BUY');
  const [price, setPrice] = useState('650');
  const [condition, setCondition] = useState('Like New');
  const [hostel, setHostel] = useState(user?.hostel || IITD_HOSTELS[0]);
  const [swapFor, setSwapFor] = useState('');
  const [description, setDescription] = useState('');
  const [boostFeatured, setBoostFeatured] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth();
      onNotify('Please verify your IIT Delhi Entry Number before posting a listing.');
      return;
    }
    if (!title.trim()) {
      onNotify('Please enter an item title.');
      return;
    }

    const numericPrice = service === 'DONATE' ? 0 : Math.max(0, Number(price) || 0);

    onCreateListing({
      id: `cc-user-${Date.now()}`,
      title: title.trim(),
      category,
      service,
      price: service === 'BUY' || service === 'EXCHANGE' ? numericPrice : 0,
      rentPerWeek: service === 'RENT' ? numericPrice : undefined,
      rentPerDay: service === 'RENT' ? Math.max(15, Math.round(numericPrice / 4)) : undefined,
      swapFor: service === 'EXCHANGE' ? swapFor.trim() || 'Open to semester books/gear' : undefined,
      condition,
      featured: boostFeatured,
      backdrop: boostFeatured ? '#282722' : '#222428',
      darkText: false,
      image: null,
      svgType: category === 'BICYCLES & GEAR' ? 'racket' : category === 'LAB & STUDY' ? 'drafter' : 'notes',
      sellerEntry: user.entryNumber,
      sellerName: 'Verified IITD Student',
      hostel,
      wing: 'Verified Hostel',
      description:
        description.trim() ||
        `Listed by verified IIT Delhi student (${user.entryNumber}) from ${hostel}.`,
      tags: [service, boostFeatured ? 'Featured Boost' : 'Free Basic Listing'],
      createdAt: 'Just now',
    });

    setTitle('');
    setDescription('');
    setSwapFor('');
    setBoostFeatured(false);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="List an item on CampusCart"
      onClick={onClose}
    >
      <div className="modal-panel wide" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '18px',
          }}
        >
          <div>
            <div className="section-kicker" style={{ color: '#4ade80' }}>
              BASIC LISTINGS ARE FREE · ₹0 UPFRONT
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '21px', fontWeight: 700, marginTop: '4px' }}>
              Post to IIT Delhi Marketplace
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close listing modal">
            <X size={18} />
          </button>
        </div>

        {!user && (
          <div
            style={{
              marginBottom: '16px',
              padding: '12px 14px',
              borderRadius: '8px',
              background: 'rgba(251, 191, 36, 0.08)',
              border: '1px solid rgba(251, 191, 36, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#fde68a' }}>
              <ShieldCheck size={16} />
              <span>Verify your IITD email (e.g. am1261151@am.iitd.ac.in) via OTP to publish listings.</span>
            </div>
            <button type="button" className="secondary-btn" onClick={onOpenAuth}>
              Verify Now
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label htmlFor="sell-title" className="field-label">
              Item Title
            </label>
            <input
              id="sell-title"
              type="text"
              className="field-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Casio fx-991ES Plus or 1st-Year Mechanics Textbook"
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}>
            <div>
              <label htmlFor="sell-service" className="field-label">
                Service Type
              </label>
              <select
                id="sell-service"
                className="field-input"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="BUY">Buy &amp; Sell</option>
                <option value="RENT">Rent (Weekly)</option>
                <option value="EXCHANGE">Exchange / Swap</option>
                <option value="DONATE">Donate (Free)</option>
              </select>
            </div>

            <div>
              <label htmlFor="sell-cat" className="field-label">
                Category
              </label>
              <select
                id="sell-cat"
                className="field-input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.filter((c) => c.id !== 'ALL').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {service !== 'DONATE' && (
              <div>
                <label htmlFor="sell-price" className="field-label">
                  {service === 'RENT' ? 'Weekly Rent (₹)' : 'Price (₹)'}
                </label>
                <input
                  id="sell-price"
                  type="number"
                  min={0}
                  className="field-input mono"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            )}
          </div>

          {service === 'EXCHANGE' && (
            <div>
              <label htmlFor="sell-swap" className="field-label">
                Desired Item in Exchange
              </label>
              <input
                id="sell-swap"
                type="text"
                className="field-input"
                value={swapFor}
                onChange={(e) => setSwapFor(e.target.value)}
                placeholder="e.g. Digital Electronics textbook or Raspberry Pi"
              />
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}>
            <div>
              <label htmlFor="sell-hostel" className="field-label">
                Pickup Hostel
              </label>
              <select
                id="sell-hostel"
                className="field-input"
                value={hostel}
                onChange={(e) => setHostel(e.target.value)}
              >
                {IITD_HOSTELS.map((h) => (
                  <option key={h} value={h}>
                    {formatHostelLabel(h)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="sell-condition" className="field-label">
                Condition
              </label>
              <select
                id="sell-condition"
                className="field-input"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              >
                <option value="Mint · Barely Used">Mint · Barely Used</option>
                <option value="Like New">Like New</option>
                <option value="Good · Functional">Good · Functional</option>
                <option value="Well Used">Well Used</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="sell-desc" className="field-label">
              Description
            </label>
            <textarea
              id="sell-desc"
              rows={2}
              className="field-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share course codes, purchase year, or pickup timings..."
            />
          </div>

          {/* Optional Paid Featured Boost (Business Model Tie-in) */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 14px',
              borderRadius: '8px',
              background: boostFeatured ? 'rgba(251, 191, 36, 0.08)' : '#111114',
              border: `1px solid ${
                boostFeatured ? 'rgba(251, 191, 36, 0.45)' : 'var(--border-hairline)'
              }`,
              cursor: 'pointer',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 600 }}>
                <Sparkles size={14} style={{ color: '#fbbf24' }} />
                Featured Bento Boost (+₹49 / 7 days)
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Basic listings are ₹0. Upgrade only if you want priority placement for quick hostel move-out.
              </div>
            </div>
            <input
              type="checkbox"
              checked={boostFeatured}
              onChange={(e) => setBoostFeatured(e.target.checked)}
              style={{ width: '16px', height: '16px', accentColor: '#fbbf24' }}
            />
          </label>

          <button type="submit" className="primary-btn">
            <Plus size={15} />
            {boostFeatured ? 'Publish Featured Listing (₹49)' : 'Publish Free Listing (₹0)'}
          </button>
        </form>
      </div>
    </div>
  );
}
