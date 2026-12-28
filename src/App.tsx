import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, ShieldCheck, ShoppingCart, X } from 'lucide-react';
import { AccountDrawer } from './components/AccountDrawer';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { BottomAppMenu, BottomTab } from './components/BottomAppMenu';
import { CartDrawer } from './components/CartDrawer';
import { CompoundViewer } from './components/CompoundViewer';
import { DepartmentsSection } from './components/DepartmentsSection';
import { DispatchAndPrices } from './components/DispatchAndPrices';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ProductsSection } from './components/ProductsSection';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ReviewsContactSection } from './components/ReviewsContactSection';
import { SplashScreen } from './components/SplashScreen';
import {
  CartItem,
  CustomerReview,
  FACTORY_PHOTOS,
  INITIAL_REVIEWS,
  ProductCatalogItem,
  RecordedOrder,
} from './data/factoryData';
import {
  buildWhatsAppChatUrl,
  DEFAULT_REFERRAL_CODE,
  FACTORY_EMAIL,
  FACTORY_LOCATION,
  PHONE_DISPLAY,
  PHONE_TEL_LINK,
} from './utils/download';

const STORAGE_KEYS = {
  cart: 'glw_cart_v1',
  orders: 'glw_orders_v1',
  reviews: 'glw_reviews_v1',
  referral: 'glw_referral_code_v1',
  visits: 'glw_ref_visits_v1',
  shares: 'glw_ref_shares_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [highlightedDeptId, setHighlightedDeptId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [activeBottomTab, setActiveBottomTab] = useState<BottomTab>('home');

  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [orders, setOrders] = useState<RecordedOrder[]>(() =>
    readStorage<RecordedOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [reviews, setReviews] = useState<CustomerReview[]>(() =>
    readStorage<CustomerReview[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS)
  );
  const [referralCode, setReferralCode] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.referral, DEFAULT_REFERRAL_CODE)
  );
  const [referralVisits, setReferralVisits] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.visits, 0)
  );
  const [referralShares, setReferralShares] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.shares, 0)
  );

  // Capture ?ref=GIFTNKIRUKA (or any referral code) from URL on visit
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const refParam = params.get('ref');
    if (refParam && refParam.trim()) {
      const normalized = refParam.trim().toUpperCase();
      setReferralCode(normalized);
      try {
        window.localStorage.setItem(STORAGE_KEYS.referral, JSON.stringify(normalized));
        if (normalized === DEFAULT_REFERRAL_CODE) {
          setReferralVisits((prev) => {
            const next = prev + 1;
            window.localStorage.setItem(STORAGE_KEYS.visits, JSON.stringify(next));
            return next;
          });
        }
      } catch {
        // Ignore storage quota issues
      }
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota issues on restricted browsers
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota issues
    }
  }, [reviews]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.referral, JSON.stringify(referralCode));
    } catch {
      // Ignore storage quota issues
    }
  }, [referralCode]);

  const overviewPhoto = FACTORY_PHOTOS[0];
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleOpenPhotoById = (photoId: string) => {
    const idx = FACTORY_PHOTOS.findIndex((photo) => photo.id === photoId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const handleJumpToDepartment = (departmentId: string) => {
    setHighlightedDeptId(departmentId);
    const el = document.getElementById(departmentId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      setHighlightedDeptId((current) => (current === departmentId ? null : current));
    }, 2800);
  };

  const handleAddToCart = (product: ProductCatalogItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          unitPrice: product.priceNaira,
          quantity: 1,
          packSizeLabel: product.packSizeLabel,
          imageUrl: product.imageUrl,
        },
      ];
    });
  };

  const handleOrderNowProduct = (product: ProductCatalogItem) => {
    handleAddToCart(product);
    setCartOpen(true);
    setActiveBottomTab('cart');
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleRecordOrder = (order: RecordedOrder) => {
    setOrders((prev) => [order, ...prev]);
  };

  const handleUpdateOrderStatus = (
    orderId: string,
    status: RecordedOrder['status']
  ) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
  };

  const handleAddReview = (review: CustomerReview) => {
    setReviews((prev) => [review, ...prev]);
  };

  const handleShareReferral = () => {
    setReferralShares((prev) => {
      const next = prev + 1;
      try {
        window.localStorage.setItem(STORAGE_KEYS.shares, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectBottomTab = (tab: BottomTab) => {
    setActiveBottomTab(tab);
    setMobileMenuOpen(false);
    if (tab === 'home') {
      setCartOpen(false);
      setAccountOpen(false);
      scrollToSection('home');
    } else if (tab === 'shop') {
      setCartOpen(false);
      setAccountOpen(false);
      scrollToSection('products');
    } else if (tab === 'cart') {
      setAccountOpen(false);
      setCartOpen(true);
    } else if (tab === 'reviews') {
      setCartOpen(false);
      setAccountOpen(false);
      scrollToSection('reviews');
    } else if (tab === 'account') {
      setCartOpen(false);
      setAccountOpen(true);
    }
  };

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#products', label: 'Products' },
    { href: '#departments', label: 'Departments' },
    { href: '#order', label: 'Order' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col overflow-x-hidden">
      <SplashScreen />

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <a
            href="#home"
            onClick={() => setActiveBottomTab('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <img
              src="/pwa-192x192.png"
              alt="Gift & Light Water app icon"
              className="w-8 h-8 rounded-lg border border-slate-200 shrink-0"
            />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0f4c81]">
              Gift &amp; Light Water
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#0f4c81] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton variant="header" className="hidden sm:inline-flex" />

            <button
              type="button"
              onClick={() => {
                setCartOpen(true);
                setActiveBottomTab('cart');
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] rounded-lg bg-[#0f4c81] hover:bg-[#0c3c66] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={`Open cart with ${totalCartCount} items`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="font-mono text-xs bg-white/20 px-1.5 py-0.5 rounded tabular-nums">
                {totalCartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 min-w-[42px] min-h-[42px] rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2.5"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 min-h-[46px] flex items-center rounded-lg text-sm font-medium text-slate-700 hover:bg-[#f4f7fb] hover:text-[#0f4c81]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAccountOpen(true);
                  setActiveBottomTab('account');
                }}
                className="px-3 py-2.5 min-h-[46px] flex items-center rounded-lg text-sm font-medium text-[#0f4c81] bg-[#e8f1fa] cursor-pointer text-left"
              >
                Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAdminOpen(true);
                }}
                className="px-3 py-2.5 min-h-[46px] flex items-center rounded-lg text-sm font-medium text-slate-700 hover:bg-[#f4f7fb] cursor-pointer text-left"
              >
                Admin Dashboard
              </button>
            </div>
            <PWAInstallButton variant="full" />
          </nav>
        )}
      </header>

      <main className="flex-1">
        <CompoundViewer
          overviewPhoto={overviewPhoto}
          onOpenFullscreen={() => setLightboxIndex(0)}
          onJumpToDepartment={handleJumpToDepartment}
          onOrderNow={() => scrollToSection('order')}
        />

        <div className="px-4 sm:px-8 pt-6 pb-2 bg-[#f4f7fb] sm:hidden">
          <PWAInstallButton variant="full" />
        </div>

        <ProductsSection
          onAddToCart={handleAddToCart}
          onOrderNow={handleOrderNowProduct}
          onOpenPhoto={handleOpenPhotoById}
        />

        <DepartmentsSection
          onOpenPhoto={handleOpenPhotoById}
          highlightedDeptId={highlightedDeptId}
        />

        <DispatchAndPrices
          onOpenStorePhoto={() => handleOpenPhotoById('store-loading-buses')}
          referralCode={referralCode}
          onRecordOrder={handleRecordOrder}
        />

        <ReviewsContactSection
          reviews={reviews}
          onAddReview={handleAddReview}
          activeReferralCode={referralCode}
          onShareReferral={handleShareReferral}
        />
      </main>

      <footer className="bg-[#f4f7fb] border-t border-slate-200 pt-10 pb-24 lg:pb-10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2">
                <img
                  src="/pwa-192x192.png"
                  alt="Gift & Light Water app icon"
                  className="w-7 h-7 rounded-md border border-slate-200 shrink-0"
                />
                <p className="font-display text-base font-bold text-slate-950">
                  Gift &amp; Light Water Factory
                </p>
              </div>
              <p className="text-sm text-slate-600 mt-1">
                {FACTORY_LOCATION} · Pure Sachet Water &amp; Bottled Water
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
                <a
                  href={`mailto:${FACTORY_EMAIL}`}
                  className="hover:text-[#0f4c81] hover:underline"
                >
                  {FACTORY_EMAIL}
                </a>
                <a
                  href={PHONE_TEL_LINK}
                  className="inline-flex items-center gap-1 hover:text-[#0f4c81] font-mono"
                >
                  <Phone className="w-3 h-3" />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href={buildWhatsAppChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-700 font-medium hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              {FACTORY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="hover:text-[#0f4c81] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {photo.id === 'compound-overview'
                    ? 'Full Compound'
                    : photo.id === 'gate-cashier-sales'
                      ? 'Gate & Cashier'
                      : photo.id === 'bottled-water-line'
                        ? 'Bottled Line'
                        : photo.id === 'sachet-water-line'
                          ? 'Sachet Line'
                          : photo.id === 'store-loading-buses'
                            ? 'Store & Buses'
                            : 'Management & QC'}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} Gift &amp; Light Water, Abakaliki. All rights
              reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <PWAInstallButton variant="header" />
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0f4c81] font-medium cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Dashboard ({DEFAULT_REFERRAL_CODE})
              </button>
            </div>
          </div>
        </div>
      </footer>

      <BottomAppMenu
        activeTab={activeBottomTab}
        cartCount={totalCartCount}
        onSelectTab={handleSelectBottomTab}
      />

      <OfflineIndicator />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => {
          setCartOpen(false);
          setActiveBottomTab('home');
        }}
        items={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
        referralCode={referralCode}
        onReferralChange={setReferralCode}
        onRecordOrder={handleRecordOrder}
      />

      <AccountDrawer
        isOpen={accountOpen}
        onClose={() => {
          setAccountOpen(false);
          setActiveBottomTab('home');
        }}
        orders={orders}
        referralCode={referralCode}
        onShareReferral={handleShareReferral}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <AdminDashboardModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        referralVisits={referralVisits}
        referralShares={referralShares}
        onShareClick={handleShareReferral}
      />

      <PhotoLightbox
        photos={FACTORY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
