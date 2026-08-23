import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCategory } from '../types';
import {
  Zap,
  Gauge,
  Navigation,
  BatteryCharging,
  ShieldCheck,
  Wrench,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Flame,
  Wind,
  Compass,
  Cpu,
  Radio,
  Eye,
  Shield,
  Disc,
  CheckCircle2,
  X,
  Layers,
  MapPin,
  Sliders,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface CategorySubItem {
  name: string;
  tagline: string;
  icon: React.ElementType;
  badge?: string;
  targetCategory: ProductCategory;
  targetProductId?: string;
  metric?: string;
}

export interface MainCategoryItem {
  id: string;
  title: string;
  categoryKey: ProductCategory;
  icon: React.ElementType;
  accentColor: string;
  tagline: string;
  highlightBadge: string;
  subcategories: CategorySubItem[];
  featuredProductId?: string;
}

export const CATEGORY_CATALOG: MainCategoryItem[] = [
  {
    id: 'cat-superbikes',
    title: 'Superbikes & Hypersport',
    categoryKey: 'superbike',
    icon: Zap,
    accentColor: '#FFD100',
    highlightBadge: '210 km/h Peak',
    tagline: 'Liquid-cooled axial flux superbikes with track launch control',
    featuredProductId: 'prod-hyperion-r',
    subcategories: [
      {
        name: 'Hyperion R Track Series',
        tagline: '32 kW Axial Flux • 180 Nm • 0-60 in 2.6s',
        icon: Flame,
        badge: 'Flagship',
        targetCategory: 'superbike',
        targetProductId: 'prod-hyperion-r',
        metric: '240 km Range',
      },
      {
        name: 'Carbon Monocoque & Aero Fairings',
        tagline: 'Active downforce winglets & 800V DC fast charging',
        icon: Wind,
        badge: 'Aerodynamics',
        targetCategory: 'superbike',
        targetProductId: 'prod-hyperion-r',
        metric: '28 min Fast Charge',
      },
    ],
  },
  {
    id: 'cat-sport',
    title: 'Sport & Streetfighters',
    categoryKey: 'sport',
    icon: Gauge,
    accentColor: '#F59E0B',
    highlightBadge: 'Raw Torque',
    tagline: 'Aggressive naked street bikes built for instantaneous torque',
    featuredProductId: 'prod-apex-gt',
    subcategories: [
      {
        name: 'Apex GT Naked Streetfighter',
        tagline: '22 kW Peak • Dynamic Brembo regenerative ABS',
        icon: Zap,
        badge: 'Best Seller',
        targetCategory: 'sport',
        targetProductId: 'prod-apex-gt',
        metric: '180 km Range',
      },
      {
        name: 'Volt Cruiser Ergonomic Touring',
        tagline: 'Comfort GT upright geometry with 7.2" OLED GPS',
        icon: Compass,
        badge: 'Comfort Touring',
        targetCategory: 'commuter',
        targetProductId: 'prod-volt-cruiser',
        metric: '160 km Range',
      },
    ],
  },
  {
    id: 'cat-scooter',
    title: 'Smart City Scooters',
    categoryKey: 'scooter',
    icon: Navigation,
    accentColor: '#10B981',
    highlightBadge: 'BeegoOS 4G',
    tagline: 'Connected electric urban mobility for metropolitan commutes',
    featuredProductId: 'prod-urban-pulse',
    subcategories: [
      {
        name: 'Urban Pulse Neo Maxi-Scooter',
        tagline: 'Dual removable swappable packs • 90 km/h speed',
        icon: Cpu,
        badge: 'Smart EV',
        targetCategory: 'scooter',
        targetProductId: 'prod-urban-pulse',
        metric: '120 km City Range',
      },
      {
        name: 'Eco Urban Fleet & Commuters',
        tagline: 'Stepless regen throttle & anti-theft smart geofencing',
        icon: BatteryCharging,
        badge: 'Zero Emission',
        targetCategory: 'scooter',
        targetProductId: 'prod-urban-pulse',
        metric: 'Under 1 hr Swap',
      },
    ],
  },
  {
    id: 'cat-battery',
    title: 'PowerMesh™ Battery & Energy',
    categoryKey: 'battery',
    icon: BatteryCharging,
    accentColor: '#3B82F6',
    highlightBadge: '60s Swappable',
    tagline: 'Solid-state high density swappable battery modules & chargers',
    featuredProductId: 'prod-powermesh-battery',
    subcategories: [
      {
        name: 'Solid-State Battery Swap Pods',
        tagline: '4.8 kWh & 8.2 kWh universal quick-latch packs',
        icon: Radio,
        badge: 'Solid-State',
        targetCategory: 'battery',
        targetProductId: 'prod-powermesh-battery',
        metric: '3,000+ Cycles',
      },
      {
        name: 'GaN UltraFast Home Wallboxes',
        tagline: '3.3 kW GaN smart charging with solar DC integration',
        icon: Zap,
        badge: 'GaN Tech',
        targetCategory: 'battery',
        targetProductId: 'prod-gan-fast-charger',
        metric: '3.3 kW Output',
      },
    ],
  },
  {
    id: 'cat-gear',
    title: 'Performance Riding Gear',
    categoryKey: 'gear',
    icon: ShieldCheck,
    accentColor: '#8B5CF6',
    highlightBadge: 'ECE 22.06 & CE-2',
    tagline: 'Aerospace carbon fiber helmets with heads-up displays & armor',
    featuredProductId: 'prod-carbon-helmet',
    subcategories: [
      {
        name: 'Aero-Carbon Smart HUD Helmets',
        tagline: 'Integrated HUD optic visor & Bluetooth 5.3 mesh intercom',
        icon: Eye,
        badge: 'HUD Optical',
        targetCategory: 'gear',
        targetProductId: 'prod-carbon-helmet',
        metric: '1,280g Ultra-Light',
      },
      {
        name: 'CE Level-2 Armored Kevlar Apparel',
        tagline: 'D3O impact protection jackets with waterproof membranes',
        icon: Shield,
        badge: 'CE Level-2',
        targetCategory: 'gear',
        targetProductId: 'prod-armored-jacket',
        metric: 'Abrasion Grade AAA',
      },
    ],
  },
  {
    id: 'cat-parts',
    title: 'Genuine Performance Parts',
    categoryKey: 'parts',
    icon: Wrench,
    accentColor: '#EC4899',
    highlightBadge: 'OEM Dyno Tuned',
    tagline: 'Track-tested Brembo braking packages, suspension & firmware',
    featuredProductId: 'prod-brembo-caliper-kit',
    subcategories: [
      {
        name: 'Brembo Racing Monobloc Kits',
        tagline: 'Quad-piston radial calipers & floating ventilated discs',
        icon: Disc,
        badge: 'Track-Ready',
        targetCategory: 'parts',
        targetProductId: 'prod-brembo-caliper-kit',
        metric: 'High Heat Alloy',
      },
      {
        name: 'HyperBoost Performance Modules',
        tagline: 'OTA ECU flash upgrade unlocking +15% launch torque',
        icon: Cpu,
        badge: 'Software Dyno',
        targetCategory: 'parts',
        targetProductId: 'prod-hyperboost-tuning-module',
        metric: '+15% Peak Torque',
      },
    ],
  },
];

interface CategoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CategoryDrawer: React.FC<CategoryDrawerProps> = ({ isOpen, onClose }) => {
  const { products, setSelectedProductForModal, addToast } = useStore();
  const [selectedMainCat, setSelectedMainCat] = useState<string>(CATEGORY_CATALOG[0].id);

  const activeCategoryData =
    CATEGORY_CATALOG.find((c) => c.id === selectedMainCat) || CATEGORY_CATALOG[0];

  const handleNavigate = (sub: CategorySubItem) => {
    onClose();

    if (sub.targetProductId) {
      const foundProduct = products.find((p) => p.id === sub.targetProductId);
      if (foundProduct) {
        setSelectedProductForModal(foundProduct);
        addToast('Catalog Navigation', `Viewing ${foundProduct.name} specifications.`);
        return;
      }
    }

    const targetSection = ['superbike', 'sport', 'commuter', 'scooter'].includes(sub.targetCategory)
      ? 'models-range'
      : 'accessories-shop';

    const el = document.getElementById(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    addToast('Category Filter', `Exploring ${sub.name}.`);
  };

  const handleMainCatClick = (mainCat: MainCategoryItem) => {
    onClose();

    const targetSection = ['superbike', 'sport', 'commuter', 'scooter'].includes(mainCat.categoryKey)
      ? 'models-range'
      : 'accessories-shop';

    const el = document.getElementById(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    addToast('Category Navigation', `Browsing ${mainCat.title}.`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-screen max-w-2xl lg:max-w-3xl bg-[#0B0C0E] border-l border-white/10 shadow-2xl flex flex-col h-full text-white"
            >
              {/* Header */}
              <div className="px-6 py-5 bg-zinc-950 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#FFD100] text-black flex items-center justify-center font-black shadow-lg shadow-[#FFD100]/20">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase text-[#FFD100] tracking-widest block">
                      Product Divisions
                    </span>
                    <h3 className="text-base sm:text-lg font-black font-display text-white uppercase tracking-wider">
                      Categories & Performance Lines
                    </h3>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-white/10"
                  title="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Content: Responsive Layout */}
              <div className="flex-1 overflow-hidden flex flex-col md:grid md:grid-cols-12">
                {/* Mobile Horizontal Tabs (< md) & Desktop Left Column (>= md) */}
                <div className="md:col-span-5 p-3 sm:p-4 bg-zinc-950/80 border-b md:border-b-0 md:border-r border-white/10 overflow-x-auto md:overflow-y-auto shrink-0 flex md:flex-col gap-2 no-scrollbar">
                  <div className="hidden md:flex px-2 pb-1 text-[10px] font-black uppercase tracking-wider text-zinc-400 items-center justify-between">
                    <span>Select Category</span>
                    <span>(6 Divisions)</span>
                  </div>

                  {CATEGORY_CATALOG.map((cat) => {
                    const IconComp = cat.icon;
                    const isSelected = selectedMainCat === cat.id;

                    return (
                      <div
                        key={cat.id}
                        onMouseEnter={() => setSelectedMainCat(cat.id)}
                        onClick={() => setSelectedMainCat(cat.id)}
                        className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl cursor-pointer transition-all border flex items-center justify-between shrink-0 whitespace-nowrap md:whitespace-normal min-w-[160px] md:min-w-0 ${
                          isSelected
                            ? 'bg-zinc-900 border-[#FFD100]/60 shadow-lg'
                            : 'bg-zinc-900/40 border-white/5 hover:bg-zinc-900/70 hover:border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3">
                          <div
                            className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center transition-transform shrink-0 ${
                              isSelected
                                ? 'bg-[#FFD100] text-black shadow-md scale-105'
                                : 'bg-zinc-800 text-zinc-300'
                            }`}
                          >
                            <IconComp className="w-4 h-4 sm:w-5 sm:h-5" />
                          </div>
                          <div className="text-left">
                            <h4
                              className={`text-xs font-black tracking-wide ${
                                isSelected ? 'text-white' : 'text-zinc-300'
                              }`}
                            >
                              {cat.title}
                            </h4>
                            <span className="text-[10px] text-zinc-400 block line-clamp-1 mt-0.5">
                              {cat.highlightBadge}
                            </span>
                          </div>
                        </div>

                        <ChevronRight
                          className={`hidden md:block w-4 h-4 transition-transform ${
                            isSelected ? 'text-[#FFD100] translate-x-1' : 'text-zinc-600'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Active Category Details & Subcategories */}
                <div className="md:col-span-7 p-4 sm:p-6 bg-zinc-900/30 overflow-y-auto flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    {/* Active Division Banner */}
                    <div className="p-3.5 sm:p-4 rounded-2xl bg-zinc-950/80 border border-white/10 flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FFD100]/10 text-[#FFD100] flex items-center justify-center font-bold shrink-0">
                          {React.createElement(activeCategoryData.icon, { className: 'w-4 h-4 sm:w-5 sm:h-5' })}
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-black text-white uppercase font-display">
                            {activeCategoryData.title}
                          </h4>
                          <p className="text-[11px] sm:text-xs text-zinc-400 mt-0.5">{activeCategoryData.tagline}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleMainCatClick(activeCategoryData)}
                        className="text-[11px] sm:text-xs font-bold text-[#FFD100] hover:underline flex items-center gap-1 shrink-0 mt-1"
                      >
                        <span>View All</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Subcategories */}
                    <div className="space-y-2.5 sm:space-y-3">
                      <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 block">
                        Subcategory Lines & Model Specs
                      </span>

                      {activeCategoryData.subcategories.map((sub, idx) => {
                        const SubIcon = sub.icon;
                        return (
                          <div
                            key={idx}
                            onClick={() => handleNavigate(sub)}
                            className="p-3 sm:p-4 rounded-2xl bg-zinc-950/90 hover:bg-zinc-900 border border-white/10 hover:border-[#FFD100]/60 cursor-pointer transition-all group shadow-sm hover:shadow-[0_0_25px_rgba(255,209,0,0.12)]"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-3">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-zinc-900 border border-white/10 group-hover:border-[#FFD100]/40 flex items-center justify-center text-[#FFD100] shrink-0 mt-0.5">
                                  <SubIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h5 className="text-xs sm:text-sm font-black text-white group-hover:text-[#FFD100] transition-colors">
                                      {sub.name}
                                    </h5>
                                    {sub.badge && (
                                      <span className="text-[9px] font-black bg-[#FFD100]/15 text-[#FFD100] px-2 py-0.5 rounded-full border border-[#FFD100]/30 uppercase">
                                        {sub.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-relaxed">
                                    {sub.tagline}
                                  </p>
                                </div>
                              </div>

                              {sub.metric && (
                                <span className="text-[9px] sm:text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg border border-emerald-500/20 whitespace-nowrap shrink-0">
                                  {sub.metric}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bottom Footer Info */}
                  <div className="pt-3 sm:pt-4 border-t border-white/10 space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-2 text-[11px] sm:text-xs text-zinc-400">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFD100] shrink-0" />
                      <span>Official Warranty & Fast Delivery</span>
                    </div>

                    <button
                      onClick={() => handleMainCatClick(activeCategoryData)}
                      className="w-full py-2.5 sm:py-3 rounded-xl bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#FFD100]/20"
                    >
                      <span>Explore {activeCategoryData.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
