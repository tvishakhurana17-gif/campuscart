import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { INITIAL_CATALOG } from './data/catalog';
import Sidebar from './components/Sidebar';
import CategoryBar from './components/CategoryBar';
import BentoGrid from './components/BentoGrid';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import FilterDrawer from './components/FilterDrawer';
import ItemDetailModal from './components/ItemDetailModal';
import SellModal from './components/SellModal';
import ServicesView from './components/ServicesView';
import AboutUsView from './components/AboutUsView';
import MyListingsView from './components/MyListingsView';
import ContactSupportView from './components/ContactSupportView';

const STORAGE_USER_KEY = 'campuscart_iitd_user_v1';
const STORAGE_CART_KEY = 'campuscart_iitd_cart_v1';
const STORAGE_FAVS_KEY = 'campuscart_iitd_favs_v1';
const STORAGE_ITEMS_KEY = 'campuscart_iitd_items_v3';
const STORAGE_TICKETS_KEY = 'campuscart_iitd_tickets_v1';

const INITIAL_TICKETS = [
  {
    id: 'SUP-1042',
    entryNumber: '2026AM11151',
    category: 'Order / Pickup Handover Issue',
    referenceId: 'CC-319204',
    priority: 'NORMAL',
    description: 'Rescheduled bicycle pickup at Satpura Stand due to evening quiz.',
    status: 'RESOLVED',
    createdAt: '2d ago',
  },
];

