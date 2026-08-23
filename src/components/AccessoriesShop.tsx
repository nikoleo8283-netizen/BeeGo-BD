import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCategory, Product } from '../types';
import {
  ShoppingBag,
  Star,
  ShieldCheck,
  Zap,
  Sparkles,
  Check,
  Eye,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const AccessoriesShop: React.FC = () => {
  const {
    products,
    formatPrice,
    addToCart,
    setSelectedProductForModal,
  } = useStore();

  const [filter, setFilter] = useState<'all' | 'gear' | 'battery' | 'parts'>('all');

  const gearProducts = products.filter((p) =>
    ['gear', 'battery', 'parts'].includes(p.category)
  );

  const filteredGear =
    filter === 'all'
      ? gearProducts
      : gearProducts.filter((p) => p.category === filter);

  return (
    <section id="accessories-shop" className="py-24 bg-[#0B0B0C] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD100]/10 text-[#FFD100] border border-[#FFD100]/20 text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Engineered Gear & Parts</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white uppercase">
              Riding Gear & <span className="text-[#FFD100]">Accessories</span>
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base mt-2 max-w-xl leading-relaxed">
              Equip yourself with aerospace-grade carbon helmets, CE Level 2 armored apparel, GaN chargers, and authentic Beego parts.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {[
              { id: 'all', label: 'All Accessories' },
              { id: 'gear', label: 'Helmets & Armor' },
              { id: 'battery', label: 'Power & Charging' },
              { id: 'parts', label: 'Smart Tech & Parts' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#FFD100] text-black shadow-lg shadow-[#FFD100]/20 scale-105'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredGear.map((item) => {
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-2xl bg-zinc-900/80 border border-white/10 hover:border-[#FFD100]/40 overflow-hidden flex flex-col justify-between transition-all hover:shadow-[0_0_25px_rgba(255,209,0,0.1)]"
                >
                  {/* Image Container */}
                  <div
                    onClick={() => setSelectedProductForModal(item)}
                    className="relative h-52 bg-zinc-950 overflow-hidden cursor-pointer flex items-center justify-center p-4"
                  >
                    <img
                      src={getSafeImageUrl(item.images[0])}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      onError={handleImageError}
                      className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                    />

                    {item.badge && (
                      <span className="absolute top-3 left-3 bg-[#FFD100] text-black text-[10px] font-black uppercase px-2 py-0.5 rounded shadow">
                        {item.badge}
                      </span>
                    )}

                    {/* Quick View */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProductForModal(item);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md bg-black/60 text-zinc-300 hover:text-[#FFD100] transition-all border border-white/15"
                      title="View Details"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Rating */}
                      <div className="flex items-center gap-1.5 text-xs text-amber-400 mb-1.5">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < Math.floor(item.rating)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-zinc-600'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] text-zinc-400 font-medium">
                          ({item.reviewsCount})
                        </span>
                      </div>

                      <h4
                        onClick={() => setSelectedProductForModal(item)}
                        className="text-sm font-bold text-white group-hover:text-[#FFD100] transition-colors cursor-pointer line-clamp-2 leading-snug"
                      >
                        {item.name}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-1">
                        {item.tagline}
                      </p>
                    </div>

                    {/* Price and Add button */}
                    <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-base font-black text-white font-display">
                          {formatPrice(item.salePrice || item.price)}
                        </span>
                        {item.salePrice && (
                          <span className="text-xs text-zinc-500 line-through ml-1.5">
                            {formatPrice(item.price)}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => addToCart(item)}
                        className="flex items-center gap-1.5 bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-3 py-2 rounded-xl text-xs uppercase tracking-wider transition-transform active:scale-95 shadow"
                        title="Add to Shopping Bag"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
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
