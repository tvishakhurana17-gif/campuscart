import { useState } from 'react';
import {
  ShieldCheck,
  Search,
  Heart,
  ShoppingBag,
  Plus,
  LogOut,
  Store,
  Layers,
  Info,
  LifeBuoy,
  Package,
  Menu,
  X,
} from 'lucide-react';
import BrandMark from './BrandMark';

const NAV_ITEMS = [
  { id: 'SHOP', label: 'SHOP', icon: Store },
  { id: 'SERVICES', label: 'SERVICES', icon: Layers },
  { id: 'MY_LISTINGS', label: 'MY LISTINGS', icon: Package },
  { id: 'ABOUT', label: 'ABOUT US', icon: Info },
  { id: 'CONTACT', label: 'CONTACT / SUPPORT', icon: LifeBuoy },
];

export default function Sidebar({
  activePage,
  onNavigate,
  user,
  onOpenAuth,
  onSignOut,
  onOpenSearch,
  onOpenFavorites,
  favoritesCount,
  onlyFavorites,
  onOpenCart,
  cartCount,
  myListingsCount,
  onOpenSellModal,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = (pageId) => {
    setMobileMenuOpen(false);
    onNavigate(pageId);
  };

  return (
    <>
      {/* Desktop & Tablet Persistent Sidebar */}
      <aside className="sidebar" aria-label="Primary navigation">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Brand Logo */}
          <button
            type="button"
            className="brand-lockup"
            onClick={() => onNavigate('SHOP')}
            title="CampusCart — IIT Delhi"
          >
            <BrandMark size={22} />
            <div>
              <div className="brand-title">CampusCart</div>
              <div className="brand-sub">IIT Delhi Exclusive</div>
            </div>
          </button>

          {/* IIT Delhi Auth Section */}
          <div>
            {user ? (
              <div className="verified-card">
                <div className="verified-badge-row">
                  <ShieldCheck size={13} />
                  <span>IITD Verified</span>
                </div>
                <div className="verified-entry">{user.entryNumber}</div>
                <div className="verified-meta" title={user.email}>
                  {user.email}
                </div>
                <div className="verified-meta">
                  {user.hostel} · {user.deptCode}
                </div>
                <button
                  type="button"
                  onClick={onSignOut}
                  style={{
                    marginTop: '6px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '10px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#9a9aa3',
                    paddingTop: '4px',
                    borderTop: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <LogOut size={11} />
                  Sign out
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="sidebar-link"
                onClick={onOpenAuth}
                style={{ color: '#f4f4f6', fontWeight: 600 }}
              >
                <span>SIGN IN · IITD EMAIL</span>
                <ShieldCheck size={14} style={{ color: '#4ade80' }} />
              </button>
            )}

            <button
              type="button"
              className="sidebar-cta-btn"
              onClick={onOpenSellModal}
            >
              <Plus size={14} />
              List Item · Free
            </button>
          </div>

          {/* Utility Actions */}
          <div className="sidebar-section">
            <button type="button" className="sidebar-link" onClick={onOpenSearch}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                <Search size={13} />
                SEARCH
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  color: 'var(--text-muted)',
                }}
              >
                /
              </span>
            </button>

            <button
              type="button"
              className={`sidebar-link ${onlyFavorites ? 'active' : ''}`}
              onClick={onOpenFavorites}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                <Heart size={13} />
                FAVORITES
              </span>
              {favoritesCount > 0 && (
                <span className="sidebar-pill muted">{favoritesCount}</span>
              )}
            </button>

            <button type="button" className="sidebar-link" onClick={onOpenCart}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                <ShoppingBag size={13} />
                CART
              </span>
              <span className="sidebar-pill">{cartCount}</span>
            </button>
          </div>

          {/* Main Section Nav */}
          <nav className="sidebar-section" aria-label="Marketplace sections">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`sidebar-link ${activePage === item.id ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <span>{item.label}</span>
                {item.id === 'MY_LISTINGS' && user && myListingsCount > 0 && (
                  <span className="sidebar-pill muted">{myListingsCount}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Footer */}
        <div className="sidebar-footer">
          <div>© 2026 CAMPUSCART</div>
          <div style={{ color: 'var(--text-secondary)' }}>Your Campus. Your Marketplace.</div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="mobile-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            style={{
              padding: '6px',
              borderRadius: '6px',
              border: '1px solid var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            <Menu size={17} />
          </button>

          <button
            type="button"
            className="brand-lockup"
            style={{ padding: 0 }}
            onClick={() => onNavigate('SHOP')}
          >
            <BrandMark size={18} />
            <div>
              <div className="brand-title" style={{ fontSize: '15px' }}>
                CampusCart
              </div>
              <div className="brand-sub" style={{ fontSize: '8.5px' }}>
                IIT Delhi · Student Verified
              </div>
            </div>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={onOpenSellModal}
            style={{
              padding: '6px 10px',
              borderRadius: '6px',
              background: '#f4f4f6',
              color: '#111113',
              fontSize: '10.5px',
              fontWeight: 700,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Plus size={12} />
            List
          </button>

          <button
            type="button"
            onClick={user ? onSignOut : onOpenAuth}
            style={{
              padding: '6px 10px',
              borderRadius: '6px',
              border: user
                ? '1px solid rgba(74, 222, 128, 0.35)'
                : '1px solid rgba(255,255,255,0.16)',
              background: user ? 'rgba(74, 222, 128, 0.08)' : 'rgba(255,255,255,0.04)',
              color: user ? '#4ade80' : '#f4f4f6',
              fontFamily: 'var(--font-mono)',
              fontSize: '10.5px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <ShieldCheck size={12} />
            {user ? user.entryNumber : 'IITD Email'}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className="drawer-backdrop"
          style={{ justifyContent: 'flex-start' }}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="drawer-panel"
            style={{ maxWidth: '300px', borderLeft: 'none', borderRight: '1px solid var(--border-strong)', padding: '20px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div className="brand-lockup" style={{ padding: 0 }}>
                <BrandMark size={20} />
                <div>
                  <div className="brand-title">CampusCart</div>
                  <div className="brand-sub">IIT Delhi</div>
                </div>
              </div>
              <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`sidebar-link ${activePage === item.id ? 'active' : ''}`}
                    style={{ padding: '10px 8px' }}
                    onClick={() => handleMobileNav(item.id)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                      <Icon size={14} />
                      {item.label}
                    </span>
                    {item.id === 'MY_LISTINGS' && user && myListingsCount > 0 && (
                      <span className="sidebar-pill muted">{myListingsCount}</span>
                    )}
                  </button>
                );
              })}

              <div style={{ borderTop: '1px solid var(--border-hairline)', margin: '10px 0', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <button
                  type="button"
                  className="sidebar-link"
                  style={{ padding: '10px 8px' }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSearch();
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                    <Search size={14} />
                    SEARCH
                  </span>
                </button>
                <button
                  type="button"
                  className="sidebar-link"
                  style={{ padding: '10px 8px' }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenFavorites();
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                    <Heart size={14} />
                    FAVORITES ({favoritesCount})
                  </span>
                </button>
              </div>
            </div>

            <div className="sidebar-footer">
              <div>© 2026 CAMPUSCART · IIT DELHI</div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <button
          type="button"
          className={`mobile-nav-item ${activePage === 'SHOP' ? 'active' : ''}`}
          onClick={() => onNavigate('SHOP')}
        >
          <Store size={17} />
          <span>Shop</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-item ${activePage === 'MY_LISTINGS' ? 'active' : ''}`}
          onClick={() => onNavigate('MY_LISTINGS')}
        >
          <Package size={17} />
          <span>Listings</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-item ${activePage === 'ABOUT' ? 'active' : ''}`}
          onClick={() => onNavigate('ABOUT')}
        >
          <Info size={17} />
          <span>About</span>
        </button>
        <button
          type="button"
          className={`mobile-nav-item ${activePage === 'CONTACT' ? 'active' : ''}`}
          onClick={() => onNavigate('CONTACT')}
        >
          <LifeBuoy size={17} />
          <span>Support</span>
        </button>
        <button type="button" className="mobile-nav-item" onClick={onOpenCart}>
          <ShoppingBag size={17} />
          <span>Cart ({cartCount})</span>
        </button>
      </nav>
    </>
  );
}
