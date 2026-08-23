import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  ShieldCheck,
  Wrench,
  Sparkles,
  MapPin,
  Headphones,
  Award,
  Zap,
  ArrowRight,
} from 'lucide-react';

export const TrustValueSection: React.FC = () => {
  const { setIsTestRideOpen, setIsDealerLocatorOpen } = useStore();

  const trustCards = [
    {
      icon: ShieldCheck,
      title: '5-Year Comprehensive Warranty',
      desc: 'Full factory coverage on solid-state battery pack, liquid-cooled motor, and BeegoOS electronics.',
    },
    {
      icon: Wrench,
      title: '3-Year Free Scheduled Servicing',
      desc: 'Complimentary multi-point safety inspections, brake fluid flushes, and tire health checks at any hub.',
    },
    {
      icon: Headphones,
      title: '24/7 Roadside VIP Concierge',
      desc: 'Emergency battery dispatch, flat-bed towing, and live on-demand rider support with zero roadside fees.',
    },
    {
      icon: Award,
      title: 'Certified Zero-Carbon Manufacturing',
      desc: 'Crafted with 100% renewable solar energy and recyclable aerospace alloy frame components.',
    },
  ];

  return (
    <section className="py-20 bg-zinc-950 text-white border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Safety & Helmet Message Banner */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-black border border-[#FFD100]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FFD100] text-black flex items-center justify-center flex-shrink-0 font-black shadow-lg">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[11px] font-black text-[#FFD100] uppercase tracking-widest block">
                Official Beego Rider Safety Pledge
              </span>
              <h3 className="text-xl sm:text-2xl font-black font-display text-white mt-0.5">
                Wear Helmet. Ride Safe. Conquer the Future.
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                Every Beego vehicle comes equipped with dual-channel Bosch/Brembo ABS and automatic Crash SOS alert sensors.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setIsTestRideOpen(true)}
              className="w-full md:w-auto bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow hover:scale-105 flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 fill-black" />
              <span>Book VIP Test Ride</span>
            </button>

            <button
              onClick={() => setIsDealerLocatorOpen(true)}
              className="w-full md:w-auto bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-5 py-3 rounded-full text-xs uppercase tracking-wider border border-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4 text-[#FFD100]" />
              <span>Find Nearest Hub</span>
            </button>
          </div>
        </div>

        {/* 4 Pillars of Trust */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustCards.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 hover:border-[#FFD100]/40 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-800 group-hover:bg-[#FFD100] text-[#FFD100] group-hover:text-black flex items-center justify-center mb-4 transition-colors">
                  <IconComp className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white mb-2 group-hover:text-[#FFD100] transition-colors">
                  {card.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
