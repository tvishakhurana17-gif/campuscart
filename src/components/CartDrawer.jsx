import { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { calculateOrderFees, formatINR } from '../utils/validation';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemove,
  onClearCart,
  user,
  onOpenAuth,
  onNotify,
}) {
  const [checkedOutOrder, setCheckedOutOrder] = useState(null);

  if (!isOpen) return null;

  const summary = calculateOrderFees(cart);

  const handleCheckout = () => {
    if (!user) {
      onOpenAuth();
      onNotify('Please verify your @iitd.ac.in email via OTP to confirm campus handover.');
      return;
    }
    const orderCode = `CC-${Math.floor(100000 + Math.random() * 900000)}`;
    setCheckedOutOrder({
      orderCode,
      total: summary.total,
      itemCount: cart.reduce((acc, c) => acc + c.quantity, 0),
      buyerEntry: user.entryNumber,
      hostel: user.hostel,
    });
    onClearCart();
    onNotify(`Campus pickup confirmed (${orderCode}) for ${user.entryNumber}!`);
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="CampusCart shopping bag"
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div
          style={{
            padding: '20px 22px',
            borderBottom: '1px solid var(--border-hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={18} />
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '15px',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                Your CampusCart
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                IIT Delhi Hostel-to-Hostel Handover
              </div>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close cart">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {checkedOutOrder ? (
            <div
              className="surface-card"
              style={{
                borderColor: 'rgba(74, 222, 128, 0.35)',
                background: 'rgba(74, 222, 128, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#4ade80',
                  fontWeight: 700,
                  fontSize: '13px',
                }}
              >
                <CheckCircle2 size={18} />
                Campus Pickup Scheduled
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '18px', fontWeight: 700 }}>
                {checkedOutOrder.orderCode}
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Seller notifications sent to verified IITD Entry Numbers. Meet at{' '}
                <strong style={{ color: 'var(--text-primary)' }}>{checkedOutOrder.hostel}</strong>{' '}
                guard desk or LHC courtyard for cashless/UPI handover.
              </p>
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  setCheckedOutOrder(null);
                  onClose();
                }}
              >
                Continue Browsing
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '40px 12px',
                gap: '10px',
              }}
            >
              <ShoppingBag size={30} style={{ color: 'var(--text-muted)' }} />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600 }}>
                Your bag is empty
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: '30ch' }}>
                Add textbooks, a scientific calculator, lab coat, or hostel gear from IIT Delhi peers.
              </p>
            </div>
          ) : (
            cart.map((entry) => {
              const { item, quantity, rentalWeeks = 1, swapNote } = entry;
              const linePrice =
                item.service === 'BUY'
                  ? item.price * quantity
                  : item.service === 'RENT'
                    ? item.rentPerWeek * rentalWeeks * quantity
                    : 0;

              return (
                <div
                  key={item.id}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-hairline)',
                    borderRadius: '10px',
                    padding: '12px',
                    display: 'flex',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '66px',
                      height: '66px',
                      borderRadius: '7px',
                      overflow: 'hidden',
                      background: item.backdrop || '#222',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#aaa' }}>
                        {item.service}
                      </span>
                    )}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '12.5px',
                          fontWeight: 600,
                          lineHeight: 1.3,
                        }}
                      >
                        {item.title}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                        style={{ color: 'var(--text-muted)', flexShrink: 0 }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '3px' }}>
                      <span className={`service-tag ${item.service}`} style={{ padding: '2px 6px', fontSize: '8.5px', marginRight: '6px' }}>
                        {item.service}
                      </span>
                      {item.hostel}
                    </div>

                    {item.service === 'RENT' && (
                      <div style={{ fontSize: '11px', color: '#86efac', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                        Duration: {rentalWeeks} week{rentalWeeks > 1 ? 's' : ''}
                      </div>
                    )}

                    {swapNote && (
                      <div style={{ fontSize: '11px', color: '#93c5fd', marginTop: '4px' }}>
                        Offer: {swapNote}
                      </div>
                    )}

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '10px',
                      }}
                    >
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 700 }}>
                        {formatINR(linePrice)}
                      </div>

                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          border: '1px solid var(--border-hairline)',
                          borderRadius: '6px',
                          background: '#111114',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item, quantity - 1)}
                          style={{ padding: '4px 8px', color: 'var(--text-secondary)' }}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ padding: '0 8px', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item, quantity + 1)}
                          style={{ padding: '4px 8px', color: 'var(--text-secondary)' }}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Fee Breakdown (Demonstrating Revenue Streams Transparently) */}
        {cart.length > 0 && (
          <div
            style={{
              padding: '18px 22px',
              borderTop: '1px solid var(--border-hairline)',
              background: '#131316',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px' }}>
              {summary.buySubtotal > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>Items Subtotal</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{formatINR(summary.buySubtotal)}</span>
                </div>
              )}
              {summary.rentSubtotal > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>Rental Subtotal</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{formatINR(summary.rentSubtotal)}</span>
                </div>
              )}
              {summary.transactionCommission > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>Transaction Commission (2%)</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>
                    {formatINR(summary.transactionCommission)}
                  </span>
                </div>
              )}
              {summary.rentalCommission > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>Rental Commission (5%)</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>
                    {formatINR(summary.rentalCommission)}
                  </span>
                </div>
              )}
              {(summary.exchangeCount > 0 || summary.donateCount > 0) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#86efac' }}>
                  <span>Exchange / Donate Platform Fee</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>₹0</span>
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '8px',
                  borderTop: '1px solid var(--border-hairline)',
                  fontSize: '15px',
                  fontWeight: 700,
                }}
              >
                <span>Total Payable</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{formatINR(summary.total)}</span>
              </div>
            </div>

            {!user && (
              <div
                style={{
                  fontSize: '11.5px',
                  color: '#fde68a',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ShieldCheck size={14} />
                <span>IITD email OTP verification required at checkout</span>
              </div>
            )}

            <button type="button" className="primary-btn" onClick={handleCheckout}>
              {user ? `Confirm Pickup · ${user.entryNumber}` : 'Verify IITD ID & Confirm'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
