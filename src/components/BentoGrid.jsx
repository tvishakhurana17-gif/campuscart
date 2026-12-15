import {
  ArrowUpRight,
  Heart,
  Minus,
  Plus,
  Search,
  Sparkles,
  X,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { formatINR } from '../utils/validation';
import { SPONSORED_PARTNERS } from '../data/business';
import SvgProductFallback from './SvgProductFallback';

const SERVICE_FILTERS = [
  { id: 'ALL', label: 'All Services' },
  { id: 'BUY', label: 'Buy & Sell' },
  { id: 'RENT', label: 'Rent' },
  { id: 'EXCHANGE', label: 'Exchange' },
  { id: 'DONATE', label: 'Donate' },
];

function getPriceLabel(item) {
  if (item.service === 'BUY') return formatINR(item.price);
  if (item.service === 'RENT') return `${formatINR(item.rentPerDay)}/day · ${formatINR(item.rentPerWeek)}/wk`;
  if (item.service === 'EXCHANGE') return `SWAP · or ${formatINR(item.price)}`;
  return 'FREE · DONATE';
}

function getActionLabel(item, qtyInCart) {
  if (qtyInCart > 0) return 'IN CART';
  if (item.service === 'BUY') return 'ADD TO CART';
  if (item.service === 'RENT') return 'RENT ITEM';
  if (item.service === 'EXCHANGE') return 'PROPOSE SWAP';
  return 'CLAIM FREE';
}

function ProductCard({
  item,
  variant = 'std',
  qtyInCart,
  isFavorite,
  onToggleFavorite,
  onSelectItem,
  onQuickAction,
  onUpdateQty,
}) {
  const isLight = item.darkText;
  const textColor = isLight ? '#141416' : '#f4f4f6';
  const subColor = isLight ? 'rgba(20, 20, 22, 0.72)' : 'rgba(244, 244, 246, 0.75)';

  return (
    <article
      className={`product-card ${variant}-card`}
      style={{ backgroundColor: item.backdrop || '#1e1e22' }}
      onClick={() => onSelectItem(item)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectItem(item);
        }
      }}
      aria-label={`${item.title} - ${getPriceLabel(item)}`}
    >
      {/* Product Studio Media */}
      <div className="card-media-wrap">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="card-media-img"
            loading={variant === 'hero' ? 'eager' : 'lazy'}
          />
        ) : (
          <SvgProductFallback type={item.svgType} />
        )}
      </div>

      {/* Subtle Bottom Legibility Scrim */}
      <div className={`card-gradient-overlay ${isLight ? 'light' : 'dark'}`} />

      {/* Top Service Pill & Favorite Button */}
      <div className="card-top-meta">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span className={`service-tag ${item.service}`}>{item.service}</span>
          {item.featured && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                padding: '4px 7px',
                borderRadius: '5px',
                background: 'rgba(251, 191, 36, 0.16)',
                border: '1px solid rgba(251, 191, 36, 0.35)',
                color: isLight ? '#92400e' : '#fde68a',
                fontFamily: 'var(--font-mono)',
                fontSize: '9px',
                fontWeight: 700,
                letterSpacing: '0.07em',
              }}
            >
              <Sparkles size={10} />
              BOOSTED
            </span>
          )}
        </div>

        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'active' : ''}`}
          aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(item.id);
          }}
        >
          <Heart size={14} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Bottom Content */}
      <div className="card-content" style={{ color: textColor }}>
        <h3 className="card-title">{item.title}</h3>
        <div className="card-price-row">
          <span className="card-price">{getPriceLabel(item)}</span>
          {item.mrp && item.service === 'BUY' && (
            <span className="card-mrp" style={{ color: subColor }}>
              {formatINR(item.mrp)}
            </span>
          )}
        </div>
        <div className="card-hostel" style={{ color: subColor }}>
          {item.hostel} · <span style={{ fontFamily: 'var(--font-mono)' }}>{item.sellerEntry}</span>
        </div>

        {/* Hero Card Signature Action Bar (Matches Reference) */}
        {variant === 'hero' ? (
          <div
            className="hero-action-bar"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="hero-action-main"
              onClick={() => onQuickAction(item)}
            >
              <span>{getActionLabel(item, qtyInCart)}</span>
              <ArrowUpRight size={16} />
            </button>
            <div className="hero-qty-stepper">
              <button
                type="button"
                className="hero-qty-btn"
                aria-label="Decrease quantity"
                onClick={() => onUpdateQty(item, Math.max(0, qtyInCart - 1))}
              >
                <Minus size={14} />
              </button>
              <span className="hero-qty-val">{qtyInCart > 0 ? qtyInCart : 1}</span>
              <button
                type="button"
                className="hero-qty-btn"
                aria-label="Increase quantity"
                onClick={() => onUpdateQty(item, qtyInCart + 1)}
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div className="card-hover-cta" style={{ color: textColor }}>
            <span>{getActionLabel(item, qtyInCart)}</span>
            <ArrowUpRight size={13} />
          </div>
        )}
      </div>
    </article>
  );
}

export default function BentoGrid({
  items,
  activeService,
  onSelectService,
  searchQuery,
  onSearchChange,
  searchInputRef,
  onlyFavorites,
  onClearFavoritesFilter,
  cart,
  favorites,
  onToggleFavorite,
  onSelectItem,
  onQuickAction,
  onUpdateQty,
  onNavigate,
  onOpenAuth,
  user,
}) {
  const getQty = (id) => {
    const found = cart.find((c) => c.item.id === id);
    return found ? found.quantity : 0;
  };

  // Use asymmetric reference hero grid when we have at least 6 items
  const useHeroBento = items.length >= 6 && activeService === 'ALL' && !searchQuery && !onlyFavorites;

  const heroItem = useHeroBento ? items[0] : null;
  const topThree = useHeroBento ? items.slice(1, 4) : [];
  const midTwo = useHeroBento ? items.slice(4, 6) : [];
  const restItems = useHeroBento ? items.slice(6) : items;

  return (
    <section aria-label="Marketplace catalog">
      {/* Service Strip + Search */}
      <div className="service-strip">
        <div className="service-pills">
          {SERVICE_FILTERS.map((srv) => (
            <button
              key={srv.id}
              type="button"
              className={`service-chip ${activeService === srv.id ? 'active' : ''}`}
              onClick={() => onSelectService(srv.id)}
            >
              {srv.label}
            </button>
          ))}

          {onlyFavorites && (
            <button
              type="button"
              className="service-chip active"
              onClick={onClearFavoritesFilter}
              style={{ background: '#fb7185', borderColor: '#fb7185', color: '#111113' }}
            >
              <Heart size={11} fill="currentColor" />
              Saved Only
              <X size={12} />
            </button>
          )}
        </div>

        <div className="search-inline">
          <Search size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search textbooks, calculator, cycle, hostel..."
            aria-label="Search CampusCart listings"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              style={{ color: 'var(--text-muted)' }}
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Bento Grid Content */}
      <div className="bento-stage">
        {items.length === 0 ? (
          <div
            className="surface-card"
            style={{
              textAlign: 'center',
              padding: '56px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 600 }}>
              No matching campus listings found
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', maxWidth: '42ch' }}>
              Try clearing your filters or searching for textbooks, calculator, lab coat, bicycle, lamp, or mini-fridge.
            </p>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                onSelectService('ALL');
                onSearchChange('');
                if (onlyFavorites) onClearFavoritesFilter();
              }}
            >
              Reset Marketplace View
            </button>
          </div>
        ) : (
          <>
            {useHeroBento && heroItem && (
              <div className="bento-hero-layout">
                {/* Left Hero Card (Matches Aura Smart Camera Slot) */}
                <ProductCard
                  item={heroItem}
                  variant="hero"
                  qtyInCart={getQty(heroItem.id)}
                  isFavorite={favorites.includes(heroItem.id)}
                  onToggleFavorite={onToggleFavorite}
                  onSelectItem={onSelectItem}
                  onQuickAction={onQuickAction}
                  onUpdateQty={onUpdateQty}
                />

                {/* Right Asymmetric Stack */}
                <div className="bento-right-stack">
                  <div className="bento-right-top">
                    {topThree.map((item) => (
                      <ProductCard
                        key={item.id}
                        item={item}
                        variant="top"
                        qtyInCart={getQty(item.id)}
                        isFavorite={favorites.includes(item.id)}
                        onToggleFavorite={onToggleFavorite}
                        onSelectItem={onSelectItem}
                        onQuickAction={onQuickAction}
                        onUpdateQty={onUpdateQty}
                      />
                    ))}
                  </div>

                  <div className="bento-right-mid">
                    {midTwo.map((item) => (
                      <ProductCard
                        key={item.id}
                        item={item}
                        variant="mid"
                        qtyInCart={getQty(item.id)}
                        isFavorite={favorites.includes(item.id)}
                        onToggleFavorite={onToggleFavorite}
                        onSelectItem={onSelectItem}
                        onQuickAction={onQuickAction}
                        onUpdateQty={onUpdateQty}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Secondary Listings Bento Row */}
            {restItems.length > 0 && (
              <div className="bento-secondary-grid">
                {restItems.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    variant="std"
                    qtyInCart={getQty(item.id)}
                    isFavorite={favorites.includes(item.id)}
                    onToggleFavorite={onToggleFavorite}
                    onSelectItem={onSelectItem}
                    onQuickAction={onQuickAction}
                    onUpdateQty={onUpdateQty}
                  />
                ))}
              </div>
            )}

            {/* Campus Bridge & Sponsored Student Partners Bento Row */}
            <div className="campus-banner-grid">
              <div className="bento-info-tile">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div className="section-kicker" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldCheck size={13} style={{ color: '#4ade80' }} />
                    IIT DELHI EXCLUSIVE · EMAIL OTP VERIFIED
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '18px',
                      fontWeight: 700,
                      lineHeight: 1.2,
                    }}
                  >
                    Bridging First-Year Freshers &amp; Final-Year Seniors Across 17 Hostels.
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Save up to ₹14,200 on textbooks, scientific calculators, lab coats, bicycles,
                    lamps, and mini-fridges. Verified strictly via IIT Delhi email OTP (e.g.{' '}
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                      am1261151@am.iitd.ac.in
                    </span>{' '}
                    →{' '}
                    <span style={{ fontFamily: 'var(--font-mono)', color: '#4ade80' }}>
                      2026AM11151
                    </span>
                    ).
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                  {!user && (
                    <button type="button" className="secondary-btn" onClick={onOpenAuth}>
                      Verify IITD Email <ArrowRight size={13} />
                    </button>
                  )}
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => onNavigate('SERVICES')}
                  >
                    Explore 4 Services <ArrowRight size={13} />
                  </button>
                </div>
              </div>

              {SPONSORED_PARTNERS.map((partner) => (
                <div key={partner.id} className="bento-info-tile">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9.5px',
                        letterSpacing: '0.09em',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {partner.tag}
                    </span>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '15px',
                        fontWeight: 600,
                      }}
                    >
                      {partner.name}
                    </div>
                    <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      {partner.offer}
                    </p>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: '#a3b18a',
                      borderTop: '1px solid var(--border-hairline)',
                      paddingTop: '10px',
                    }}
                  >
                    {partner.location}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
