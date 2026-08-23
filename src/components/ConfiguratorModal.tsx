import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import {
  X,
  Sliders,
  Zap,
  Battery,
  Gauge,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  CheckCircle2,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const ConfiguratorModal: React.FC = () => {
  const {
    isConfiguratorOpen,
    setIsConfiguratorOpen,
    configuratorProduct,
    formatPrice,
    addToCart,
    setIsCheckoutOpen,
  } = useStore();

  const product = configuratorProduct;
  if (!isConfiguratorOpen || !product) return null;

  const colors = product.colors || [
    { name: 'Cyber Electric Gold', hex: '#FFD100', image: product.images[0] },
    { name: 'Obsidian Matte Stealth', hex: '#18181B', image: product.images[1] || product.images[0] },
  ];

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedBatteryOption, setSelectedBatteryOption] = useState<'standard' | 'extended'>('standard');
  const [hasPerformanceChip, setHasPerformanceChip] = useState(false);
  const [hasCarbonGearBundle, setHasCarbonGearBundle] = useState(false);
  const [hasSwapPlan, setHasSwapPlan] = useState(true);

  // Price calculations
  const basePrice = product.salePrice || product.price;
  const batteryUpgradeCost = selectedBatteryOption === 'extended' ? 450 : 0;
  const performanceChipCost = hasPerformanceChip ? 299 : 0;
  const gearBundleCost = hasCarbonGearBundle ? 499 : 0;
  const swapPlanCost = hasSwapPlan ? 199 : 0;

  const totalCustomPrice =
    basePrice + batteryUpgradeCost + performanceChipCost + gearBundleCost + swapPlanCost;
  const customEmiMonthly = Math.round(totalCustomPrice / 36);

  // Dynamic specs adjustments
  const baseRange = product.specs?.rangeKm || 180;
  const dynamicRange = selectedBatteryOption === 'extended' ? baseRange + 50 : baseRange;
  const baseAcceleration = product.specs?.acceleration0To60 || '3.0s';
  const dynamicAcceleration = hasPerformanceChip ? '2.4s' : baseAcceleration;

  const currentColor = colors[selectedColorIdx] || colors[0];

  const handleOrderCustomBuild = () => {
    addToCart(product, currentColor.name, 1, {
      batterySwapPlan: hasSwapPlan,
      performanceTuningPack: hasPerformanceChip,
    });
    setIsConfiguratorOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={() => setIsConfiguratorOpen(false)}
        className="fixed inset-0 bg-black/90 backdrop-blur-lg"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-5xl bg-zinc-950 border border-white/15 rounded-3xl text-white shadow-2xl overflow-hidden z-10 flex flex-col max-h-[92vh]"
      >
        {/* Top Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-zinc-900/60 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#FFD100] text-black flex items-center justify-center font-black">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-[#FFD100] tracking-widest block">
                Beego Atelier Studio
              </span>
              <h3 className="text-xl font-black font-display text-white uppercase">
                Configure Your Custom {product.name}
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsConfiguratorOpen(false)}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Studio Content Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Left Canvas: Live Vehicle Render + Specs HUD */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-b from-zinc-950 via-zinc-900 to-black">
            {/* Visual Frame */}
            <div className="relative h-64 sm:h-80 w-full rounded-2xl bg-zinc-950 border border-white/10 overflow-hidden flex items-center justify-center p-2">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentColor.name}
                  src={getSafeImageUrl(currentColor.image || product.images[0])}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover rounded-xl"
                />
              </AnimatePresence>

              <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs font-bold text-[#FFD100] flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: currentColor.hex }}
                />
                <span>{currentColor.name}</span>
              </div>
            </div>

            {/* Live Tuned Specs Matrix */}
            <div className="grid grid-cols-3 gap-3 my-4 p-4 rounded-2xl bg-black/50 border border-white/10 text-center">
              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-400 flex items-center justify-center gap-1">
                  <Battery className="w-3 h-3 text-[#FFD100]" /> Tuned Range
                </span>
                <span className="text-lg font-black text-white block mt-0.5">
                  {dynamicRange} KM
                </span>
              </div>

              <div className="border-x border-white/10 px-1">
                <span className="text-[10px] uppercase font-bold text-zinc-400 flex items-center justify-center gap-1">
                  <Gauge className="w-3 h-3 text-[#FFD100]" /> 0–60 Sprint
                </span>
                <span className="text-lg font-black text-[#FFD100] block mt-0.5">
                  {dynamicAcceleration}
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-zinc-400 flex items-center justify-center gap-1">
                  <Zap className="w-3 h-3 text-[#FFD100]" /> Top Velocity
                </span>
                <span className="text-lg font-black text-white block mt-0.5">
                  {product.specs?.topSpeedKmh || 150} KM/H
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-[#FFD100]" />
              <span>All custom builds include 5-Year Solid-State Warranty & VIP Handover.</span>
            </div>
          </div>

          {/* Right Controls: Paint, Battery, Performance, Add-ons */}
          <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto">
            {/* 1. Paint Color Selection */}
            <div>
              <label className="text-xs font-bold uppercase text-zinc-300 tracking-wider block mb-2">
                1. Exterior Aerodynamic Finish
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {colors.map((c, idx) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColorIdx(idx)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-bold text-left transition-all ${
                      selectedColorIdx === idx
                        ? 'bg-zinc-800 border-[#FFD100] text-white ring-1 ring-[#FFD100]'
                        : 'bg-zinc-900 border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/50 flex-shrink-0"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="truncate">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Battery Range Pack */}
            <div>
              <label className="text-xs font-bold uppercase text-zinc-300 tracking-wider block mb-2">
                2. Energy & Range Architecture
              </label>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedBatteryOption('standard')}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left text-xs transition-all ${
                    selectedBatteryOption === 'standard'
                      ? 'bg-zinc-800 border-[#FFD100] text-white ring-1 ring-[#FFD100]'
                      : 'bg-zinc-900 border-white/10 text-zinc-400'
                  }`}
                >
                  <div>
                    <h5 className="font-bold text-white">Standard Solid-State Pack</h5>
                    <span className="text-[11px] text-zinc-400">{baseRange} km Range • UltraFast 800V DC</span>
                  </div>
                  <span className="font-extrabold text-white">Included</span>
                </button>

                <button
                  onClick={() => setSelectedBatteryOption('extended')}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left text-xs transition-all ${
                    selectedBatteryOption === 'extended'
                      ? 'bg-zinc-800 border-[#FFD100] text-white ring-1 ring-[#FFD100]'
                      : 'bg-zinc-900 border-white/10 text-zinc-400'
                  }`}
                >
                  <div>
                    <h5 className="font-bold text-white">Extended Endurance Pack (+50 KM)</h5>
                    <span className="text-[11px] text-zinc-400">{baseRange + 50} km Range • High Density Cells</span>
                  </div>
                  <span className="font-extrabold text-[#FFD100]">+{formatPrice(450)}</span>
                </button>
              </div>
            </div>

            {/* 3. Performance & Upgrades */}
            <div>
              <label className="text-xs font-bold uppercase text-zinc-300 tracking-wider block mb-2">
                3. Tuning & Smart Add-ons
              </label>
              <div className="space-y-2">
                {/* Performance Chip */}
                <label
                  onClick={() => setHasPerformanceChip(!hasPerformanceChip)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer text-xs transition-all ${
                    hasPerformanceChip
                      ? 'bg-zinc-800 border-[#FFD100] text-white'
                      : 'bg-zinc-900 border-white/10 text-zinc-400'
                  }`}
                >
                  <div>
                    <h5 className="font-bold text-white">HyperBoost Launch Control Module</h5>
                    <span className="text-[11px] text-zinc-400">Unlocks 0-60 in {dynamicAcceleration} & Track Dyno</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#FFD100]">+{formatPrice(299)}</span>
                    <input
                      type="checkbox"
                      checked={hasPerformanceChip}
                      onChange={() => {}}
                      className="accent-[#FFD100]"
                    />
                  </div>
                </label>

                {/* Swappable Battery Station Pass */}
                <label
                  onClick={() => setHasSwapPlan(!hasSwapPlan)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer text-xs transition-all ${
                    hasSwapPlan
                      ? 'bg-zinc-800 border-[#FFD100] text-white'
                      : 'bg-zinc-900 border-white/10 text-zinc-400'
                  }`}
                >
                  <div>
                    <h5 className="font-bold text-white">1-Year Unlimited PowerMesh™ Swapping</h5>
                    <span className="text-[11px] text-zinc-400">60-second instant swap across 150+ pods</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#FFD100]">+{formatPrice(199)}</span>
                    <input
                      type="checkbox"
                      checked={hasSwapPlan}
                      onChange={() => {}}
                      className="accent-[#FFD100]"
                    />
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bar: Total & Direct Order */}
        <div className="p-6 bg-zinc-900 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 flex-shrink-0">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xs text-zinc-400 uppercase font-bold">Custom Build Total:</span>
              <span className="text-2xl font-black font-display text-[#FFD100]">
                {formatPrice(totalCustomPrice)}
              </span>
            </div>
            <span className="text-[11px] text-zinc-400">
              or {formatPrice(customEmiMonthly)}/mo with 0% EMI financing (36 months)
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => setIsConfiguratorOpen(false)}
              className="flex-1 sm:flex-none px-5 py-3 rounded-full border border-white/15 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-white"
            >
              Cancel
            </button>

            <button
              onClick={handleOrderCustomBuild}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-8 py-3 rounded-full text-xs uppercase tracking-wider shadow-xl hover:scale-105 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Custom Build to Bag</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
