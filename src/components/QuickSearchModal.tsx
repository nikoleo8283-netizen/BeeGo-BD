import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Article } from '../types';
import {
  Search,
  X,
  Zap,
  BookOpen,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const QuickSearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    products,
    articles,
    formatPrice,
    setSelectedProductForModal,
    setSelectedArticleForModal,
  } = useStore();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const cleanQ = query.trim().toLowerCase();

  const matchingProducts = cleanQ
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(cleanQ) ||
          p.category.toLowerCase().includes(cleanQ) ||
          p.description.toLowerCase().includes(cleanQ) ||
          p.tagline.toLowerCase().includes(cleanQ)
      )
    : [];

  const matchingArticles = cleanQ
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(cleanQ) ||
          a.excerpt.toLowerCase().includes(cleanQ) ||
          a.category.toLowerCase().includes(cleanQ)
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-24">
      {/* Backdrop */}
      <div
        onClick={() => setIsSearchOpen(false)}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="relative w-full max-w-2xl bg-zinc-950 border border-white/15 rounded-3xl text-white shadow-2xl overflow-hidden z-10 flex flex-col"
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center gap-3 bg-zinc-900/80">
          <Search className="w-5 h-5 text-[#FFD100] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search Beego bikes, batteries, carbon helmets, articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder:text-zinc-500 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-zinc-400 hover:text-white text-xs font-bold"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1 rounded-full text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-6 space-y-6">
          {!cleanQ ? (
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider block">
                Popular Searches
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  'Hyperion R Superbike',
                  'Apex GT Streetfighter',
                  'Solid-State Battery Pack',
                  'Carbon Smart Helmet',
                  'PowerMesh Swap',
                  'GaN Charger',
                  'Urban Pulse Neo',
                ].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 rounded-full bg-zinc-900 border border-white/10 text-xs font-semibold text-zinc-300 hover:text-white hover:border-[#FFD100] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : matchingProducts.length === 0 && matchingArticles.length === 0 ? (
            <div className="py-12 text-center text-zinc-500 text-xs">
              No matching products or journal articles found for "{query}".
            </div>
          ) : (
            <>
              {/* Matching Products */}
              {matchingProducts.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#FFD100] tracking-wider block mb-3">
                    Products & Gear ({matchingProducts.length})
                  </span>
                  <div className="space-y-2">
                    {matchingProducts.map((prod) => (
                      <div
                        key={prod.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSelectedProductForModal(prod);
                        }}
                        className="p-3 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900 border border-white/5 hover:border-[#FFD100]/40 flex items-center justify-between gap-3 cursor-pointer transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={getSafeImageUrl(prod.images[0])}
                            alt={prod.name}
                            referrerPolicy="no-referrer"
                            onError={handleImageError}
                            className="w-12 h-12 object-cover rounded-xl bg-zinc-950 flex-shrink-0"
                          />
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#FFD100] transition-colors">
                              {prod.name}
                            </h4>
                            <span className="text-[11px] text-zinc-400 block">
                              {prod.category.toUpperCase()} • {prod.tagline}
                            </span>
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <span className="text-xs sm:text-sm font-black text-white font-display block">
                            {formatPrice(prod.salePrice || prod.price)}
                          </span>
                          <span className="text-[10px] text-[#FFD100] font-bold">View Specs →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Articles */}
              {matchingArticles.length > 0 && (
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#FFD100] tracking-wider block mb-3">
                    Journal Articles ({matchingArticles.length})
                  </span>
                  <div className="space-y-2">
                    {matchingArticles.map((art) => (
                      <div
                        key={art.id}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSelectedArticleForModal(art);
                        }}
                        className="p-3 rounded-2xl bg-zinc-900/60 hover:bg-zinc-900 border border-white/5 hover:border-[#FFD100]/40 flex items-center justify-between gap-3 cursor-pointer transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center text-[#FFD100] flex-shrink-0">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#FFD100] transition-colors">
                              {art.title}
                            </h4>
                            <span className="text-[11px] text-zinc-400 block">
                              {art.category} • {art.readTime}
                            </span>
                          </div>
                        </div>

                        <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};
