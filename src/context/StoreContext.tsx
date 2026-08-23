import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Product,
  HeroSlide,
  Article,
  Dealership,
  TestRideBooking,
  Order,
  CartItem,
  StoreSettings,
  ToastMessage,
  CustomerDetails,
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_HERO_SLIDES,
  INITIAL_ARTICLES,
  INITIAL_DEALERSHIPS,
  INITIAL_ORDERS,
  INITIAL_TEST_RIDES,
  INITIAL_STORE_SETTINGS,
} from '../data/initialData';

interface StoreContextType {
  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateStock: (id: string, newStock: number) => void;

  // Hero Slides
  heroSlides: HeroSlide[];
  addHeroSlide: (slide: Omit<HeroSlide, 'id'>) => void;
  updateHeroSlide: (id: string, updated: Partial<HeroSlide>) => void;
  deleteHeroSlide: (id: string) => void;

  // Blog Articles
  articles: Article[];
  addArticle: (article: Omit<Article, 'id'>) => void;
  updateArticle: (id: string, updated: Partial<Article>) => void;
  deleteArticle: (id: string) => void;

  // Dealerships
  dealerships: Dealership[];

  // Test Rides
  testRides: TestRideBooking[];
  bookTestRide: (data: Omit<TestRideBooking, 'id' | 'bookingCode' | 'createdAt' | 'status'>) => TestRideBooking;
  updateTestRideStatus: (id: string, status: TestRideBooking['status']) => void;

