import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Star,
  Zap,
  Battery,
  Gauge,
  ShieldCheck,
  CheckCircle2,
  ShoppingBag,
  Sliders,
  Sparkles,
  Layers,
  ChevronRight,
  Package,
} from 'lucide-react';
import { motion } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProductForModal,
    setSelectedProductForModal,
    formatPrice,
    addToCart,
    setIsConfiguratorOpen,
    setConfiguratorProduct,
    setIsTestRideOpen,
    setTestRidePreselectedModelId,
  } = useStore();

  const product = selectedProductForModal;

  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [selectedColorName, setSelectedColorName] = useState<string>('');

  if (!product) return null;

  const isVehicle = ['superbike', 'sport', 'commuter', 'scooter'].includes(product.category);
  const currentColor = selectedColorName || product.colors?.[0]?.name;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={() => setSelectedProductForModal(null)}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-5xl bg-zinc-950 border border-white/15 rounded-3xl text-white shadow-2xl overflow-hidden z-10 flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-zinc-900/60 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#FFD100] bg-[#FFD100]/10 px-2.5 py-1 rounded-md border border-[#FFD100]/20">
              {product.category.toUpperCase()}
            </span>
            <h3 className="text-lg font-bold text-white line-clamp-1">{product.name}</h3>
          </div>

          <button
            onClick={() => setSelectedProductForModal(null)}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Left Gallery & Media */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-4 bg-zinc-950 flex flex-col justify-between">
            <div>
              {/* Main Active Image */}
              <div className="relative h-72 sm:h-96 w-full rounded-2xl bg-zinc-900 overflow-hidden border border-white/10 flex items-center justify-center">
                <img
                  src={getSafeImageUrl(product.images[selectedImgIdx] || product.images[0])}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                  className="w-full h-full object-cover"
                />

                {product.badge && (
                  <span className="absolute top-4 left-4 bg-[#FFD100] text-black text-xs font-black uppercase px-3 py-1 rounded-full shadow">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Thumbnails row */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-1 no-scrollbar">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImgIdx(idx)}
                      className={`w-20 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        selectedImgIdx === idx
                          ? 'border-[#FFD100] scale-105'
                          : 'border-white/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={getSafeImageUrl(img)}
                        alt=""
                        referrerPolicy="no-referrer"
                        onError={handleImageError}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Included in the Box */}
            {product.includedItems && product.includedItems.length > 0 && (
              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10 text-xs">
                <span className="font-bold text-white flex items-center gap-1.5 mb-2 uppercase text-[11px] text-[#FFD100]">
                  <Package className="w-4 h-4" /> Included in Package
                </span>
                <div className="grid grid-cols-2 gap-2 text-zinc-300">
                  {product.includedItems.map((item, idx) => (
                    <span key={idx} className="flex items-center gap-1.5 truncate">
                      • {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Specifications & Actions */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto">
            {/* Title & Reviews */}
            <div>
              <div className="flex items-center gap-2 text-xs text-amber-400 mb-1">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-zinc-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-zinc-300 font-bold">
                  {product.rating} ({product.reviewsCount} verified owner reviews)
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
                {product.name}
              </h2>
              <p className="text-xs text-zinc-400 mt-1 font-medium leading-relaxed">
                {product.tagline}
              </p>
            </div>

            {/* Price section */}
            <div className="p-4 rounded-2xl bg-zinc-900/80 border border-white/10 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-white font-display">
                    {formatPrice(product.salePrice || product.price)}
                  </span>
                  {product.salePrice && (
                    <span className="text-sm text-zinc-500 line-through">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </div>
                {product.emiStartingPerMonth && (
                  <span className="text-xs text-[#FFD100] font-semibold block mt-0.5">
                    or {formatPrice(product.emiStartingPerMonth)}/month with 0% EMI financing
                  </span>
                )}
              </div>

              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${
                  product.stock <= 5
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : 'bg-emerald-500/20 text-emerald-400'
                }`}
              >
                {product.stock <= 5 ? `Only ${product.stock} units left` : 'In Stock & Ready'}
              </span>
            </div>

            {/* Color Switcher */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <label className="text-xs font-bold uppercase text-zinc-400 block mb-2">
                  Colorway: <strong className="text-white">{currentColor}</strong>
                </label>
                <div className="flex items-center gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColorName(c.name)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${
                        currentColor === c.name
                          ? 'bg-zinc-800 border-[#FFD100] text-white ring-1 ring-[#FFD100]'
                          : 'bg-zinc-900 border-white/10 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/40"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div>
              <h4 className="text-xs font-bold uppercase text-zinc-400 mb-1">
                Overview & Engineering
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Specifications Matrix Table (for Vehicles) */}
            {product.specs && (
              <div>
                <h4 className="text-xs font-bold uppercase text-zinc-400 mb-2">
                  Technical Specifications
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-white/5">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold block">Range per Charge</span>
                    <span className="font-extrabold text-white">{product.specs.rangeKm} KM</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-white/5">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold block">Top Speed</span>
                    <span className="font-extrabold text-white">{product.specs.topSpeedKmh} KM/H</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-white/5">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold block">0 to 60 KM/H</span>
                    <span className="font-extrabold text-[#FFD100]">{product.specs.acceleration0To60}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-white/5">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold block">Battery Capacity</span>
                    <span className="font-extrabold text-white">{product.specs.batteryCapacityKwh} kWh Solid-State</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-white/5 col-span-2">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold block">Charging Times</span>
                    <span className="font-semibold text-white">{product.specs.chargingTimeHours}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-zinc-900 border border-white/5 col-span-2">
                    <span className="text-[10px] text-zinc-400 uppercase font-bold block">Motor Architecture</span>
                    <span className="font-semibold text-white">{product.specs.motorType} ({product.specs.peakPowerKw} kW)</span>
                  </div>
                </div>
              </div>
            )}

            {/* Key Features */}
            {product.features && product.features.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase text-zinc-400 mb-2">
                  Highlight Innovations
                </h4>
                <div className="space-y-1.5">
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Actions Bar */}
        <div className="p-5 bg-zinc-900 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 flex-shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#FFD100]" />
            <span className="text-xs text-zinc-300">
              {product.warrantyYears}-Year Comprehensive Warranty & Roadside Concierge
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {isVehicle && (
              <>
                <button
                  onClick={() => {
                    setSelectedProductForModal(null);
                    setTestRidePreselectedModelId(product.id);
                    setIsTestRideOpen(true);
                  }}
                  className="flex-1 sm:flex-none px-5 py-3 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs uppercase tracking-wider border border-white/10"
                >
                  Book Test Ride
                </button>

                <button
                  onClick={() => {
                    setSelectedProductForModal(null);
                    setConfiguratorProduct(product);
                    setIsConfiguratorOpen(true);
                  }}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-6 py-3 rounded-full bg-zinc-800 hover:bg-zinc-700 text-[#FFD100] font-extrabold text-xs uppercase tracking-wider border border-[#FFD100]/30"
                >
                  <Sliders className="w-4 h-4" />
                  <span>3D Configurator</span>
                </button>
              </>
            )}

            <button
              onClick={() => {
                addToCart(product, currentColor);
                setSelectedProductForModal(null);
              }}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-8 py-3 rounded-full text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Shopping Bag</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
