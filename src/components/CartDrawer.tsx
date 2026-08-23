import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Tag,
  Gift,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSafeImageUrl, handleImageError } from '../utils/imageHelper';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    formatPrice,
    setIsCheckoutOpen,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');

  if (!isCartOpen) return null;

  // Free Helmet unlock progress bar threshold: $1500
  const freeGiftThreshold = 1500;
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeGiftThreshold) * 100));
  const remainingForGift = Math.max(0, freeGiftThreshold - cartSubtotal);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput) {
      const ok = applyPromoCode(promoInput);
      if (ok) setPromoInput('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsCartOpen(false)}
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
                <ShoppingBag className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-black font-display tracking-tight text-white uppercase">
                Your Shopping Bag ({cart.length})
              </h3>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Helmet / Incentive Progress Meter */}
          <div className="bg-zinc-900/90 px-6 py-3.5 border-b border-white/5">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-1.5 font-bold text-white">
                <Gift className="w-3.5 h-3.5 text-[#FFD100]" />
                {remainingForGift === 0 ? (
                  <span className="text-[#FFD100] font-black">
                    🎉 Free Beego Carbon Smart Helmet Unlocked!
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-[#FFD100]">{formatPrice(remainingForGift)}</strong> more for Free Carbon Helmet
                  </span>
                )}
              </span>
              <span className="text-[11px] font-extrabold text-zinc-400">
                {progressPercent}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full bg-gradient-to-r from-[#FFD100] to-[#FFE566] rounded-full transition-all duration-500"
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-white/5">
            {cart.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center text-zinc-600 mb-4">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white">Your bag is empty</h4>
                <p className="text-xs text-zinc-400 mt-1 max-w-xs">
                  Discover our flagship electric motorcycles, swappable batteries, and carbon riding gear.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-6 bg-[#FFD100] text-black font-extrabold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
                >
                  Explore Models
                </button>
              </div>
            ) : (
              cart.map((item, idx) => {
                const unitPrice = item.product.salePrice || item.product.price;
                return (
                  <div key={`${item.product.id}-${item.selectedColor || ''}-${idx}`} className="pt-4 first:pt-0 flex gap-4">
                    {/* Item Image */}
                    <div className="w-20 h-20 rounded-xl bg-zinc-900 overflow-hidden flex-shrink-0 border border-white/10">
                      <img
                        src={getSafeImageUrl(item.product.images[0])}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        onError={handleImageError}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-bold text-white line-clamp-1">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                            className="text-zinc-500 hover:text-red-400 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {item.selectedColor && (
                          <span className="text-[11px] text-zinc-400 block mt-0.5">
                            Finish: <strong className="text-zinc-200">{item.selectedColor}</strong>
                          </span>
                        )}

                        {item.batterySwapPlan && (
                          <span className="text-[10px] text-[#FFD100] font-bold block mt-0.5">
                            + PowerMesh Unlimited Swap Plan
                          </span>
                        )}

                        {item.performanceTuningPack && (
                          <span className="text-[10px] text-[#FFD100] font-bold block mt-0.5">
                            + HyperBoost Performance Pack
                          </span>
                        )}
                      </div>

                      {/* Quantity & Price */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2 bg-zinc-900 border border-white/10 rounded-lg px-2 py-1">
                          <button
                            onClick={() =>
                              updateCartQuantity(item.product.id, item.quantity - 1, item.selectedColor)
                            }
                            className="text-zinc-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-black text-white px-1">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateCartQuantity(item.product.id, item.quantity + 1, item.selectedColor)
                            }
                            className="text-zinc-400 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-black text-white font-display">
                          {formatPrice(unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cart.length > 0 && (
            <div className="p-6 bg-zinc-900/95 border-t border-white/10 space-y-4">
              {/* Promo code input */}
              {appliedPromo ? (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#FFD100]/10 border border-[#FFD100]/30 text-xs">
                  <div className="flex items-center gap-1.5 text-[#FFD100] font-bold">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Coupon {appliedPromo} Applied</span>
                  </div>
                  <button
                    onClick={removePromoCode}
                    className="text-zinc-400 hover:text-white text-xs font-semibold"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code (e.g. BEEGOVIP10)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 bg-black border border-white/10 px-3 py-2 rounded-xl text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FFD100] uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-4 py-2 rounded-xl text-xs uppercase tracking-wider border border-white/10"
                  >
                    Apply
                  </button>
                </form>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-zinc-400 pt-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-bold">{formatPrice(cartSubtotal)}</span>
                </div>

                {cartDiscount > 0 && (
                  <div className="flex justify-between text-[#FFD100]">
                    <span>VIP Launch Discount</span>
                    <span className="font-bold">-{formatPrice(cartDiscount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Enclosed EV Delivery</span>
                  <span className="text-emerald-400 font-bold">FREE (Complimentary)</span>
                </div>

                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-white/10">
                  <span>Estimated Total</span>
                  <span className="text-[#FFD100] font-display text-xl">{formatPrice(cartTotal)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold py-3.5 rounded-full text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>Proceed to VIP Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-400">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FFD100]" />
                <span>5-Year Warranty & 30-Day Happiness Guarantee</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
