import { useState } from 'react';
import {
  ArrowLeftRight,
  CalendarClock,
  Gift,
  Heart,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { formatINR } from '../utils/validation';
import SvgProductFallback from './SvgProductFallback';

export default function ItemDetailModal({
  item,
  onClose,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  user,
  onOpenAuth,
  onNotify,
}) {
  const [rentalWeeks, setRentalWeeks] = useState(1);
  const [swapOffer, setSwapOffer] = useState('');

  if (!item) return null;

  const handleConfirmAction = () => {
    if ((item.service === 'EXCHANGE' || item.service === 'DONATE') && !user) {
      onOpenAuth();
      onNotify(`Verify your @iitd.ac.in email via OTP to ${item.service === 'EXCHANGE' ? 'propose a swap' : 'claim donated items'}.`);
      return;
    }

    if (item.service === 'EXCHANGE' && !swapOffer.trim()) {
      onNotify('Enter the textbook or item you want to offer in exchange.');
      return;
    }

    onAddToCart(item, {
      rentalWeeks: item.service === 'RENT' ? rentalWeeks : 1,
      swapNote: item.service === 'EXCHANGE' ? swapOffer.trim() : undefined,
    });
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="modal-panel wide"
        style={{ padding: 0, overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          }}
        >
          {/* Left Studio Visual */}
          <div
            style={{
              background: item.backdrop || '#222',
              minHeight: '280px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', maxHeight: '420px' }}
              />
            ) : (
              <SvgProductFallback type={item.svgType} />
            )}

            <span
              className={`service-tag ${item.service}`}
              style={{ position: 'absolute', top: '14px', left: '14px' }}
            >
              {item.service}
            </span>
          </div>

          {/* Right Info & Action */}
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10.5px',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.08em',
                  }}
                >
                  {item.category} · {item.createdAt}
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '20px',
                    fontWeight: 700,
                    marginTop: '4px',
                    lineHeight: 1.2,
                  }}
                >
                  {item.title}
                </h2>
              </div>

              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  className={`fav-btn ${isFavorite ? 'active' : ''}`}
                  onClick={() => onToggleFavorite(item.id)}
                  aria-label="Toggle favorite"
                >
                  <Heart size={15} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close item details"
                  style={{ padding: '6px', color: 'var(--text-secondary)' }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Pricing */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              {item.service === 'BUY' && (
                <>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '22px', fontWeight: 700 }}>
                    {formatINR(item.price)}
                  </span>
                  {item.mrp && (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                      MRP {formatINR(item.mrp)}
                    </span>
                  )}
                </>
              )}
              {item.service === 'RENT' && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 700, color: '#86efac' }}>
                  {formatINR(item.rentPerWeek)} / week · {formatINR(item.rentPerDay)} / day
                </span>
              )}
              {item.service === 'EXCHANGE' && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '18px', fontWeight: 700, color: '#93c5fd' }}>
                  SWAP ({item.swapFor})
                </span>
              )}
              {item.service === 'DONATE' && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 700, color: '#fde68a' }}>
                  FREE · SENIOR DONATION
                </span>
              )}
            </div>

            <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
              {item.description}
            </p>

            {/* Seller & Hostel Meta */}
            <div
              style={{
                padding: '12px',
                borderRadius: '8px',
                background: '#111114',
                border: '1px solid var(--border-hairline)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '12.5px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#4ade80' }}>
                <ShieldCheck size={14} />
                <span>
                  Verified IITD Student ·{' '}
                  <strong style={{ fontFamily: 'var(--font-mono)' }}>{item.sellerEntry}</strong>
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: 'var(--text-secondary)' }}>
                <MapPin size={14} />
                <span>
                  {item.hostel} ({item.wing}) · {item.condition}
                </span>
              </div>
            </div>

            {/* Service-Specific Controls */}
            {item.service === 'RENT' && (
              <div>
                <div className="field-label">Select Rental Duration</div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[1, 2, 4, 12].map((w) => (
                    <button
                      key={w}
                      type="button"
                      className={`service-chip ${rentalWeeks === w ? 'active' : ''}`}
                      onClick={() => setRentalWeeks(w)}
                    >
                      {w === 12 ? '1 Sem (12w)' : `${w} wk${w > 1 ? 's' : ''}`}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Refundable hostel ID deposit: {formatINR(item.deposit || 300)} · +5% rental fee
                </div>
              </div>
            )}

            {item.service === 'EXCHANGE' && (
              <div>
                <label htmlFor="swap-offer" className="field-label">
                  What are you offering in exchange?
                </label>
                <input
                  id="swap-offer"
                  type="text"
                  className="field-input"
                  value={swapOffer}
                  onChange={(e) => setSwapOffer(e.target.value)}
                  placeholder="e.g. Cormen CLRS Algorithms 4th Ed."
                />
              </div>
            )}

            <button type="button" className="primary-btn" onClick={handleConfirmAction}>
              {item.service === 'BUY' && <ShoppingBag size={15} />}
              {item.service === 'RENT' && <CalendarClock size={15} />}
              {item.service === 'EXCHANGE' && <ArrowLeftRight size={15} />}
              {item.service === 'DONATE' && <Gift size={15} />}

              {item.service === 'BUY' && `Add to Cart · ${formatINR(item.price)}`}
              {item.service === 'RENT' &&
                `Book Rental · ${formatINR(item.rentPerWeek * rentalWeeks)}`}
              {item.service === 'EXCHANGE' && 'Send Swap Request (₹0 Fee)'}
              {item.service === 'DONATE' && 'Claim Donated Item (Free)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
