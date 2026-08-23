import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CustomerDetails, Order } from '../types';
import {
  X,
  ShieldCheck,
  CreditCard,
  Smartphone,
  CheckCircle2,
  Lock,
  ArrowRight,
  Truck,
  Sparkles,
  Zap,
  Building,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    formatPrice,
    createOrder,
    setIsOrderTrackerOpen,
    setTrackedOrderNumber,
  } = useStore();

  const [step, setStep] = useState<'details' | 'payment' | 'processing' | 'confirmed'>('details');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const [form, setForm] = useState<CustomerDetails>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Dhaka',
    postalCode: '1212',
    country: 'Bangladesh',
    notes: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<Order['paymentMethod']>('credit_card');

  if (!isCheckoutOpen) return null;

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.phone || !form.address) {
      alert('Please fill out all required contact and delivery address fields.');
      return;
    }
    setStep('payment');
  };

  const handleProcessPayment = () => {
    setStep('processing');
    setTimeout(() => {
      const order = createOrder(form, paymentMethod);
      setConfirmedOrder(order);
      setStep('confirmed');
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={() => {
          if (step !== 'processing') setIsCheckoutOpen(false);
        }}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-zinc-950 border border-white/15 rounded-3xl text-white shadow-2xl overflow-hidden z-10"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-zinc-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#FFD100] text-black flex items-center justify-center font-black">
              <Zap className="w-4 h-4 fill-black" />
            </div>
            <div>
              <h3 className="text-lg font-black font-display text-white tracking-tight uppercase">
                {step === 'confirmed' ? 'Order Confirmed' : 'Beego VIP Checkout'}
              </h3>
              <span className="text-[11px] text-zinc-400">
                {step === 'details' && 'Step 1 of 2: Customer & Delivery Details'}
                {step === 'payment' && 'Step 2 of 2: Secure Payment & Financing'}
                {step === 'processing' && 'Authenticating with Secure Gateway...'}
                {step === 'confirmed' && 'Your vehicle is entered into the production queue'}
              </span>
            </div>
          </div>

          {step !== 'processing' && (
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {/* STEP 1: Details */}
            {step === 'details' && (
              <motion.form
                key="step-details"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleDetailsSubmit}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Asif Rahman"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-[#FFD100]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. asif@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-[#FFD100]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +880 1711-000000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-[#FFD100]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                      City / Division *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dhaka / Chittagong / California"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-[#FFD100]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                    Delivery Address (Street / Area / House) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. House 14, Road 7, Block D, Banani"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:border-[#FFD100]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-zinc-400 block mb-1">
                    Special Handover Instructions (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Requesting weekend delivery with certificate handover"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 px-4 py-2 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFD100]"
                  />
                </div>

                {/* Order Summary Mini Preview */}
                <div className="p-4 rounded-2xl bg-zinc-900/60 border border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-zinc-400 block">Total Due ({cart.length} items):</span>
                    <span className="text-lg font-black font-display text-[#FFD100]">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <Truck className="w-4 h-4" />
                    <span>Free Enclosed Delivery</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.form>
            )}

            {/* STEP 2: Payment Selector */}
            {step === 'payment' && (
              <motion.div
                key="step-payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase text-zinc-400 block">
                    Select Payment or Financing Method
                  </label>

                  {/* Option 1: Credit / Debit Card */}
                  <label
                    onClick={() => setPaymentMethod('credit_card')}
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'credit_card'
                        ? 'bg-zinc-900 border-[#FFD100] ring-1 ring-[#FFD100]'
                        : 'bg-zinc-900/50 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-[#FFD100]" />
                      <div>
                        <h4 className="text-sm font-bold text-white">Credit / Debit Card (Visa / MC / Amex)</h4>
                        <span className="text-xs text-zinc-400">Instant 256-bit encrypted checkout</span>
                      </div>
                    </div>
                    <span className="w-4 h-4 rounded-full border border-[#FFD100] flex items-center justify-center p-0.5">
                      {paymentMethod === 'credit_card' && (
                        <span className="w-full h-full bg-[#FFD100] rounded-full" />
                      )}
                    </span>
                  </label>

                  {/* Option 2: bKash / Nagad Mobile Banking */}
                  <label
                    onClick={() => setPaymentMethod('bkash')}
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'bkash'
                        ? 'bg-zinc-900 border-[#FFD100] ring-1 ring-[#FFD100]'
                        : 'bg-zinc-900/50 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-5 h-5 text-[#FFD100]" />
                      <div>
                        <h4 className="text-sm font-bold text-white">bKash / Nagad / Upay (Direct Wallet)</h4>
                        <span className="text-xs text-zinc-400">Instant mobile banking verification</span>
                      </div>
                    </div>
                    <span className="w-4 h-4 rounded-full border border-[#FFD100] flex items-center justify-center p-0.5">
                      {paymentMethod === 'bkash' && (
                        <span className="w-full h-full bg-[#FFD100] rounded-full" />
                      )}
                    </span>
                  </label>

                  {/* Option 3: Apple Pay */}
                  <label
                    onClick={() => setPaymentMethod('apple_pay')}
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'apple_pay'
                        ? 'bg-zinc-900 border-[#FFD100] ring-1 ring-[#FFD100]'
                        : 'bg-zinc-900/50 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-[#FFD100]" />
                      <div>
                        <h4 className="text-sm font-bold text-white">Apple Pay / Google Pay</h4>
                        <span className="text-xs text-zinc-400">One-touch biometric payment</span>
                      </div>
                    </div>
                    <span className="w-4 h-4 rounded-full border border-[#FFD100] flex items-center justify-center p-0.5">
                      {paymentMethod === 'apple_pay' && (
                        <span className="w-full h-full bg-[#FFD100] rounded-full" />
                      )}
                    </span>
                  </label>

                  {/* Option 4: 0% EMI Installments */}
                  <label
                    onClick={() => setPaymentMethod('emi_installments')}
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'emi_installments'
                        ? 'bg-zinc-900 border-[#FFD100] ring-1 ring-[#FFD100]'
                        : 'bg-zinc-900/50 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Building className="w-5 h-5 text-[#FFD100]" />
                      <div>
                        <h4 className="text-sm font-bold text-white">0% EMI Financing (Up to 24 Months)</h4>
                        <span className="text-xs text-zinc-400">Zero interest with partner bank cards</span>
                      </div>
                    </div>
                    <span className="w-4 h-4 rounded-full border border-[#FFD100] flex items-center justify-center p-0.5">
                      {paymentMethod === 'emi_installments' && (
                        <span className="w-full h-full bg-[#FFD100] rounded-full" />
                      )}
                    </span>
                  </label>
                </div>

                {/* Final Total Review */}
                <div className="p-4 rounded-2xl bg-zinc-900/80 border border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between text-zinc-400">
                    <span>Delivery Recipient:</span>
                    <span className="text-white font-bold">{form.fullName} ({form.city})</span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>Items Subtotal:</span>
                    <span className="text-white font-bold">{formatPrice(cartSubtotal)}</span>
                  </div>
                  {cartDiscount > 0 && (
                    <div className="flex justify-between text-[#FFD100]">
                      <span>VIP Discount:</span>
                      <span className="font-bold">-{formatPrice(cartDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-black text-white pt-2 border-t border-white/10">
                    <span>Total Amount:</span>
                    <span className="text-[#FFD100] font-display text-xl">{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className="text-xs font-bold text-zinc-400 hover:text-white uppercase tracking-wider"
                  >
                    ← Back to Details
                  </button>

                  <button
                    type="button"
                    onClick={handleProcessPayment}
                    className="bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:scale-105 flex items-center gap-2"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Authorize & Pay {formatPrice(cartTotal)}</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Processing Animation */}
            {step === 'processing' && (
              <motion.div
                key="step-proc"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-16 text-center flex flex-col items-center justify-center space-y-4"
              >
                <div className="relative w-16 h-16">
                  <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#FFD100]"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-[#FFD100]" />
                  </div>
                </div>
                <h4 className="text-xl font-bold font-display text-white">
                  Securing Your Beego Vehicle Allocation...
                </h4>
                <p className="text-xs text-zinc-400 max-w-sm">
                  Connecting to encrypted banking gateway and reserving chassis serial numbers in the factory assembly line.
                </p>
              </motion.div>
            )}

            {/* STEP 4: Confirmed Order Receipt */}
            {step === 'confirmed' && confirmedOrder && (
              <motion.div
                key="step-done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#FFD100] text-black flex items-center justify-center mx-auto shadow-2xl">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <span className="text-[11px] font-black uppercase text-[#FFD100] tracking-widest block">
                    VIP Order Successfully Placed
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black font-display text-white mt-1">
                    Welcome to the Beego Family!
                  </h3>
                  <p className="text-xs text-zinc-400 mt-2 max-w-md mx-auto">
                    We've emailed your VIP handover documents and invoice to <strong className="text-white">{confirmedOrder.customer.email}</strong>.
                  </p>
                </div>

                {/* Order ID Box */}
                <div className="p-4 rounded-2xl bg-zinc-900 border border-[#FFD100]/30 max-w-md mx-auto">
                  <span className="text-[10px] font-bold uppercase text-zinc-400 block">
                    Your Order Tracking Code
                  </span>
                  <span className="text-2xl font-black font-display text-[#FFD100] tracking-wider block mt-0.5">
                    {confirmedOrder.orderNumber}
                  </span>
                  <span className="text-xs text-zinc-400 mt-1 block">
                    Estimated Delivery: {confirmedOrder.estimatedDelivery}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setTrackedOrderNumber(confirmedOrder.orderNumber);
                      setIsOrderTrackerOpen(true);
                    }}
                    className="w-full sm:w-auto bg-[#FFD100] text-black font-extrabold px-6 py-3 rounded-full text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
                  >
                    Track Assembly & Delivery
                  </button>

                  <button
                    onClick={() => setIsCheckoutOpen(false)}
                    className="w-full sm:w-auto bg-zinc-800 hover:bg-zinc-700 text-white font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider border border-white/10"
                  >
                    Continue Browsing
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
