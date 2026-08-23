import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  BatteryCharging,
  Zap,
  Repeat,
  ShieldCheck,
  Cpu,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const BatteryEcosystem: React.FC = () => {
  const { products, formatPrice, addToCart, setSelectedProductForModal } = useStore();
  const [activeTab, setActiveTab] = useState<'swap' | 'solidstate' | 'gan'>('swap');

  const batteryProduct =
    products.find((p) => p.category === 'battery') || products[0];

  const tabMedia = {
    swap: {
      image: '/images/beego_battery_swap_1787448205748.jpg',
      title: 'PowerMesh™ Swap Pod Station',
      subtitle: 'Automated 60-Second Turnaround • 150+ Urban Pods',
    },
    solidstate: {
      image: 'https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=1600&q=85',
      title: 'Silicon-Anode Solid-State Cell',
      subtitle: '3,000+ Cycles • IP68 Sealed Monobloc • Extreme Temp Safe',
    },
    gan: {
      image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1600&q=85',
      title: 'GaN 3.3 kW UltraFast Home Wallbox',
      subtitle: '0-100% in 90 Mins • Domestic 220V/110V • Silent Cooling',
    },
  };

  return (
    <section id="powermesh-tech" className="py-24 bg-gradient-to-b from-black via-zinc-950 to-[#0B0B0C] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD100]/10 text-[#FFD100] border border-[#FFD100]/20 text-xs font-bold uppercase tracking-widest mb-3">
              <BatteryCharging className="w-3.5 h-3.5" />
              <span>Proprietary Energy Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white uppercase">
              BEEGO <span className="text-[#FFD100]">PowerMesh™</span> Ecosystem
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
              Zero charging anxiety. Never wait by a plug again with our 60-second city swap pods and ultra-lightweight solid-state modules.
            </p>
          </div>

          {/* Interactive Feature Tabs */}
          <div className="flex items-center gap-2 bg-zinc-900/80 p-1.5 rounded-full border border-white/10 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('swap')}
              className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeTab === 'swap'
                  ? 'bg-[#FFD100] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              60s Swap Stations
            </button>
            <button
              onClick={() => setActiveTab('solidstate')}
              className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeTab === 'solidstate'
                  ? 'bg-[#FFD100] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Solid-State Chemistry
            </button>
            <button
              onClick={() => setActiveTab('gan')}
              className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeTab === 'gan'
                  ? 'bg-[#FFD100] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              GaN Fast Home Charging
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Media Canvas */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-zinc-900 border border-white/10 relative h-[380px] sm:h-[480px] shadow-2xl group">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeTab}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                src={getSafeImageUrl(tabMedia[activeTab].image)}
                alt={tabMedia[activeTab].title}
                referrerPolicy="no-referrer"
                onError={handleImageError}
                className="w-full h-full object-cover object-center brightness-95"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

            {/* Glowing Tech Overlay Badge */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between glass-dark p-4 rounded-2xl border border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFD100] text-black flex items-center justify-center font-black">
                  <Zap className="w-5 h-5 fill-black" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white">
                    {tabMedia[activeTab].title}
                  </h4>
                  <span className="text-xs text-zinc-400">
                    {tabMedia[activeTab].subtitle}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedProductForModal(batteryProduct)}
                className="bg-[#FFD100] text-black font-extrabold px-4 py-2 rounded-xl text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
              >
                Inspect Pack
              </button>
            </div>
          </div>

          {/* Right Explanation Column */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              {activeTab === 'swap' && (
                <motion.div
                  key="tab-swap"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="p-3 w-fit rounded-2xl bg-[#FFD100]/20 text-[#FFD100]">
                    <Repeat className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                    Faster than filling petrol at a gas pump.
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Pull up to any of our 150+ Beego PowerStations located in key urban hubs. Authenticate via NFC or the Beego App, slide in your depleted pack, and retrieve a 100% freshly conditioned battery in under 60 seconds.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-sm font-bold text-white">Zero Battery Degradation Anxiety</h5>
                        <p className="text-xs text-zinc-400">Our automated pods continuously test internal impedance and health.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-sm font-bold text-white">Unlimited Swapping Plans</h5>
                        <p className="text-xs text-zinc-400">Subscribe for as low as $19/month for unlimited clean energy.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'solidstate' && (
                <motion.div
                  key="tab-solidstate"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="p-3 w-fit rounded-2xl bg-[#FFD100]/20 text-[#FFD100]">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                    Silicon-Anode Solid Electrolyte Chemistry.
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Our high-density cells deliver 40% more watt-hours per kilogram than conventional lithium packs. Solid electrolyte eliminates thermal runaway risk, operating flawlessly from -20°C freezing winters to +55°C desert heat.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-sm font-bold text-white">3,000+ Life Cycles</h5>
                        <p className="text-xs text-zinc-400">Engineered to retain 85%+ storage capacity past 10 years of daily usage.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-sm font-bold text-white">IP68 Immersion Proof</h5>
                        <p className="text-xs text-zinc-400">Sealed laser-welded aluminum structure resists heavy monsoon rain.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'gan' && (
                <motion.div
                  key="tab-gan"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="p-3 w-fit rounded-2xl bg-[#FFD100]/20 text-[#FFD100]">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                    Gallium Nitride (GaN) Fast Home Charging.
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Charge at home with our ultra-compact GaN 3.3 kW charger. Plugs into any domestic 220V/110V wall socket and powers up a full 150 km range in under 1.5 hours.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-sm font-bold text-white">Whisper-Quiet Active Cooling</h5>
                        <p className="text-xs text-zinc-400">Zero fan buzz; magnetic wall mount included.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-sm font-bold text-white">Smart Off-Peak Night Timer</h5>
                        <p className="text-xs text-zinc-400">Automatically charges when grid electricity tariffs are lowest.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Action */}
            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={() => {
                  addToCart(batteryProduct);
                }}
                className="bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-6 py-3 rounded-full text-xs uppercase tracking-wider shadow-lg flex items-center gap-2"
              >
                <span>Add Extra Battery Pack ({formatPrice(batteryProduct.salePrice || batteryProduct.price)})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
