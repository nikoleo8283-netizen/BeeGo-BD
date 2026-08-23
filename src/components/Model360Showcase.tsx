import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Zap,
  Gauge,
  Battery,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  Sliders,
  Play,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const Model360Showcase: React.FC = () => {
  const {
    products,
    formatPrice,
    setIsConfiguratorOpen,
    setConfiguratorProduct,
    setIsTestRideOpen,
    setTestRidePreselectedModelId,
  } = useStore();

  const flagship =
    products.find((p) => p.slug === 'beego-hyperion-r') || products[0];

  const [activeColorIndex, setActiveColorIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(0);
  const [isSimulatingLaunch, setIsSimulatingLaunch] = useState(false);
  const [speedVal, setSpeedVal] = useState(0);

  const colors = flagship?.colors || [
    {
      name: 'Cyber Electric Gold',
      hex: '#FFD100',
      image: '/images/beego_hero_bike_1787448167882.jpg',
    },
    {
      name: 'Obsidian Matte Stealth',
      hex: '#18181B',
      image: '/images/beego_apex_gt_1787448181694.jpg',
    },
  ];

  const hotspots = [
    {
      id: 0,
      title: '32 kW Axial-Flux Motor',
      desc: 'Liquid-cooled stator generating 180 Nm instant torque with 96% power efficiency.',
      x: '38%',
      y: '58%',
      icon: Zap,
    },
    {
      id: 1,
      title: '8.2 kWh Solid-State Cell',
      desc: '800V silicon-anode pack with 240 km range and 28-min DC UltraFast charging.',
      x: '52%',
      y: '48%',
      icon: Battery,
    },
    {
      id: 2,
      title: 'Brembo Stylema Regen ABS',
      desc: 'Cornering ABS with quad-level kinetic energy recovery replenishing up to 15% charge.',
      x: '75%',
      y: '65%',
      icon: ShieldCheck,
    },
    {
      id: 3,
      title: '7.2" BeegoOS OLED Cockpit',
      desc: 'Turn-by-turn navigation, OTA cloud updates, and lean-angle cornering telemetry.',
      x: '30%',
      y: '28%',
      icon: Cpu,
    },
  ];

  // Acceleration launch simulator
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSimulatingLaunch) {
      setSpeedVal(0);
      let cur = 0;
      const startTime = Date.now();
      timer = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        if (elapsed <= 2.6) {
          cur = Math.min(100, Math.round((elapsed / 2.6) * 100));
          setSpeedVal(cur);
        } else if (elapsed <= 3.8) {
          cur = Math.min(150, Math.round(100 + ((elapsed - 2.6) / 1.2) * 50));
          setSpeedVal(cur);
        } else if (elapsed <= 5.0) {
          cur = Math.min(210, Math.round(150 + ((elapsed - 3.8) / 1.2) * 60));
          setSpeedVal(cur);
        } else {
          setIsSimulatingLaunch(false);
        }
      }, 30);
    }
    return () => clearInterval(timer);
  }, [isSimulatingLaunch]);

  return (
    <section className="py-24 bg-gradient-to-b from-[#0B0B0C] via-zinc-950 to-black text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD100]/10 text-[#FFD100] border border-[#FFD100]/20 text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Engineering Studio</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white uppercase">
            Inside the <span className="text-[#FFD100]">{flagship?.name}</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2">
            Every component sculpted for aerodynamic efficiency, instantaneous throttle response, and luxury refinement.
          </p>
        </div>

        {/* 360 / Interactive Viewport */}
        <div className="relative rounded-3xl bg-zinc-900/60 border border-white/10 p-4 sm:p-8 backdrop-blur-2xl shadow-2xl overflow-hidden">
          {/* Main Visual Frame */}
          <div className="relative w-full h-[400px] sm:h-[520px] rounded-2xl bg-gradient-to-b from-zinc-950 to-zinc-900 overflow-hidden flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeColorIndex}
                src={getSafeImageUrl(colors[activeColorIndex]?.image || flagship?.images[0])}
                alt={flagship?.name}
                referrerPolicy="no-referrer"
                onError={handleImageError}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover object-center brightness-95"
              />
            </AnimatePresence>

            {/* Hotspot Interactive Markers */}
            {hotspots.map((spot) => {
              const isActive = activeHotspot === spot.id;
              const IconComp = spot.icon;
              return (
                <div
                  key={spot.id}
                  style={{ top: spot.y, left: spot.x }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <button
                    onClick={() => setActiveHotspot(isActive ? null : spot.id)}
                    className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isActive
                        ? 'bg-[#FFD100] text-black ring-4 ring-[#FFD100]/40 scale-125'
                        : 'bg-black/80 text-white border border-white/40 hover:bg-[#FFD100] hover:text-black hover:scale-110'
                    }`}
                  >
                    <IconComp className="w-4 h-4" />
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD100] opacity-50 -z-10"></span>
                  </button>
                </div>
              );
            })}

            {/* Active Hotspot Info Card overlay */}
            <AnimatePresence>
              {activeHotspot !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm glass-dark p-4 rounded-2xl border border-white/20 shadow-2xl z-30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-[#FFD100] text-xs font-bold uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Proprietary Tech</span>
                      </div>
                      <h4 className="text-base font-extrabold text-white mt-1">
                        {hotspots[activeHotspot].title}
                      </h4>
                      <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                        {hotspots[activeHotspot].desc}
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveHotspot(null)}
                      className="text-zinc-400 hover:text-white text-xs font-bold"
                    >
                      ✕
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Launch Telemetry HUD (Simulated Speed) */}
            <div className="absolute top-4 right-4 z-20 glass-dark p-3.5 rounded-2xl border border-white/10 flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">
                Digital Speedometer
              </span>
              <div className="flex items-baseline gap-1 my-1">
                <span className="text-3xl font-black font-display text-[#FFD100] tracking-tight">
                  {speedVal}
                </span>
                <span className="text-xs font-bold text-zinc-400">KM/H</span>
              </div>
              <button
                onClick={() => setIsSimulatingLaunch(true)}
                disabled={isSimulatingLaunch}
                className="mt-1 flex items-center gap-1.5 bg-[#FFD100] hover:bg-[#ffe043] disabled:opacity-50 text-black px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider transition-all"
              >
                <Play className="w-3 h-3 fill-black" />
                <span>{isSimulatingLaunch ? 'Testing...' : 'Test Launch 0–100'}</span>
              </button>
            </div>
          </div>

          {/* Control Bar Underneath Showcase */}
          <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6 pt-4 border-t border-white/10">
            {/* Color Palette selector */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Exterior Finish:
              </span>
              <div className="flex items-center gap-2">
                {colors.map((c, idx) => (
                  <button
                    key={c.name}
                    onClick={() => setActiveColorIndex(idx)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${
                      activeColorIndex === idx
                        ? 'bg-zinc-800 border-[#FFD100] text-white ring-1 ring-[#FFD100]'
                        : 'bg-zinc-900 border-white/10 text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/40"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Pricing & CTA row */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-end">
              <div className="text-right hidden sm:block">
                <span className="text-xs text-zinc-400 block">Starting MSRP</span>
                <span className="text-xl font-black text-white font-display">
                  {formatPrice(flagship.salePrice || flagship.price)}
                </span>
              </div>

              <button
                onClick={() => {
                  setIsConfiguratorOpen(true);
                  setConfiguratorProduct(flagship);
                }}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#FFD100] hover:bg-[#ffe043] text-black px-6 py-3 rounded-full font-extrabold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-all"
              >
                <Sliders className="w-4 h-4" />
                <span>Configure & Build</span>
              </button>

              <button
                onClick={() => {
                  setTestRidePreselectedModelId(flagship.id);
                  setIsTestRideOpen(true);
                }}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-3 rounded-full font-bold text-xs uppercase tracking-wider border border-white/10 transition-colors"
              >
                <Zap className="w-4 h-4 text-[#FFD100]" />
                <span>Book Test Ride</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
