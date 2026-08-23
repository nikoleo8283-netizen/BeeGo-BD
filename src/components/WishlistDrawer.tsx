import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    products,
    formatPrice,
    addToCart,
    toggleWishlist,
    setSelectedProductForModal,
  } = useStore();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsWishlistOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-screen max-w-md bg-zinc-950 border-l border-white/10 text-white flex flex-col justify-between shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#FFD100] text-black flex items-center justify-center font-black">
                <Heart className="w-4 h-4 fill-black" />
              </div>
              <h3 className="text-lg font-black font-display text-white uppercase tracking-tight">
                Saved Wishlist ({wishlistedProducts.length})
              </h3>
            </div>

            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-white/5">
            {wishlistedProducts.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-600 mb-4">
                  <Heart className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white">No saved vehicles or gear</h4>
                <p className="text-xs text-zinc-400 mt-1 max-w-xs">
                  Tap the heart icon on any bike, battery, or gear item to save it for later.
                </p>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="mt-6 bg-[#FFD100] text-black font-extrabold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
                >
                  Browse Range
                </button>
              </div>
            ) : (
              wishlistedProducts.map((p) => (
                <div key={p.id} className="pt-4 first:pt-0 flex gap-4">
                  <div
                    onClick={() => {
                      setIsWishlistOpen(false);
                      setSelectedProductForModal(p);
                    }}
                    className="w-20 h-20 rounded-xl bg-zinc-900 overflow-hidden flex-shrink-0 border border-white/10 cursor-pointer"
                  >
                    <img
                      src={getSafeImageUrl(p.images[0])}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      onError={handleImageError}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          onClick={() => {
                            setIsWishlistOpen(false);
                            setSelectedProductForModal(p);
                          }}
                          className="text-sm font-bold text-white hover:text-[#FFD100] transition-colors cursor-pointer truncate"
                        >
                          {p.name}
                        </h4>
                        <button
                          onClick={() => toggleWishlist(p.id)}
                          className="text-zinc-500 hover:text-red-400 p-1"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <span className="text-xs text-zinc-400 block mt-0.5">
                        {p.category.toUpperCase()} • {p.specs?.rangeKm ? `${p.specs.rangeKm} km Range` : p.tagline}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm font-black text-white font-display">
                        {formatPrice(p.salePrice || p.price)}
                      </span>

                      <button
                        onClick={() => {
                          addToCart(p);
                          toggleWishlist(p.id);
                        }}
                        className="flex items-center gap-1.5 bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-3 py-1.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlistedProducts.length > 0 && (
            <div className="p-6 bg-zinc-900 border-t border-white/10 flex justify-between items-center">
              <span className="text-xs text-zinc-400">
                {wishlistedProducts.length} Items Saved
              </span>
              <button
                onClick={() => {
                  wishlistedProducts.forEach((p) => addToCart(p));
                  setIsWishlistOpen(false);
                }}
                className="bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider shadow"
              >
                Add All to Shopping Bag
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