  // Orders
  orders: Order[];
  createOrder: (customer: CustomerDetails, paymentMethod: Order['paymentMethod']) => Order;
  updateOrderStatus: (id: string, status: Order['orderStatus']) => void;
  getOrderByIdOrNumber: (query: string) => Order | undefined;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, selectedColor?: string, quantity?: number, options?: { batterySwapPlan?: boolean; performanceTuningPack?: boolean }) => void;
  removeFromCart: (productId: string, selectedColor?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, selectedColor?: string) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartDiscount: number;
  cartTotal: number;
  cartCount: number;
  appliedPromo: string | null;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Currency & Formatter
  currency: 'USD' | 'BDT' | 'EUR';
  setCurrency: (c: 'USD' | 'BDT' | 'EUR') => void;
  formatPrice: (amountInUSD: number) => string;

  // Store Settings
  settings: StoreSettings;
  updateSettings: (newSettings: Partial<StoreSettings>) => void;
  resetToDefaultData: () => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;

  // UI States & Modals
  selectedProductForModal: Product | null;
  setSelectedProductForModal: (p: Product | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isTestRideOpen: boolean;
  setIsTestRideOpen: (open: boolean) => void;
  testRidePreselectedModelId: string | null;
  setTestRidePreselectedModelId: (id: string | null) => void;
  isConfiguratorOpen: boolean;
  setIsConfiguratorOpen: (open: boolean) => void;
  configuratorProduct: Product | null;
  setConfiguratorProduct: (p: Product | null) => void;
  isDealerLocatorOpen: boolean;
  setIsDealerLocatorOpen: (open: boolean) => void;
  isOrderTrackerOpen: boolean;
  setIsOrderTrackerOpen: (open: boolean) => void;
  trackedOrderNumber: string;
  setTrackedOrderNumber: (num: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  selectedArticleForModal: Article | null;
  setSelectedArticleForModal: (a: Article | null) => void;
  isAdminMode: boolean;
  setIsAdminMode: (admin: boolean) => void;
  adminActiveTab: string;
  setAdminActiveTab: (tab: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'beego_products_v5',
  HERO_SLIDES: 'beego_hero_slides_v5',
  ARTICLES: 'beego_articles_v5',
  ORDERS: 'beego_orders_v5',
  TEST_RIDES: 'beego_test_rides_v5',
  SETTINGS: 'beego_settings_v5',
  CART: 'beego_cart_v5',
  WISHLIST: 'beego_wishlist_v5',
  CURRENCY: 'beego_currency_v5',
};

// Helper to sanitize any legacy /src/assets/ paths in cached data
function sanitizeImage(url?: string): string {
  if (!url) return 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80';
  return url.replace('/src/assets/images/', '/images/');
}

function sanitizeProducts(prods: Product[]): Product[] {
  return prods.map(p => ({
    ...p,
    images: (p.images || []).map(sanitizeImage),
    colors: (p.colors || []).map(c => ({
      ...c,
      image: sanitizeImage(c.image),
    })),
  }));
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load state from local storage or defaults
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (saved) {
        return sanitizeProducts(JSON.parse(saved));
      }
      return INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.HERO_SLIDES);
      if (saved) {
        const parsed: HeroSlide[] = JSON.parse(saved);
        return parsed.map(s => ({ ...s, image: sanitizeImage(s.image) }));
      }
      return INITIAL_HERO_SLIDES;
    } catch {
      return INITIAL_HERO_SLIDES;
    }
  });

  const [articles, setArticles] = useState<Article[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ARTICLES);
      if (saved) {
        const parsed: Article[] = JSON.parse(saved);
        return parsed.map(a => ({ ...a, coverImage: sanitizeImage(a.coverImage) }));
      }
      return INITIAL_ARTICLES;
    } catch {
      return INITIAL_ARTICLES;
    }
  });

  const [dealerships] = useState<Dealership[]>(INITIAL_DEALERSHIPS);

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [testRides, setTestRides] = useState<TestRideBooking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TEST_RIDES);
      return saved ? JSON.parse(saved) : INITIAL_TEST_RIDES;
    } catch {
      return INITIAL_TEST_RIDES;
    }
  });

  const [settings, setSettings] = useState<StoreSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      return saved ? JSON.parse(saved) : INITIAL_STORE_SETTINGS;
    } catch {
      return INITIAL_STORE_SETTINGS;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currency, setCurrencyState] = useState<'USD' | 'BDT' | 'EUR'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENCY);
      return (saved as 'USD' | 'BDT' | 'EUR') || 'BDT';
    } catch {
      return 'BDT';
    }
  });

  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // UI Modal States
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTestRideOpen, setIsTestRideOpen] = useState(false);
  const [testRidePreselectedModelId, setTestRidePreselectedModelId] = useState<string | null>(null);
  const [isConfiguratorOpen, setIsConfiguratorOpen] = useState(false);
  const [configuratorProduct, setConfiguratorProduct] = useState<Product | null>(null);
  const [isDealerLocatorOpen, setIsDealerLocatorOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [trackedOrderNumber, setTrackedOrderNumber] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedArticleForModal, setSelectedArticleForModal] = useState<Article | null>(null);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminActiveTab, setAdminActiveTab] = useState('dashboard');

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HERO_SLIDES, JSON.stringify(heroSlides));
    } catch (e) {
      console.error(e);
    }
  }, [heroSlides]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(articles));
    } catch (e) {
      console.error(e);
    }
  }, [articles]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TEST_RIDES, JSON.stringify(testRides));
    } catch (e) {
      console.error(e);
    }
  }, [testRides]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error(e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  const setCurrency = useCallback((c: 'USD' | 'BDT' | 'EUR') => {
    setCurrencyState(c);
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENCY, c);
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Toast Helpers
  const addToast = useCallback((title: string, message: string, type: ToastMessage['type'] = 'success') => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Price formatter with multi-currency support
  const formatPrice = useCallback(
    (amountInUSD: number): string => {
      if (currency === 'BDT') {
        const bdtVal = Math.round(amountInUSD * settings.bdtRate);
        return '৳' + bdtVal.toLocaleString('en-IN');
      } else if (currency === 'EUR') {
        const eurVal = Math.round(amountInUSD * settings.eurRate);
        return '€' + eurVal.toLocaleString('de-DE');
      }
      return '$' + amountInUSD.toLocaleString('en-US');
    },
    [currency, settings.bdtRate, settings.eurRate]
  );

  // Cart actions
  const addToCart = useCallback(
    (
      product: Product,
      selectedColor?: string,
      quantity = 1,
      options?: { batterySwapPlan?: boolean; performanceTuningPack?: boolean }
    ) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.product.id === product.id && item.selectedColor === (selectedColor || product.colors?.[0]?.name)
        );

        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
            batterySwapPlan: options?.batterySwapPlan ?? updated[existingIndex].batterySwapPlan,
            performanceTuningPack: options?.performanceTuningPack ?? updated[existingIndex].performanceTuningPack,
          };
          return updated;
        } else {
          return [
            ...prev,
            {
              product,
              selectedColor: selectedColor || product.colors?.[0]?.name,
              quantity,
              batterySwapPlan: options?.batterySwapPlan,
              performanceTuningPack: options?.performanceTuningPack,
            },
          ];
        }
      });

      addToast('Added to Cart', `${product.name} has been added to your cart.`);
      setIsCartOpen(true);
    },
    [addToast]
  );

  const removeFromCart = useCallback((productId: string, selectedColor?: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && (!selectedColor || item.selectedColor === selectedColor)))
    );
  }, []);

  const updateCartQuantity = useCallback((productId: string, quantity: number, selectedColor?: string) => {
    if (quantity <= 0) {
      setCart((prev) =>
        prev.filter((item) => !(item.product.id === productId && (!selectedColor || item.selectedColor === selectedColor)))
      );
    } else {
      setCart((prev) =>
        prev.map((item) => {
          if (item.product.id === productId && (!selectedColor || item.selectedColor === selectedColor)) {
            return { ...item, quantity };
          }
          return item;
        })
      );
    }
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartSubtotal = cart.reduce((acc, item) => {
    const unitPrice = item.product.salePrice || item.product.price;
    const addOnTotal = (item.batterySwapPlan ? 199 : 0) + (item.performanceTuningPack ? 299 : 0);
    return acc + (unitPrice + addOnTotal) * item.quantity;
  }, 0);

  const cartDiscount = appliedPromo ? Math.round(cartSubtotal * (settings.promoDiscountPercentage / 100)) : 0;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const applyPromoCode = useCallback(
    (code: string): boolean => {
      const clean = code.trim().toUpperCase();
      if (clean === settings.promoDiscountCode.toUpperCase()) {
        setAppliedPromo(clean);
        addToast('Promo Code Applied!', `${settings.promoDiscountPercentage}% discount activated on your order.`);
        return true;
      } else {
        addToast('Invalid Promo Code', 'Please enter a valid coupon code like BEEGOVIP10.', 'error');
        return false;
      }
    },
    [settings.promoDiscountCode, settings.promoDiscountPercentage, addToast]
  );

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
  }, []);

  // Wishlist
  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          addToast('Removed from Wishlist', 'Item removed from your saved favorites.', 'info');
          return prev.filter((id) => id !== productId);
        } else {
          addToast('Saved to Wishlist', 'Item saved to your favorites list.');
          return [...prev, productId];
        }
      });
    },
    [addToast]
  );

  const isInWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  // Product Management (Admin)
  const addProduct = useCallback((product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: 'prod-' + Date.now(),
    };
    setProducts((prev) => [newProduct, ...prev]);
  }, []);

  const updateProduct = useCallback((id: string, updated: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updated } : p)));
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const updateStock = useCallback((id: string, newStock: number) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, newStock) } : p)));
  }, []);

  // Hero Slide Management (Admin)
  const addHeroSlide = useCallback((slide: Omit<HeroSlide, 'id'>) => {
    const newSlide: HeroSlide = {
      ...slide,
      id: 'hero-' + Date.now(),
    };
    setHeroSlides((prev) => [...prev, newSlide]);
  }, []);

  const updateHeroSlide = useCallback((id: string, updated: Partial<HeroSlide>) => {
    setHeroSlides((prev) => prev.map((s) => (s.id === id ? { ...s, ...updated } : s)));
  }, []);

  const deleteHeroSlide = useCallback((id: string) => {
    setHeroSlides((prev) => prev.filter((s) => s.id !== id));
  }, []);

  // Blog Management (Admin)
  const addArticle = useCallback((article: Omit<Article, 'id'>) => {
    const newArt: Article = {
      ...article,
      id: 'art-' + Date.now(),
    };
    setArticles((prev) => [newArt, ...prev]);
  }, []);

  const updateArticle = useCallback((id: string, updated: Partial<Article>) => {
    setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, ...updated } : a)));
  }, []);

  const deleteArticle = useCallback((id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  }, []);

  // Test Ride Booking
  const bookTestRide = useCallback(
    (data: Omit<TestRideBooking, 'id' | 'bookingCode' | 'createdAt' | 'status'>): TestRideBooking => {
      const codeNum = Math.floor(1000 + Math.random() * 9000);
      const booking: TestRideBooking = {
        ...data,
        id: 'tr-' + Date.now(),
        bookingCode: `TR-BEEGO-${codeNum}`,
        status: 'Confirmed',
        createdAt: new Date().toISOString(),
      };
      setTestRides((prev) => [booking, ...prev]);
      addToast('VIP Test Ride Confirmed!', `Your booking pass code is ${booking.bookingCode}. See you at the hub!`);
      return booking;
    },
    [addToast]
  );

  const updateTestRideStatus = useCallback((id: string, status: TestRideBooking['status']) => {
    setTestRides((prev) => prev.map((tr) => (tr.id === id ? { ...tr, status } : tr)));
  }, []);

  // Orders
  const createOrder = useCallback(
    (customer: CustomerDetails, paymentMethod: Order['paymentMethod']): Order => {
      const ordNum = 'BEEGO-' + Math.floor(10000 + Math.random() * 90000);
      const newOrder: Order = {
        id: 'ord-' + Date.now(),
        orderNumber: ordNum,
        customer,
        items: [...cart],
        subtotal: cartSubtotal,
        discount: cartDiscount,
        shipping: 0,
        tax: 0,
        total: cartTotal,
        currency,
        paymentMethod,
        paymentStatus: paymentMethod === 'cash_on_delivery' ? 'Pending' : 'Paid',
        orderStatus: 'Confirmed',
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        trackingTimeline: [
          {
            step: 'Order Placed & Verified',
            description: 'Your order was successfully recorded and verified by our system.',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            completed: true,
          },
          {
            step: 'Chassis & Battery Allocation',
            description: 'Factory team is assigning solid-state cell unit and frame.',
            date: 'Next business day',
            completed: false,
          },
          {
            step: 'Dyno Testing & Quality Inspection',
            description: 'Motor output, Brembo braking dyno & BeegoOS calibration.',
            date: 'In 3 business days',
            completed: false,
          },
          {
            step: 'Dispatched on Enclosed EV Carrier',
            description: 'Specialized climate-controlled transport to your nearest hub.',
            date: 'In 5 business days',
            completed: false,
          },
          {
            step: 'White-Glove VIP Handover',
            description: 'Doorstep vehicle delivery, registration docs, and mobile sync.',
            date: 'In 7 business days',
            completed: false,
          },
        ],
      };

      // Decrement inventory stock
      cart.forEach((item) => {
        updateStock(item.product.id, item.product.stock - item.quantity);
      });

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      setAppliedPromo(null);
      addToast('Order Placed Successfully!', `Order #${ordNum} is being prepared with VIP priority.`);
      return newOrder;
    },
    [cart, cartSubtotal, cartDiscount, cartTotal, currency, updateStock, clearCart, addToast]
  );

  const updateOrderStatus = useCallback((id: string, status: Order['orderStatus']) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === id) {
          const updatedTimeline = o.trackingTimeline.map((t, idx) => {
            const statusMap: Record<Order['orderStatus'], number> = {
              Pending: 0,
              Confirmed: 1,
              'In Assembly': 2,
              'Quality Check': 3,
              'Out for Delivery': 4,
              Delivered: 5,
            };
            return {
              ...t,
              completed: idx < statusMap[status],
            };
          });
          return { ...o, orderStatus: status, trackingTimeline: updatedTimeline };
        }
        return o;
      })
    );
  }, []);

  const getOrderByIdOrNumber = useCallback(
    (query: string): Order | undefined => {
      const clean = query.trim().toUpperCase();
      return orders.find(
        (o) => o.id === query || o.orderNumber.toUpperCase() === clean || o.orderNumber.toUpperCase().includes(clean)
      );
    },
    [orders]
  );

  const updateSettings = useCallback((newSettings: Partial<StoreSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  const resetToDefaultData = useCallback(() => {
    localStorage.clear();
    setProducts(INITIAL_PRODUCTS);
    setHeroSlides(INITIAL_HERO_SLIDES);
    setArticles(INITIAL_ARTICLES);
    setOrders(INITIAL_ORDERS);
    setTestRides(INITIAL_TEST_RIDES);
    setSettings(INITIAL_STORE_SETTINGS);
    setCart([]);
    setWishlist([]);
    setCurrencyState('BDT');
    addToast('Reset Complete', 'Database has been restored to factory demo specifications.', 'info');
  }, [addToast]);

  return (
    <StoreContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        updateStock,
        heroSlides,
        addHeroSlide,
        updateHeroSlide,
        deleteHeroSlide,
        articles,
        addArticle,
        updateArticle,
        deleteArticle,
        dealerships,
        testRides,
        bookTestRide,
        updateTestRideStatus,
        orders,
        createOrder,
        updateOrderStatus,
        getOrderByIdOrNumber,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartSubtotal,
        cartDiscount,
        cartTotal,
        cartCount,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        wishlist,
        toggleWishlist,
        isInWishlist,
        currency,
        setCurrency,
        formatPrice,
        settings,
        updateSettings,
        resetToDefaultData,
        toasts,
        addToast,
        removeToast,
        selectedProductForModal,
        setSelectedProductForModal,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isTestRideOpen,
        setIsTestRideOpen,
        testRidePreselectedModelId,
        setTestRidePreselectedModelId,
        isConfiguratorOpen,
        setIsConfiguratorOpen,
        configuratorProduct,
        setConfiguratorProduct,
        isDealerLocatorOpen,
        setIsDealerLocatorOpen,
        isOrderTrackerOpen,
        setIsOrderTrackerOpen,
        trackedOrderNumber,
        setTrackedOrderNumber,
        isSearchOpen,
        setIsSearchOpen,
        selectedArticleForModal,
        setSelectedArticleForModal,
        isAdminMode,
        setIsAdminMode,
        adminActiveTab,
        setAdminActiveTab,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