export default function App() {
  const [activePage, setActivePage] = useState('SHOP');
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeService, setActiveService] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHostel, setSelectedHostel] = useState('ALL');
  const [maxPrice, setMaxPrice] = useState(12000);
  const [sortBy, setSortBy] = useState('FEATURED');
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const [catalog, setCatalog] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ITEMS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_CATALOG;
    } catch {
      return INITIAL_CATALOG;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [{ item: INITIAL_CATALOG[0], quantity: 1, rentalWeeks: 1 }];
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FAVS_KEY);
      return saved ? JSON.parse(saved) : ['cc-bike-04'];
    } catch {
      return ['cc-bike-04'];
    }
  });

  const [tickets, setTickets] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TICKETS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_TICKETS;
    } catch {
      return INITIAL_TICKETS;
    }
  });

  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [toast, setToast] = useState(null);

  const searchInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(catalog));
    } catch {
      // ignore
    }
  }, [catalog]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TICKETS_KEY, JSON.stringify(tickets));
    } catch {
      // ignore
    }
  }, [tickets]);

  // Keyboard shortcuts: "/" focuses search, "Escape" closes modals/drawers
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setActivePage('SHOP');
        setTimeout(() => searchInputRef.current?.focus(), 40);
      }
      if (e.key === 'Escape') {
        setAuthOpen(false);
        setCartOpen(false);
        setFiltersOpen(false);
        setSellOpen(false);
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = catalog.filter((item) => {
      if (item.status === 'SOLD') return false;
      if (activeCategory !== 'ALL' && item.category !== activeCategory) return false;
      if (activeService !== 'ALL' && item.service !== activeService) return false;
      if (selectedHostel !== 'ALL' && item.hostel !== selectedHostel) return false;
      if (onlyFeatured && !item.featured) return false;
      if (onlyFavorites && !favorites.includes(item.id)) return false;

      const effectivePrice =
        item.service === 'RENT' ? item.rentPerWeek || 0 : item.price || 0;
      if (effectivePrice > maxPrice) return false;

      if (q) {
        const hay = `${item.title} ${item.category} ${item.hostel} ${item.sellerEntry} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'PRICE_ASC') {
      return [...list].sort(
        (a, b) => (a.price || a.rentPerWeek || 0) - (b.price || b.rentPerWeek || 0)
      );
    }
    if (sortBy === 'PRICE_DESC') {
      return [...list].sort(
        (a, b) => (b.price || b.rentPerWeek || 0) - (a.price || a.rentPerWeek || 0)
      );
    }
    return list;
  }, [
    catalog,
    activeCategory,
    activeService,
    selectedHostel,
    onlyFeatured,
    onlyFavorites,
    favorites,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const activeFilterCount =
    (activeCategory !== 'ALL' ? 1 : 0) +
    (activeService !== 'ALL' ? 1 : 0) +
    (selectedHostel !== 'ALL' ? 1 : 0) +
    (maxPrice < 12000 ? 1 : 0) +
    (onlyFeatured ? 1 : 0) +
    (onlyFavorites ? 1 : 0);

  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);
  const myListingsCount = user
    ? catalog.filter((item) => item.sellerEntry === user.entryNumber).length
    : 0;

  const handleToggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (item, options = {}) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id
            ? {
                ...c,
                quantity: c.quantity + 1,
                rentalWeeks: options.rentalWeeks ?? c.rentalWeeks,
                swapNote: options.swapNote ?? c.swapNote,
              }
            : c
        );
      }
      return [
        ...prev,
        {
          item,
          quantity: 1,
          rentalWeeks: options.rentalWeeks || 1,
          swapNote: options.swapNote,
        },
      ];
    });
    notify(`Added "${item.title}" to CampusCart.`);
  };

  const handleUpdateQty = (item, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((c) => c.item.id !== item.id));
      return;
    }
    setCart((prev) => {
      const exists = prev.some((c) => c.item.id === item.id);
      if (!exists) {
        return [...prev, { item, quantity: nextQty, rentalWeeks: 1 }];
      }
      return prev.map((c) =>
        c.item.id === item.id ? { ...c, quantity: nextQty } : c
      );
    });
  };

  const handleQuickAction = (item) => {
    const inCart = cart.some((c) => c.item.id === item.id);
    if (inCart) {
      setCartOpen(true);
    } else if (item.service === 'BUY') {
      handleAddToCart(item);
    } else {
      setSelectedItem(item);
    }
  };

  const handleCreateListing = (newItem) => {
    setCatalog((prev) => [{ ...newItem, status: 'ACTIVE' }, ...prev]);
    setActivePage('MY_LISTINGS');
    notify(`Published "${newItem.title}" to IIT Delhi Marketplace!`);
  };

  const handleUpdateListing = (id, patch) => {
    setCatalog((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
    if (patch.status === 'SOLD') {
      setCart((prev) => prev.filter((c) => c.item.id !== id));
    }
  };

  const handleDeleteListing = (id) => {
    setCatalog((prev) => prev.filter((item) => item.id !== id));
    setCart((prev) => prev.filter((c) => c.item.id !== id));
    setFavorites((prev) => prev.filter((fid) => fid !== id));
  };

  const handleResetFilters = () => {
    setActiveCategory('ALL');
    setActiveService('ALL');
    setSelectedHostel('ALL');
    setMaxPrice(12000);
    setSortBy('FEATURED');
    setOnlyFeatured(false);
    setOnlyFavorites(false);
    setSearchQuery('');
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={(page) => setActivePage(page)}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onSignOut={() => {
          setUser(null);
          notify('Signed out of IIT Delhi session.');
        }}
        onOpenSearch={() => {
          setActivePage('SHOP');
          setTimeout(() => searchInputRef.current?.focus(), 60);
        }}
        onOpenFavorites={() => {
          setActivePage('SHOP');
          setOnlyFavorites((prev) => !prev);
        }}
        favoritesCount={favorites.length}
        onlyFavorites={onlyFavorites}
        onOpenCart={() => setCartOpen(true)}
        cartCount={cartCount}
        myListingsCount={myListingsCount}
        onOpenSellModal={() => setSellOpen(true)}
      />

      <main className="main-workspace">
        {activePage === 'SHOP' && (
          <>
            <CategoryBar
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              activeFilterCount={activeFilterCount}
              onToggleFilters={() => setFiltersOpen(true)}
            />
            <BentoGrid
              items={filteredItems}
              activeService={activeService}
              onSelectService={setActiveService}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              searchInputRef={searchInputRef}
              onlyFavorites={onlyFavorites}
              onClearFavoritesFilter={() => setOnlyFavorites(false)}
              cart={cart}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onSelectItem={(item) => setSelectedItem(item)}
              onQuickAction={handleQuickAction}
              onUpdateQty={handleUpdateQty}
              onNavigate={(p) => setActivePage(p)}
              onOpenAuth={() => setAuthOpen(true)}
              user={user}
            />
          </>
        )}

        {activePage === 'SERVICES' && (
          <ServicesView
            onExploreService={(srv) => {
              setActivePage('SHOP');
              setActiveCategory('ALL');
              setActiveService(srv);
            }}
          />
        )}

        {activePage === 'MY_LISTINGS' && (
          <MyListingsView
            catalog={catalog}
            user={user}
            onOpenAuth={() => setAuthOpen(true)}
            onOpenSellModal={() => setSellOpen(true)}
            onUpdateListing={handleUpdateListing}
            onDeleteListing={handleDeleteListing}
            onNotify={notify}
          />
        )}

        {activePage === 'ABOUT' && (
          <AboutUsView
            onOpenAuth={() => setAuthOpen(true)}
            user={user}
            onNavigate={(p) => setActivePage(p)}
          />
        )}

        {activePage === 'CONTACT' && (
          <ContactSupportView
            user={user}
            tickets={tickets}
            onCreateTicket={(ticket) => setTickets((prev) => [ticket, ...prev])}
            onResolveTicket={(ticketId) =>
              setTickets((prev) =>
                prev.map((t) => (t.id === ticketId ? { ...t, status: 'RESOLVED' } : t))
              )
            }
            onNotify={notify}
          />
        )}
      </main>

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onVerifySuccess={(verifiedUser) => {
          setUser(verifiedUser);
          notify(`Verified IIT Delhi student ${verifiedUser.entryNumber} (${verifiedUser.hostel})`);
        }}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={(id) => setCart((prev) => prev.filter((c) => c.item.id !== id))}
        onClearCart={() => setCart([])}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onNotify={notify}
      />

      <FilterDrawer
        isOpen={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        selectedService={activeService}
        onSelectService={setActiveService}
        selectedHostel={selectedHostel}
        onSelectHostel={setSelectedHostel}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        onlyFeatured={onlyFeatured}
        onToggleFeatured={() => setOnlyFeatured((prev) => !prev)}
        onResetFilters={handleResetFilters}
      />

      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        isFavorite={selectedItem ? favorites.includes(selectedItem.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onNotify={notify}
      />

      <SellModal
        isOpen={sellOpen}
        onClose={() => setSellOpen(false)}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onCreateListing={handleCreateListing}
        onNotify={notify}
      />

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <CheckCircle2 size={16} style={{ color: '#4ade80', flexShrink: 0 }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
