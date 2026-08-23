import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Order, StoreSettings, HeroSlide, ProductCategory } from '../types';
import { BeegoLogo } from './BeegoLogo';
import {
  X,
  Package,
  ShoppingBag,
  Sliders,
  Layers,
  Settings,
  Plus,
  Trash2,
  Edit,
  Save,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Truck,
  TrendingUp,
  DollarSign,
  Users,
  BookOpen,
  HelpCircle,
  Clock,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const AdminDashboard: React.FC = () => {
  const {
    isAdminMode,
    setIsAdminMode,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    orders,
    updateOrderStatus,
    settings,
    updateSettings,
    heroSlides,
    updateHeroSlides,
    formatPrice,
    resetToSeedData,
    addToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'settings' | 'slides' | 'guide'>('products');

  // Product Editing state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingNewProduct, setIsAddingNewProduct] = useState(false);

  if (!isAdminMode) return null;

  // Calculate high level KPIs
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const inStockUnits = products.reduce((sum, p) => sum + p.stock, 0);

  // Form state for product editing
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    if (isAddingNewProduct) {
      addProduct({
        ...editingProduct,
        id: `beego-${Date.now()}`,
        slug: editingProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      });
      setIsAddingNewProduct(false);
      setEditingProduct(null);
      addToast('Product Added', 'New vehicle / item created successfully.');
    } else {
      updateProduct(editingProduct);
      setEditingProduct(null);
      addToast('Product Updated', 'Product catalog changes saved.');
    }
  };

  const handleStartNewProduct = () => {
    setIsAddingNewProduct(true);
    setEditingProduct({
      id: '',
      name: '',
      slug: '',
      tagline: '',
      category: 'superbike',
      price: 2999,
      currency: 'USD',
      description: 'Ultra-refined high-performance electric vehicle.',
      images: ['/images/beego_hero_bike_1787448167882.jpg'],
      specs: {
        rangeKm: 180,
        topSpeedKmh: 140,
        acceleration0To60: '3.1s',
        batteryCapacityKwh: 6.4,
        chargingTimeHours: '2.5 hrs AC / 30 min DC',
        motorType: 'Liquid-Cooled Permanent Magnet AC',
        peakPowerKw: 22,
        weightKg: 135,
      },
      stock: 10,
      featured: true,
      rating: 4.9,
      reviewsCount: 12,
      warrantyYears: 5,
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-lg">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-6xl bg-zinc-950 border border-white/15 rounded-3xl text-white shadow-2xl overflow-hidden flex flex-col h-[92vh]"
      >
        {/* Header Bar */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-zinc-900/80 flex-shrink-0">
          <div className="flex items-center gap-4">
            <BeegoLogo size="sm" showText={false} />
            <div>
              <span className="text-[10px] font-black uppercase text-[#FFD100] tracking-widest block">
                Beego Executive Admin Portal
              </span>
              <h3 className="text-xl font-black font-display text-white uppercase">
                Store Catalog & Operations CMS
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (confirm('Reset entire catalog, orders, and site settings to factory defaults?')) {
                  resetToSeedData();
                }
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/30 text-xs font-bold transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <button
              onClick={() => setIsAdminMode(false)}
              className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              title="Close Admin Panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Top KPI Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 px-6 py-3 bg-zinc-950 border-b border-white/5 text-xs flex-shrink-0">
          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-400 block">Total Sales</span>
              <span className="text-sm font-black text-[#FFD100] font-display">{formatPrice(totalRevenue)}</span>
            </div>
            <DollarSign className="w-4 h-4 text-[#FFD100]/60" />
          </div>

          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-400 block">Orders</span>
              <span className="text-sm font-black text-white font-display">{orders.length} Placed</span>
            </div>
            <ShoppingBag className="w-4 h-4 text-zinc-400" />
          </div>

          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-400 block">Catalog Units</span>
              <span className="text-sm font-black text-white font-display">{inStockUnits} Units In Stock</span>
            </div>
            <Package className="w-4 h-4 text-zinc-400" />
          </div>

          <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-zinc-400 block">Storage Status</span>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live LocalSync
              </span>
            </div>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 bg-zinc-900/40 border-b border-white/10 flex items-center gap-4 overflow-x-auto flex-shrink-0">
          {[
            { id: 'products', label: `Products & Stock (${products.length})`, icon: Package },
            { id: 'orders', label: `Customer Orders (${orders.length})`, icon: ShoppingBag },
            { id: 'settings', label: 'Store Settings & Brand', icon: Sliders },
            { id: 'slides', label: `Hero Slides (${heroSlides.length})`, icon: Layers },
            { id: 'guide', label: 'Admin User Guide & Help', icon: BookOpen },
          ].map((tab) => {
            const IconComp = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setEditingProduct(null);
                  setIsAddingNewProduct(false);
                }}
                className={`flex items-center gap-2 py-4 border-b-2 font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#FFD100] text-[#FFD100]'
                    : 'border-transparent text-zinc-400 hover:text-white'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab View Container */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          {/* TAB 1: PRODUCTS CMS */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              {editingProduct ? (
                /* Product Edit Form */
                <form onSubmit={handleSaveProduct} className="space-y-6 bg-zinc-900/60 p-6 rounded-2xl border border-white/10">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h4 className="text-base font-extrabold text-white">
                      {isAddingNewProduct ? 'Create New EV Product' : `Edit: ${editingProduct.name}`}
                    </h4>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setIsAddingNewProduct(false);
                      }}
                      className="text-xs text-zinc-400 hover:text-white font-bold"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">Product Name</label>
                      <input
                        type="text"
                        required
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">Category</label>
                      <select
                        value={editingProduct.category}
                        onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as ProductCategory })}
                        className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                      >
                        <option value="superbike">Superbike</option>
                        <option value="sport">Sport Streetfighter</option>
                        <option value="commuter">Commuter</option>
                        <option value="scooter">Smart Scooter</option>
                        <option value="battery">Battery & Power</option>
                        <option value="gear">Riding Gear</option>
                        <option value="parts">Genuine Parts</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">Badge Tag</label>
                      <input
                        type="text"
                        placeholder="e.g. Flagship 2026, Best Seller"
                        value={editingProduct.badge || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, badge: e.target.value })}
                        className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">Regular Price ($)</label>
                      <input
                        type="number"
                        required
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                        className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">Sale / Promo Price ($)</label>
                      <input
                        type="number"
                        value={editingProduct.salePrice || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, salePrice: e.target.value ? Number(e.target.value) : undefined })}
                        className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">Inventory Units (Stock)</label>
                      <input
                        type="number"
                        required
                        value={editingProduct.stock}
                        onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                        className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">Tagline</label>
                    <input
                      type="text"
                      value={editingProduct.tagline}
                      onChange={(e) => setEditingProduct({ ...editingProduct, tagline: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={editingProduct.description}
                      onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="px-5 py-2.5 rounded-full border border-white/10 text-xs font-bold text-zinc-400"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-[#FFD100] text-black font-extrabold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
                    >
                      Save Product Changes
                    </button>
                  </div>
                </form>
              ) : (
                /* Products Table */
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold uppercase text-zinc-400">
                      Active Catalog Inventory ({products.length} Items)
                    </h4>
                    <button
                      onClick={handleStartNewProduct}
                      className="flex items-center gap-1.5 bg-[#FFD100] text-black font-extrabold px-4 py-2 rounded-full text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Product</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {products.map((p) => (
                      <div
                        key={p.id}
                        className="p-4 rounded-2xl bg-zinc-900/60 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={getSafeImageUrl(p.images[0])}
                            alt={p.name}
                            referrerPolicy="no-referrer"
                            onError={handleImageError}
                            className="w-12 h-12 rounded-xl object-cover bg-zinc-950 flex-shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="text-sm font-bold text-white">{p.name}</h5>
                              <span className="text-[10px] font-bold uppercase bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded">
                                {p.category}
                              </span>
                              {p.badge && (
                                <span className="text-[10px] font-black uppercase bg-[#FFD100] text-black px-2 py-0.5 rounded">
                                  {p.badge}
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-zinc-400 block mt-0.5">
                              {formatPrice(p.salePrice || p.price)} • Stock: {p.stock} units
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                          <button
                            onClick={() => setEditingProduct(p)}
                            className="p-2 rounded-lg bg-zinc-800 hover:bg-[#FFD100] hover:text-black text-zinc-300 transition-colors"
                            title="Edit Product"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete product ${p.name}?`)) {
                                deleteProduct(p.id);
                              }
                            }}
                            className="p-2 rounded-lg bg-zinc-800 hover:bg-red-500 hover:text-white text-zinc-400 transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase text-zinc-400 mb-2">
                Customer Store Orders ({orders.length})
              </h4>
              <div className="space-y-3">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                      <div>
                        <span className="text-sm font-black text-[#FFD100] font-display">
                          {o.orderNumber}
                        </span>
                        <span className="text-xs text-zinc-400 block">
                          Customer: <strong className="text-white">{o.customer.fullName}</strong> ({o.customer.email} • {o.customer.phone})
                        </span>
                      </div>

                      <div className="text-left sm:text-right">
                        <span className="text-base font-black text-white font-display block">
                          {formatPrice(o.total)}
                        </span>
                        <span className="text-[11px] text-zinc-400">
                          Paid via {o.paymentMethod.replace('_', ' ').toUpperCase()} • {o.createdAt}
                        </span>
                      </div>
                    </div>

                    {/* Status selector */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="text-zinc-400 block">Delivery Destination:</span>
                        <span className="text-zinc-200">{o.customer.address}, {o.customer.city}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-zinc-400 font-bold uppercase text-[10px]">Update Status:</span>
                        <select
                          value={o.orderStatus}
                          onChange={(e) => updateOrderStatus(o.id, e.target.value as Order['orderStatus'])}
                          className="bg-zinc-800 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-bold text-[#FFD100]"
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="In Assembly">In Assembly</option>
                          <option value="Quality Check">Quality Check</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: STORE SETTINGS */}
          {activeTab === 'settings' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addToast('Settings Saved', 'Global store settings updated.');
              }}
              className="space-y-6 max-w-2xl bg-zinc-900/60 p-6 rounded-2xl border border-white/10"
            >
              <h4 className="text-sm font-bold uppercase text-[#FFD100]">
                Global Store Configuration
              </h4>

              <div>
                <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                  Top Announcement Banner
                </label>
                <input
                  type="text"
                  value={settings.announcementBarText}
                  onChange={(e) => updateSettings({ announcementBarText: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                    Support Hotline
                  </label>
                  <input
                    type="text"
                    value={settings.supportPhone}
                    onChange={(e) => updateSettings({ supportPhone: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                    Support Email
                  </label>
                  <input
                    type="email"
                    value={settings.supportEmail}
                    onChange={(e) => updateSettings({ supportEmail: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                  Brand Motto / Slogan
                </label>
                <input
                  type="text"
                  value={settings.motto}
                  onChange={(e) => updateSettings({ motto: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                  Global Headquarters Address
                </label>
                <input
                  type="text"
                  value={settings.headquarters}
                  onChange={(e) => updateSettings({ headquarters: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="bg-[#FFD100] text-black font-extrabold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
                >
                  Save Global Settings
                </button>
              </div>
            </form>
          )}

          {/* TAB 4: HERO SLIDES CMS */}
          {activeTab === 'slides' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase text-zinc-400 mb-2">
                Hero Carousel Slides ({heroSlides.length})
              </h4>
              <div className="space-y-4">
                {heroSlides.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-[#FFD100] uppercase">
                        Slide #{idx + 1}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Title</label>
                        <input
                          type="text"
                          value={slide.title}
                          onChange={(e) => {
                            const newSlides = [...heroSlides];
                            newSlides[idx].title = e.target.value;
                            updateHeroSlides(newSlides);
                          }}
                          className="w-full bg-zinc-900 border border-white/10 px-3 py-1.5 rounded-xl text-xs text-white"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">Subtitle</label>
                        <input
                          type="text"
                          value={slide.subtitle}
                          onChange={(e) => {
                            const newSlides = [...heroSlides];
                            newSlides[idx].subtitle = e.target.value;
                            updateHeroSlides(newSlides);
                          }}
                          className="w-full bg-zinc-900 border border-white/10 px-3 py-1.5 rounded-xl text-xs text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ADMIN USER GUIDE & STORE OPERATIONS */}
          {activeTab === 'guide' && (
            <div className="space-y-6 text-zinc-300 text-sm">
              <div className="p-6 rounded-2xl bg-[#FFD100]/10 border border-[#FFD100]/30 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FFD100] text-black flex items-center justify-center font-black flex-shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-[#FFD100] uppercase font-display">
                    Welcome to the Beego Admin Control System
                  </h4>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                    This portal gives you direct control over vehicle inventories, pricing, promotional discounts, customer order fulfillment statuses, hero marketing banners, and global brand contact info.
                  </p>
                </div>
              </div>

              {/* Step by step operational guide cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Products Management */}
                <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#FFD100] font-bold text-xs uppercase tracking-wider">
                    <Package className="w-4 h-4" />
                    <span>1. Managing Products & Inventory</span>
                  </div>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc list-inside">
                    <li><strong className="text-white">Add New Products:</strong> Click "+ Add New Product" on the Products tab to create electric motorcycles, scooters, PowerMesh batteries, or riding gear.</li>
                    <li><strong className="text-white">Edit Price & Stock:</strong> Click the yellow pencil icon on any item to modify base price, sale discount, stock count, and tech specs.</li>
                    <li><strong className="text-white">Delete:</strong> Click the trash icon to remove obsolete models or discontinued accessories.</li>
                  </ul>
                </div>

                {/* 2. Orders & Fulfillment */}
                <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#FFD100] font-bold text-xs uppercase tracking-wider">
                    <ShoppingBag className="w-4 h-4" />
                    <span>2. Order Processing & Live Tracking</span>
                  </div>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc list-inside">
                    <li><strong className="text-white">Real-Time Statuses:</strong> When customers place orders via checkout, they appear here with customer names, delivery addresses, and payment methods.</li>
                    <li><strong className="text-white">Update Progress:</strong> Switch the dropdown from <em>Confirmed → In Assembly → Quality Check → Out for Delivery → Delivered</em>.</li>
                    <li><strong className="text-white">Customer Sync:</strong> The customer can enter their Order # in the "Track Order" modal to view live progress!</li>
                  </ul>
                </div>

                {/* 3. Global Store Settings */}
                <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#FFD100] font-bold text-xs uppercase tracking-wider">
                    <Sliders className="w-4 h-4" />
                    <span>3. Announcement Banner & Contact</span>
                  </div>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc list-inside">
                    <li><strong className="text-white">Top Banner:</strong> Update the headline displayed across the top announcement bar in the header.</li>
                    <li><strong className="text-white">Customer Hotline:</strong> Change phone and email addresses displayed in the concierge callout and footer.</li>
                    <li><strong className="text-white">Brand Slogan:</strong> Customize the company motto and headquarters location.</li>
                  </ul>
                </div>

                {/* 4. Carousel CMS */}
                <div className="p-5 rounded-2xl bg-zinc-900/60 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-[#FFD100] font-bold text-xs uppercase tracking-wider">
                    <Layers className="w-4 h-4" />
                    <span>4. Hero Slider Customization</span>
                  </div>
                  <ul className="text-xs text-zinc-400 space-y-1.5 list-disc list-inside">
                    <li><strong className="text-white">Edit Headlines:</strong> Modify titles and subtitles for the 3 main rotating hero banners on the homepage.</li>
                    <li><strong className="text-white">Instant Preview:</strong> Changes reflect immediately on the live hero carousel as soon as you save.</li>
                    <li><strong className="text-white">Persistence:</strong> All modifications are stored locally in your browser's persistent storage.</li>
                  </ul>
                </div>
              </div>

              {/* Quick Reset Note */}
              <div className="p-4 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  Need to restore original factory demo products, sample orders, and brand defaults?
                </span>
                <button
                  onClick={() => {
                    if (confirm('Reset entire catalog, orders, and site settings to factory defaults?')) {
                      resetToSeedData();
                    }
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-red-500/20 text-red-300 hover:bg-red-500/30 font-bold border border-red-500/30"
                >
                  Factory Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
