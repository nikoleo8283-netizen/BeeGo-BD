import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { BeegoLogo } from './BeegoLogo';
import { CategoryDrawer } from './CategoryDrawer';
import {
  ShoppingBag,
  Search,
  Zap,
  MapPin,
  Menu,
  ChevronDown,
  Sparkles,
  ArrowRight,
  Sliders,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    setIsCartOpen,
    setIsTestRideOpen,
    setIsDealerLocatorOpen,
    setIsSearchOpen,
    setSelectedProductForModal,
    setIsConfiguratorOpen,
    setConfiguratorProduct,
    products,
    formatPrice,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isCategoryDrawerOpen, setIsCategoryDrawerOpen] = useState(false);
  const [isModelsDropdownOpen, setIsModelsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bikeProducts = products.filter((p) =>
    ['superbike', 'sport', 'commuter', 'scooter'].includes(p.category)
  );

  const scrollToSection = (id: string) => {
    setIsCategoryDrawerOpen(false);
    setIsModelsDropdownOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 group text-left focus:outline-none"
              title="Beego Electric Performance"
            >
              <BeegoLogo size="md" />
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-300">
              {/* Models dropdown trigger */}
              <div
                className="relative"
                onMouseEnter={() => setIsModelsDropdownOpen(true)}
                onMouseLeave={() => setIsModelsDropdownOpen(false)}
              >
                <button
                  onClick={() => scrollToSection('models-range')}
                  className="flex items-center gap-1 hover:text-[#FFD100] py-2 transition-colors group"
                >
                  <span>Models</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isModelsDropdownOpen ? 'rotate-180 text-[#FFD100]' : ''
                    }`}
                  />
                </button>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {isModelsDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full -left-20 w-[640px] p-6 rounded-2xl glass-dark border border-white/10 shadow-2xl backdrop-blur-2xl grid grid-cols-2 gap-4 z-50"
                    >
                      <div className="col-span-2 pb-2 border-b border-white/10 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#FFD100] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          The Beego Pure Electric Lineup
                        </span>
                        <button
                          onClick={() => scrollToSection('models-range')}
                          className="text-xs text-zinc-400 hover:text-white flex items-center gap-1"
                        >
                          View All ({bikeProducts.length}) <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>

                      {bikeProducts.slice(0, 4).map((bike) => (
                        <div
                          key={bike.id}
                          onClick={() => {
                            setSelectedProductForModal(bike);
                            setIsModelsDropdownOpen(false);
                          }}
                          className="flex items-center gap-3.5 p-3 rounded-xl hover:bg-white/5 cursor-pointer border border-transparent hover:border-white/10 transition-all group"
                        >
                          <div className="w-20 h-14 rounded-lg bg-zinc-900 overflow-hidden flex-shrink-0 relative">
                            <img
                              src={bike.images[0]}
                              alt={bike.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {bike.badge && (
                              <span className="absolute top-1 left-1 text-[8px] font-bold bg-[#FFD100] text-black px-1.5 py-0.5 rounded">
                                {bike.badge}
                              </span>
                            )}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white group-hover:text-[#FFD100] transition-colors leading-tight">
                              {bike.name}
                            </h4>
                            <p className="text-xs text-zinc-400 mt-0.5">
                              From <span className="text-[#FFD100] font-semibold">{formatPrice(bike.salePrice || bike.price)}</span>
                            </p>
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-zinc-500">
                              <span>{bike.specs?.rangeKm} km Range</span>
                              <span>•</span>
                              <span>{bike.specs?.topSpeedKmh} km/h</span>
                            </div>
                          </div>
                        </div>
                      ))}

                      <div className="col-span-2 pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                        <button
                          onClick={() => {
                            setIsConfiguratorOpen(true);
                            setConfiguratorProduct(bikeProducts[0]);
                            setIsModelsDropdownOpen(false);
                          }}
                          className="flex items-center gap-1.5 text-[#FFD100] font-semibold hover:underline"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                          Launch 3D Custom Bike Builder
                        </button>
                        <button
                          onClick={() => {
                            setIsTestRideOpen(true);
                            setIsModelsDropdownOpen(false);
                          }}
                          className="text-zinc-300 hover:text-white font-medium"
                        >
                          Book Free VIP Test Ride →
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button onClick={() => scrollToSection('powermesh-tech')} className="hover:text-[#FFD100] transition-colors">
                PowerMesh™ Battery
              </button>
              <button onClick={() => scrollToSection('accessories-shop')} className="hover:text-[#FFD100] transition-colors">
                Gear & Accessories
              </button>
              <button onClick={() => scrollToSection('savings-calculator')} className="hover:text-[#FFD100] transition-colors">
                Savings Calculator
              </button>
              <button onClick={() => scrollToSection('beego-journal')} className="hover:text-[#FFD100] transition-colors">
                Journal
              </button>
              <button
                onClick={() => setIsDealerLocatorOpen(true)}
                className="hover:text-[#FFD100] transition-colors flex items-center gap-1"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FFD100]" />
                <span>Dealers</span>
              </button>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-full text-zinc-300 hover:text-[#FFD100] hover:bg-white/5 transition-colors"
              title="Search bikes, accessories, articles"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-zinc-900/90 hover:bg-zinc-800 border border-white/10 px-3.5 py-2 rounded-full text-white transition-all hover:border-[#FFD100]/50 group"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-[#FFD100] group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold hidden sm:inline">Bag</span>
              {cartCount > 0 && (
                <span className="bg-[#FFD100] text-black text-xs font-black px-1.5 py-0.5 rounded-full leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            {/* VIP Test Ride CTA Button */}
            <button
              onClick={() => setIsTestRideOpen(true)}
              className="hidden sm:flex items-center gap-2 bg-[#FFD100] hover:bg-[#ffe043] text-black px-5 py-2 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#FFD100]/20 hover:scale-105 active:scale-95 transition-all"
            >
              <Zap className="w-3.5 h-3.5 fill-black" />
              <span>Book Test Ride</span>
            </button>

            {/* 3-Lines Menu Icon Button (= / ≡) that opens the Categories Catalog */}
            <button
              onClick={() => setIsCategoryDrawerOpen(true)}
              className="p-2 sm:p-2.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 hover:text-[#FFD100] border border-white/10 hover:border-[#FFD100]/50 transition-all flex items-center justify-center group"
              title="Open Categories & Divisions Menu"
              aria-label="Open Categories & Divisions Menu"
            >
              <Menu className="w-5 h-5 group-hover:scale-110 transition-transform text-[#FFD100]" />
            </button>
          </div>
        </div>
      </header>

      {/* Category Mega Drawer opened when clicking the 3-lines menu icon (=) */}
      <CategoryDrawer
        isOpen={isCategoryDrawerOpen}
        onClose={() => setIsCategoryDrawerOpen(false)}
      />
    </>
  );
};

