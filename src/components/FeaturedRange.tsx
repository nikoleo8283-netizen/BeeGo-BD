import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, ProductCategory } from '../types';
import {
  Zap,
  Gauge,
  Battery,
  Timer,
  Sliders,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const FeaturedRange: React.FC = () => {
  const {
    products,
    formatPrice,
    setSelectedProductForModal,
    setIsConfiguratorOpen,
    setConfiguratorProduct,
    setIsTestRideOpen,
    setTestRidePreselectedModelId,
    addToCart,
  } = useStore();

  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});

  // Filter vehicles only (superbike, sport, commuter, scooter)
  const vehicleProducts = products.filter((p) =>
    ['superbike', 'sport', 'commuter', 'scooter'].includes(p.category)
  );

  const filteredProducts =
    activeCategory === 'all'
      ? vehicleProducts
      : vehicleProducts.filter((p) => p.category === activeCategory);

  const handleColorSelect = (productId: string, colorName: string) => {
    setSelectedColors((prev) => ({ ...prev, [productId]: colorName }));
  };

  const categories: { id: ProductCategory; label: string }[] = [
    { id: 'all', label: 'All Beego Models' },
    { id: 'superbike', label: 'Superbikes (200+ km/h)' },
    { id: 'sport', label: 'Performance Street' },
    { id: 'commuter', label: 'Urban Commuter' },
    { id: 'scooter', label: 'Smart Scooters' },
  ];

  return (
    <section id="models-range" className="py-24 bg-[#0B0B0C] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD100]/10 text-[#FFD100] border border-[#FFD100]/20 text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Generation Fleet</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white uppercase">
              Discover the <span className="text-[#FFD100]">Beego</span> Range
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base mt-2 max-w-xl leading-relaxed">
              Precision engineered for instant electric torque, zero emissions, and pure riding euphoria.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#FFD100] text-black shadow-lg shadow-[#FFD100]/20 scale-105'
                    : 'bg-zinc-900/90 text-zinc-400 hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => {
              const activeColorName =
                selectedColors[product.id] || product.colors?.[0]?.name || '';
              const activeColorVariant = product.colors?.find(
                (c) => c.name === activeColorName
              );
              const displayImage = activeColorVariant?.image || product.images[0];

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                  className="group rounded-3xl bg-gradient-to-b from-zinc-900/90 to-zinc-950/90 border border-white/10 hover:border-[#FFD100]/50 shadow-2xl transition-all duration-300 flex flex-col overflow-hidden hover:shadow-[0_0_30px_rgba(255,209,0,0.15)]"
                >
                  {/* Top Image Preview Card */}
                  <div className="relative h-64 sm:h-72 w-full bg-zinc-950 overflow-hidden cursor-pointer">
                    <img
                      src={getSafeImageUrl(displayImage)}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      onError={handleImageError}
                      onClick={() => setSelectedProductForModal(product)}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30 pointer-events-none" />

                    {/* Badge */}
                    {product.badge && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 rounded-full bg-[#FFD100] text-black font-extrabold text-[11px] uppercase tracking-wider shadow-md">
                          {product.badge}
                        </span>
                      </div>
                    )}

                    {/* Quick View Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProductForModal(product);
                      }}
                      className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md bg-black/60 text-zinc-300 border border-white/20 hover:bg-black/80 hover:text-[#FFD100] hover:border-[#FFD100] transition-all"
                      title="Quick View Specifications"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* Color Switcher Swatches */}
                    {product.colors && product.colors.length > 0 && (
                      <div
                        className="absolute bottom-3 left-4 z-10 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {product.colors.map((color) => (
                          <button
                            key={color.name}
                            onClick={() => handleColorSelect(product.id, color.name)}
                            style={{ backgroundColor: color.hex }}
                            className={`w-4 h-4 rounded-full border transition-all ${
                              activeColorName === color.name
                                ? 'scale-125 border-white ring-2 ring-[#FFD100]'
                                : 'border-black/50 opacity-70 hover:opacity-100'
                            }`}
                            title={color.name}
                          />
                        ))}
                        <span className="text-[10px] text-zinc-300 font-medium ml-1">
                          {activeColorName}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Name & Tagline */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3
                            onClick={() => setSelectedProductForModal(product)}
                            className="text-xl font-bold font-display text-white group-hover:text-[#FFD100] transition-colors cursor-pointer"
                          >
                            {product.name}
                          </h3>
                          <p className="text-xs text-zinc-400 mt-1 line-clamp-1">
                            {product.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Key Specs Matrix */}
                      {product.specs && (
                        <div className="grid grid-cols-3 gap-2 py-4 my-4 border-y border-white/10 text-center bg-black/30 rounded-xl p-2.5">
                          <div className="flex flex-col items-center">
                            <span className="text-[10px] uppercase font-bold text-zinc-400 flex items-center gap-1">
                              <Battery className="w-3 h-3 text-[#FFD100]" /> Range
                            </span>
                            <span className="text-sm font-extrabold text-white mt-0.5">
                              {product.specs.rangeKm} km
                            </span>
                          </div>

                          <div className="flex flex-col items-center border-x border-white/10 px-1">
                            <span className="text-[10px] uppercase font-bold text-zinc-400 flex items-center gap-1">
                              <Gauge className="w-3 h-3 text-[#FFD100]" /> Top Speed
                            </span>
                            <span className="text-sm font-extrabold text-white mt-0.5">
                              {product.specs.topSpeedKmh} km/h
                            </span>
                          </div>

                          <div className="flex flex-col items-center">
                            <span className="text-[10px] uppercase font-bold text-zinc-400 flex items-center gap-1">
                              <Timer className="w-3 h-3 text-[#FFD100]" /> 0-60
                            </span>
                            <span className="text-sm font-extrabold text-white mt-0.5">
                              {product.specs.acceleration0To60}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Features highlights */}
                      <div className="space-y-1.5 mb-4">
                        {product.features.slice(0, 2).map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-zinc-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD100] flex-shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Price & Action Buttons */}
                    <div className="pt-2">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-black text-white font-display">
                              {formatPrice(product.salePrice || product.price)}
                            </span>
                            {product.salePrice && (
                              <span className="text-xs text-zinc-500 line-through">
                                {formatPrice(product.price)}
                              </span>
                            )}
                          </div>
                          {product.emiStartingPerMonth && (
                            <span className="text-[11px] text-[#FFD100] font-semibold block">
                              or from {formatPrice(product.emiStartingPerMonth)}/mo with 0% EMI
                            </span>
                          )}
                        </div>

                        {/* Stock Urgency */}
                        <div className="text-right">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              product.stock <= 5
                                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                                : 'bg-emerald-500/20 text-emerald-400'
                            }`}
                          >
                            {product.stock <= 5 ? `Only ${product.stock} left` : 'In Stock'}
                          </span>
                        </div>
                      </div>

                      {/* Button Row */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          onClick={() => {
                            setIsConfiguratorOpen(true);
                            setConfiguratorProduct(product);
                          }}
                          className="flex items-center justify-center gap-1.5 bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider shadow-lg transition-transform active:scale-95"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                          <span>Customize</span>
                        </button>

                        <button
                          onClick={() => {
                            setTestRidePreselectedModelId(product.id);
                            setIsTestRideOpen(true);
                          }}
                          className="flex items-center justify-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs uppercase tracking-wider border border-white/10 transition-colors"
                        >
                          <Zap className="w-3.5 h-3.5 text-[#FFD100]" />
                          <span>Test Ride</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
