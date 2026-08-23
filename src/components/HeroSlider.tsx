import React, { useState, useEffect, useCallback } from 'react';
import { useStore } from '../context/StoreContext';
import { ChevronLeft, ChevronRight, Zap, ArrowRight, ShieldCheck, BatteryCharging, Sparkles, Gauge } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const HeroSlider: React.FC = () => {
  const {
    heroSlides,
    setIsTestRideOpen,
    setIsConfiguratorOpen,
    setConfiguratorProduct,
    setIsDealerLocatorOpen,
    products,
  } = useStore();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = heroSlides.length > 0 ? heroSlides : [];

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % (slides.length || 1));
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % (slides.length || 1));
  }, [slides.length]);

  // Autoplay timer
  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const interval = setInterval(nextSlide, 6500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, slides.length]);

  if (slides.length === 0) return null;

  const currentSlide = slides[currentSlideIndex];

  const handleCtaClick = (link: string) => {
    if (link === 'test-ride') {
      setIsTestRideOpen(true);
    } else if (link === 'sport' || link === 'superbike' || link === 'scooter' || link === 'commuter') {
      const el = document.getElementById('models-range');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (link === 'battery') {
      const el = document.getElementById('powermesh-tech');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (link === 'calculator') {
      const el = document.getElementById('savings-calculator');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      const el = document.getElementById('models-range');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSecondaryCtaClick = (link: string) => {
    if (link === 'test-ride') {
      setIsTestRideOpen(true);
    } else if (link === 'specs') {
      const flagship = products.find((p) => p.category === 'superbike') || products[0];
      if (flagship) {
        setIsConfiguratorOpen(true);
        setConfiguratorProduct(flagship);
      }
    } else if (link === 'dealers') {
      setIsDealerLocatorOpen(true);
    } else {
      setIsTestRideOpen(true);
    }
  };

  return (
    <div
      className="relative w-full min-h-[85vh] lg:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-black text-white group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Image Carousel with motion */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={getSafeImageUrl(currentSlide.image)}
            alt={currentSlide.title}
            referrerPolicy="no-referrer"
            onError={handleImageError}
            className="w-full h-full object-cover object-center brightness-[0.75] contrast-[1.05]"
          />
          {/* Gradient overlays for cinematic contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-black/40 to-black/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Main Hero Content Layer */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="max-w-2xl"
          >
            {/* Offer / Category Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD100]/95 text-black font-extrabold text-xs tracking-wider uppercase shadow-xl mb-4">
              <Sparkles className="w-3.5 h-3.5 fill-black" />
              <span>{currentSlide.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight font-display text-white uppercase leading-[1.05]">
              {currentSlide.title}
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl font-medium text-zinc-200 mt-4 leading-relaxed max-w-xl">
              {currentSlide.subtitle}
            </p>

            {/* Limited Promo Note */}
            {currentSlide.promoNote && (
              <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#FFD100] bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-lg border border-[#FFD100]/30 w-fit">
                <span>{currentSlide.promoNote}</span>
              </div>
            )}

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => handleCtaClick(currentSlide.ctaLink)}
                className="flex items-center gap-2 bg-[#FFD100] hover:bg-[#ffe043] text-black px-7 py-3.5 rounded-full font-extrabold text-sm uppercase tracking-wider shadow-2xl shadow-[#FFD100]/30 hover:scale-105 active:scale-95 transition-all"
              >
                <span>{currentSlide.ctaText}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                onClick={() => handleSecondaryCtaClick(currentSlide.secondaryCtaLink)}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 px-6 py-3.5 rounded-full font-bold text-sm uppercase tracking-wider hover:border-white transition-all"
              >
                <Zap className="w-4 h-4 text-[#FFD100] fill-[#FFD100]" />
                <span>{currentSlide.secondaryCtaText}</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Controls & Indicators */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 w-full flex items-center justify-between">
        {/* Navigation Dots */}
        <div className="flex items-center gap-2.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlideIndex
                  ? 'w-10 bg-[#FFD100] shadow-[0_0_12px_#FFD100]'
                  : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Arrow Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full bg-black/50 hover:bg-[#FFD100] hover:text-black text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all active:scale-90"
            title="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full bg-black/50 hover:bg-[#FFD100] hover:text-black text-white border border-white/20 flex items-center justify-center backdrop-blur-md transition-all active:scale-90"
            title="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Value Ticker Strip */}
      <div className="relative z-10 w-full bg-zinc-950/90 border-t border-white/10 backdrop-blur-xl py-4 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="flex items-center justify-center gap-3 py-1">
            <Gauge className="w-5 h-5 text-[#FFD100]" />
            <div className="text-left">
              <span className="block text-sm font-black text-white tracking-wide">0–60 in 2.6s</span>
              <span className="block text-[11px] text-zinc-400">Instant Axial-Flux Torque</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 py-1">
            <BatteryCharging className="w-5 h-5 text-[#FFD100]" />
            <div className="text-left">
              <span className="block text-sm font-black text-white tracking-wide">240 KM Range</span>
              <span className="block text-[11px] text-zinc-400">Solid-State Power Cells</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 py-1">
            <Zap className="w-5 h-5 text-[#FFD100]" />
            <div className="text-left">
              <span className="block text-sm font-black text-white tracking-wide">60-Sec Swapping</span>
              <span className="block text-[11px] text-zinc-400">PowerMesh™ City Stations</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 py-1">
            <ShieldCheck className="w-5 h-5 text-[#FFD100]" />
            <div className="text-left">
              <span className="block text-sm font-black text-white tracking-wide">5-Year Warranty</span>
              <span className="block text-[11px] text-zinc-400">0% Financing Available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
