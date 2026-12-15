import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { formatHostelLabel, IITD_HOSTELS } from '../utils/validation';

export default function FilterDrawer({
  isOpen,
  onClose,
  selectedService,
  onSelectService,
  selectedHostel,
  onSelectHostel,
  maxPrice,
  onMaxPriceChange,
  sortBy,
  onSortByChange,
  onlyFeatured,
  onToggleFeatured,
  onResetFilters,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Filter campus listings"
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            padding: '20px 22px',
            borderBottom: '1px solid var(--border-hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SlidersHorizontal size={16} />
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '14px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Campus Filters
            </span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close filters">
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '22px', flex: 1 }}>
          {/* Service Type */}
          <div>
            <div className="field-label">Service Mode</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {['ALL', 'BUY', 'RENT', 'EXCHANGE', 'DONATE'].map((srv) => (
                <button
                  key={srv}
                  type="button"
                  className={`service-chip ${selectedService === srv ? 'active' : ''}`}
                  style={{ justifyContent: 'center', padding: '9px' }}
                  onClick={() => onSelectService(srv)}
                >
                  {srv === 'ALL' ? 'All Services' : srv}
                </button>
              ))}
            </div>
          </div>

          {/* Hostel Filter */}
          <div>
            <label htmlFor="filter-hostel" className="field-label">
              IIT Delhi Hostel
            </label>
            <select
              id="filter-hostel"
              className="field-input"
              value={selectedHostel}
              onChange={(e) => onSelectHostel(e.target.value)}
            >
              <option value="ALL">All 17 IITD Hostels</option>
              {IITD_HOSTELS.map((h) => (
                <option key={h} value={h}>
                  {formatHostelLabel(h)}
                </option>
              ))}
            </select>
          </div>

          {/* Max Price */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span className="field-label" style={{ marginBottom: 0 }}>
                Max Price
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                ₹{maxPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min={500}
              max={12000}
              step={250}
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#f4f4f6' }}
            />
          </div>

          {/* Sort By */}
          <div>
            <label htmlFor="filter-sort" className="field-label">
              Sort By
            </label>
            <select
              id="filter-sort"
              className="field-input"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
            >
              <option value="FEATURED">Featured &amp; Boosted First</option>
              <option value="PRICE_ASC">Price: Low to High</option>
              <option value="PRICE_DESC">Price: High to Low</option>
            </select>
          </div>

          {/* Boosted / Featured Only */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 14px',
              borderRadius: '8px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              cursor: 'pointer',
              fontSize: '13px',
            }}
          >
            <span>Promoted / Boosted Listings Only</span>
            <input
              type="checkbox"
              checked={onlyFeatured}
              onChange={onToggleFeatured}
              style={{ width: '16px', height: '16px', accentColor: '#f4f4f6' }}
            />
          </label>
        </div>

        <div
          style={{
            padding: '18px 22px',
            borderTop: '1px solid var(--border-hairline)',
            display: 'flex',
            gap: '10px',
          }}
        >
          <button
            type="button"
            className="secondary-btn"
            style={{ flex: 1 }}
            onClick={onResetFilters}
          >
            <RotateCcw size={13} />
            Reset
          </button>
          <button type="button" className="primary-btn" style={{ flex: 1.4 }} onClick={onClose}>
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
