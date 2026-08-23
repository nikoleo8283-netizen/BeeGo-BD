import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  MapPin,
  Phone,
  Clock,
  BatteryCharging,
  Zap,
  Navigation,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const DealerLocatorModal: React.FC = () => {
  const { isDealerLocatorOpen, setIsDealerLocatorOpen, dealerships, setIsTestRideOpen } = useStore();

  const [cityFilter, setCityFilter] = useState<string>('all');

  if (!isDealerLocatorOpen) return null;

  const cities = ['all', ...Array.from(new Set(dealerships.map((d) => d.city)))];

  const filteredDealers =
    cityFilter === 'all'
      ? dealerships
      : dealerships.filter((d) => d.city === cityFilter);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={() => setIsDealerLocatorOpen(false)}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-4xl bg-zinc-950 border border-white/15 rounded-3xl text-white shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-zinc-900/60 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#FFD100] text-black flex items-center justify-center font-black">
              <MapPin className="w-4 h-4 fill-black" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-[#FFD100] tracking-widest block">
                Official Network & Swapping Infrastructure
              </span>
              <h3 className="text-lg font-black font-display text-white uppercase">
                Find Beego Experience Hubs & Swap Pods
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsDealerLocatorOpen(false)}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Bar */}
        <div className="p-4 bg-zinc-900/40 border-b border-white/5 flex items-center gap-2 overflow-x-auto flex-shrink-0">
          <span className="text-xs font-bold uppercase text-zinc-400 mr-2">Filter Region:</span>
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCityFilter(c)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                cityFilter === c
                  ? 'bg-[#FFD100] text-black shadow'
                  : 'bg-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {c === 'all' ? 'All Locations' : c}
            </button>
          ))}
        </div>

        {/* Dealers List */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredDealers.map((d) => (
            <div
              key={d.id}
              className="rounded-2xl bg-zinc-900/70 border border-white/10 hover:border-[#FFD100]/40 transition-all flex flex-col justify-between overflow-hidden group shadow-lg"
            >
              {d.image && (
                <div className="relative h-36 w-full overflow-hidden bg-zinc-800">
                  <img
                    src={getSafeImageUrl(d.image)}
                    alt={d.name}
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#FFD100] bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#FFD100]/30 shadow">
                      {d.city}
                    </span>
                    <span className="text-[10px] font-bold text-zinc-300 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded">
                      {d.country}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-extrabold text-white group-hover:text-[#FFD100] transition-colors">{d.name}</h4>

                  <div className="mt-3 space-y-1.5 text-xs text-zinc-300">
                    <p className="flex items-start gap-2 text-zinc-300">
                      <MapPin className="w-3.5 h-3.5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                      <span>{d.address}</span>
                    </p>
                    <p className="flex items-center gap-2 text-zinc-400">
                      <Phone className="w-3.5 h-3.5 text-[#FFD100] flex-shrink-0" />
                      <span>{d.phone}</span>
                    </p>
                    <p className="flex items-center gap-2 text-zinc-400">
                      <Clock className="w-3.5 h-3.5 text-[#FFD100] flex-shrink-0" />
                      <span>{d.hours || (d as any).openingHours || '10:00 AM - 08:00 PM'}</span>
                    </p>
                  </div>

                  {/* Features & Status Badges */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {d.hasFastCharger && (
                      <span className="inline-flex items-center gap-1 bg-[#FFD100]/10 text-[#FFD100] border border-[#FFD100]/20 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase">
                        <Zap className="w-3 h-3" />
                        <span>UltraFast DC Charger</span>
                      </span>
                    )}
                    {d.hasTestRideBay && (
                      <span className="inline-flex items-center gap-1 bg-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase">
                        <CheckCircle2 className="w-3 h-3 text-[#FFD100]" />
                        <span>Test-Ride Bay</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 mt-4">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(d.name + ' ' + d.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white font-bold"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#FFD100]" />
                    <span>Directions</span>
                  </a>

                  <button
                    onClick={() => {
                      setIsDealerLocatorOpen(false);
                      setIsTestRideOpen(true);
                    }}
                    className="bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-3.5 py-1.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow"
                  >
                    Book Test Ride Here
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
