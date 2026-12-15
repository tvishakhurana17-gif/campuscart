import { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Package,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { formatHostelLabel, formatINR, IITD_HOSTELS } from '../utils/validation';
import SvgProductFallback from './SvgProductFallback';

export default function MyListingsView({
  catalog,
  user,
  onOpenAuth,
  onOpenSellModal,
  onUpdateListing,
  onDeleteListing,
  onNotify,
}) {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [editingItem, setEditingItem] = useState(null);

  if (!user) {
    return (
      <div className="page-container">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="section-kicker">MY LISTINGS · SELLER DASHBOARD</div>
          <h1 className="section-heading">Manage Your Campus Listings</h1>
          <p className="section-lead">
            Sign in with your verified IIT Delhi Entry Number (e.g.{' '}
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
              2026AM11151
            </span>
            ) to edit prices, boost visibility, mark items as sold, or remove listings.
          </p>
        </div>

        <div
          className="surface-card"
          style={{
            maxWidth: '520px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            borderColor: 'rgba(74, 222, 128, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4ade80', fontWeight: 700 }}>
            <ShieldCheck size={18} />
            <span>IIT Delhi Email OTP Verification Required</span>
          </div>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            Only the verified student who posted a listing can edit or remove it. Sign in with your{' '}
            <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
              @iitd.ac.in
            </strong>{' '}
            email (e.g. am1261151@am.iitd.ac.in → 2026AM11151) to unlock your personal Seller Studio.
          </p>
          <button type="button" className="primary-btn" onClick={onOpenAuth}>
            Sign In with IITD Email OTP
          </button>
        </div>
      </div>
    );
  }

  const myItems = catalog.filter((item) => item.sellerEntry === user.entryNumber);
  const activeCount = myItems.filter((i) => i.status !== 'SOLD').length;
  const soldCount = myItems.filter((i) => i.status === 'SOLD').length;
  const boostedCount = myItems.filter((i) => i.featured && i.status !== 'SOLD').length;

  const visibleItems = myItems.filter((item) => {
    if (statusFilter === 'ACTIVE') return item.status !== 'SOLD';
    if (statusFilter === 'SOLD') return item.status === 'SOLD';
    return true;
  });

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingItem) return;
    const numericPrice =
      editingItem.service === 'DONATE' ? 0 : Math.max(0, Number(editingItem.priceInput) || 0);

    onUpdateListing(editingItem.id, {
      title: editingItem.title.trim() || 'Untitled Listing',
      category: editingItem.category,
      service: editingItem.service,
      price: editingItem.service === 'BUY' || editingItem.service === 'EXCHANGE' ? numericPrice : 0,
      rentPerWeek: editingItem.service === 'RENT' ? numericPrice : editingItem.rentPerWeek,
      rentPerDay:
        editingItem.service === 'RENT'
          ? Math.max(15, Math.round(numericPrice / 4))
          : editingItem.rentPerDay,
      condition: editingItem.condition,
      hostel: editingItem.hostel,
      description: editingItem.description,
    });
    setEditingItem(null);
    onNotify('Listing updated successfully.');
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
        }}
      >
        <div>
          <div className="section-kicker" style={{ color: '#4ade80' }}>
            VERIFIED SELLER · {user.entryNumber} · {user.email} ({user.hostel})
          </div>
          <h1 className="section-heading" style={{ marginTop: '4px' }}>
            My Listings
          </h1>
          <p className="section-lead">
            Edit prices, toggle ₹49 Featured Boosts, mark items sold, or post new items for free.
          </p>
        </div>

        <button
          type="button"
          className="primary-btn"
          style={{ width: 'auto', padding: '11px 18px' }}
          onClick={onOpenSellModal}
        >
          <Plus size={15} />
          Post New Item (Free)
        </button>
      </div>

      {/* Summary Metrics */}
      <div className="grid-4">
        <div className="surface-card">
          <div className="section-kicker">TOTAL LISTED</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '26px', fontWeight: 700, marginTop: '6px' }}>
            {myItems.length}
          </div>
        </div>
        <div className="surface-card">
          <div className="section-kicker">ACTIVE ON CAMPUS</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '26px', fontWeight: 700, color: '#4ade80', marginTop: '6px' }}>
            {activeCount}
          </div>
        </div>
        <div className="surface-card">
          <div className="section-kicker">SOLD / HANDED OVER</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '26px', fontWeight: 700, color: '#93c5fd', marginTop: '6px' }}>
            {soldCount}
          </div>
        </div>
        <div className="surface-card">
          <div className="section-kicker">FEATURED BOOSTED</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '26px', fontWeight: 700, color: '#fbbf24', marginTop: '6px' }}>
            {boostedCount}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        {[
          { id: 'ALL', label: `All (${myItems.length})` },
          { id: 'ACTIVE', label: `Active (${activeCount})` },
          { id: 'SOLD', label: `Sold / Completed (${soldCount})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`service-chip ${statusFilter === tab.id ? 'active' : ''}`}
            onClick={() => setStatusFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Listings Table/Cards */}
      {visibleItems.length === 0 ? (
        <div
          className="surface-card"
          style={{
            textAlign: 'center',
            padding: '48px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <Package size={30} style={{ color: 'var(--text-muted)' }} />
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 600 }}>
            No listings in this view yet
          </div>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', maxWidth: '40ch' }}>
            Post textbooks, a calculator, lab coat, cycle, or hostel lamp in under 30 seconds for ₹0.
          </p>
          <button
            type="button"
            className="secondary-btn"
            onClick={onOpenSellModal}
          >
            <Plus size={14} />
            Create Your First Listing
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {visibleItems.map((item) => {
            const isSold = item.status === 'SOLD';
            const displayPrice =
              item.service === 'RENT'
                ? `${formatINR(item.rentPerWeek || 0)}/wk`
                : item.service === 'DONATE'
                  ? 'FREE'
                  : formatINR(item.price || 0);

            return (
              <div
                key={item.id}
                className="surface-card my-listing-row"
                style={{
                  opacity: isSold ? 0.72 : 1,
                }}
              >
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      width: '74px',
                      height: '74px',
                      borderRadius: '8px',
                      background: item.backdrop || '#222428',
                      overflow: 'hidden',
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
                      <SvgProductFallback type={item.svgType} />
                    )}
                  </div>

                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span className={`service-tag ${item.service}`}>{item.service}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '9.5px',
                          fontWeight: 700,
                          padding: '3px 7px',
                          borderRadius: '5px',
                          background: isSold
                            ? 'rgba(147, 197, 253, 0.14)'
                            : 'rgba(74, 222, 128, 0.14)',
                          color: isSold ? '#93c5fd' : '#4ade80',
                          border: `1px solid ${
                            isSold ? 'rgba(147, 197, 253, 0.3)' : 'rgba(74, 222, 128, 0.3)'
                          }`,
                        }}
                      >
                        {isSold ? 'SOLD / COMPLETED' : 'ACTIVE'}
                      </span>
                      {item.featured && !isSold && (
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '9.5px',
                            fontWeight: 700,
                            padding: '3px 7px',
                            borderRadius: '5px',
                            background: 'rgba(251, 191, 36, 0.14)',
                            color: '#fbbf24',
                            border: '1px solid rgba(251, 191, 36, 0.3)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <Sparkles size={10} />
                          BOOSTED
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '16px',
                        fontWeight: 700,
                        marginTop: '6px',
                      }}
                    >
                      {item.title}
                    </div>
                    <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '3px' }}>
                      <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                        {displayPrice}
                      </strong>{' '}
                      · {item.category} · {item.hostel} · {item.condition}
                    </div>
                  </div>
                </div>

                {/* Action Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() =>
                      setEditingItem({
                        ...item,
                        priceInput: String(
                          item.service === 'RENT' ? item.rentPerWeek || 0 : item.price || 0
                        ),
                      })
                    }
                  >
                    <Edit3 size={13} />
                    Edit
                  </button>

                  {!isSold && (
                    <button
                      type="button"
                      className="secondary-btn"
                      style={{
                        borderColor: item.featured ? 'rgba(251, 191, 36, 0.5)' : undefined,
                        color: item.featured ? '#fbbf24' : undefined,
                      }}
                      onClick={() => {
                        onUpdateListing(item.id, { featured: !item.featured });
                        onNotify(
                          item.featured
                            ? 'Removed Featured Boost.'
                            : 'Featured Bento Boost activated (₹49 / 7 days)!'
                        );
                      }}
                    >
                      <Sparkles size={13} />
                      {item.featured ? 'Unboost' : 'Boost ₹49'}
                    </button>
                  )}

                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => {
                      onUpdateListing(item.id, { status: isSold ? 'ACTIVE' : 'SOLD' });
                      onNotify(isSold ? 'Listing relisted as Active.' : 'Marked as Sold / Completed.');
                    }}
                  >
                    {isSold ? <RotateCcw size={13} /> : <CheckCircle2 size={13} />}
                    {isSold ? 'Relist' : 'Mark Sold'}
                  </button>

                  <button
                    type="button"
                    className="secondary-btn"
                    style={{ color: '#fb7185', borderColor: 'rgba(251, 113, 133, 0.3)' }}
                    onClick={() => {
                      onDeleteListing(item.id);
                      onNotify(`Deleted "${item.title}".`);
                    }}
                    aria-label={`Delete ${item.title}`}
                  >
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Listing Modal */}
      {editingItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Edit listing"
          onClick={() => setEditingItem(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: 700 }}>
                Edit Your Listing
              </h2>
              <button type="button" onClick={() => setEditingItem(null)} aria-label="Close edit modal">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label htmlFor="edit-title" className="field-label">Title</label>
                <input
                  id="edit-title"
                  type="text"
                  className="field-input"
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label htmlFor="edit-service" className="field-label">Service</label>
                  <select
                    id="edit-service"
                    className="field-input"
                    value={editingItem.service}
                    onChange={(e) => setEditingItem({ ...editingItem, service: e.target.value })}
                  >
                    <option value="BUY">Buy &amp; Sell</option>
                    <option value="RENT">Rent (Weekly)</option>
                    <option value="EXCHANGE">Exchange</option>
                    <option value="DONATE">Donate</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-cat" className="field-label">Category</label>
                  <select
                    id="edit-cat"
                    className="field-input"
                    value={editingItem.category}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  >
                    {CATEGORIES.filter((c) => c.id !== 'ALL').map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {editingItem.service !== 'DONATE' && (
                <div>
                  <label htmlFor="edit-price" className="field-label">
                    {editingItem.service === 'RENT' ? 'Weekly Rent (₹)' : 'Price (₹)'}
                  </label>
                  <input
                    id="edit-price"
                    type="number"
                    min={0}
                    className="field-input mono"
                    value={editingItem.priceInput}
                    onChange={(e) => setEditingItem({ ...editingItem, priceInput: e.target.value })}
                  />
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label htmlFor="edit-hostel" className="field-label">Hostel</label>
                  <select
                    id="edit-hostel"
                    className="field-input"
                    value={editingItem.hostel}
                    onChange={(e) => setEditingItem({ ...editingItem, hostel: e.target.value })}
                  >
                    {IITD_HOSTELS.map((h) => (
                      <option key={h} value={h}>{formatHostelLabel(h)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="edit-cond" className="field-label">Condition</label>
                  <input
                    id="edit-cond"
                    type="text"
                    className="field-input"
                    value={editingItem.condition}
                    onChange={(e) => setEditingItem({ ...editingItem, condition: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-desc" className="field-label">Description</label>
                <textarea
                  id="edit-desc"
                  rows={2}
                  className="field-input"
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                />
              </div>

              <button type="submit" className="primary-btn">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
