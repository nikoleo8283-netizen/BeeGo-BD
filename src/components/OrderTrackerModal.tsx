import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';
import {
  X,
  Search,
  CheckCircle2,
  Clock,
  Truck,
  Package,
  Wrench,
  Gauge,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';

export const OrderTrackerModal: React.FC = () => {
  const {
    isOrderTrackerOpen,
    setIsOrderTrackerOpen,
    orders,
    trackedOrderNumber,
    setTrackedOrderNumber,
    formatPrice,
  } = useStore();

  const [inputOrderNumber, setInputOrderNumber] = useState(trackedOrderNumber || '');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(
    orders.find((o) => o.orderNumber === trackedOrderNumber) || orders[0] || null
  );

  if (!isOrderTrackerOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find(
      (o) =>
        o.orderNumber.toLowerCase() === inputOrderNumber.trim().toLowerCase() ||
        o.id === inputOrderNumber.trim()
    );
    if (found) {
      setSearchedOrder(found);
      setTrackedOrderNumber(found.orderNumber);
    } else {
      alert(`No order found matching "${inputOrderNumber}". Try demo order "BEEGO-94821".`);
    }
  };

  const steps = [
    {
      status: 'confirmed',
      title: 'Order Confirmed & Allocation',
      desc: 'Chassis VIN assigned and solid-state cells reserved.',
      icon: CheckCircle2,
    },
    {
      status: 'assembling',
      title: 'Powertrain & Battery Assembly',
      desc: 'Axial-flux stator installation & laser cell welding.',
      icon: Wrench,
    },
    {
      status: 'testing',
      title: 'Dyno & Brembo ABS Calibration',
      desc: 'Electronic telemetry calibration & full-throttle dyno test.',
      icon: Gauge,
    },
    {
      status: 'shipped',
      title: 'Enclosed VIP Logistics',
      desc: 'Enclosed carrier transit with real-time GPS tracking.',
      icon: Truck,
    },
    {
      status: 'delivered',
      title: 'White-Glove Handover',
      desc: 'Key handover, BeegoOS pairing, and ownership certificate.',
      icon: Sparkles,
    },
  ];

  const getStepStatus = (stepIndex: number, currentStatus: Order['orderStatus']) => {
    const orderMap: Record<Order['orderStatus'], number> = {
      Pending: 0,
      Confirmed: 0,
      'In Assembly': 1,
      'Quality Check': 2,
      'Out for Delivery': 3,
      Delivered: 4,
    };
    const currentIdx = orderMap[currentStatus] ?? 1;
    if (stepIndex < currentIdx) return 'completed';
    if (stepIndex === currentIdx) return 'active';
    return 'upcoming';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={() => setIsOrderTrackerOpen(false)}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-3xl bg-zinc-950 border border-white/15 rounded-3xl text-white shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-zinc-900/60 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#FFD100] text-black flex items-center justify-center font-black">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase text-[#FFD100] tracking-widest block">
                Live Factory Telemetry & Logistics
              </span>
              <h3 className="text-lg font-black font-display text-white uppercase">
                Vehicle Production & Delivery Tracker
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsOrderTrackerOpen(false)}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-6 bg-zinc-900/40 border-b border-white/5 flex-shrink-0">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Enter Order Code (e.g. BEEGO-94821)"
                value={inputOrderNumber}
                onChange={(e) => setInputOrderNumber(e.target.value)}
                className="w-full bg-black border border-white/15 pl-10 pr-4 py-2.5 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFD100] uppercase"
              />
            </div>
            <button
              type="submit"
              className="bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Track Order
            </button>
          </form>
        </div>

        {/* Tracker Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {searchedOrder ? (
            <div>
              {/* Order Overview Card */}
              <div className="p-5 rounded-2xl bg-zinc-900/80 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase text-zinc-400 block">
                    Tracking Order
                  </span>
                  <h4 className="text-xl font-black font-display text-[#FFD100]">
                    {searchedOrder.orderNumber}
                  </h4>
                  <span className="text-xs text-zinc-400">
                    Recipient: <strong className="text-white">{searchedOrder.customer.fullName}</strong> ({searchedOrder.customer.city})
                  </span>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] font-bold uppercase text-zinc-400 block">
                    Estimated Delivery
                  </span>
                  <span className="text-sm font-extrabold text-emerald-400 block">
                    {searchedOrder.estimatedDelivery}
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    Total: {formatPrice(searchedOrder.total)} • Paid via {searchedOrder.paymentMethod.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>

              {/* 5-Step Timeline */}
              <div className="my-8 space-y-6 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-white/10">
                {steps.map((st, idx) => {
                  const state = getStepStatus(idx, searchedOrder.orderStatus);
                  const IconComp = st.icon;

                  return (
                    <div key={st.status} className="relative flex items-start gap-4 pl-2">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                          state === 'completed'
                            ? 'bg-[#FFD100] text-black ring-4 ring-[#FFD100]/20'
                            : state === 'active'
                            ? 'bg-[#FFD100] text-black animate-pulse ring-4 ring-[#FFD100]/40'
                            : 'bg-zinc-800 text-zinc-500 border border-white/10'
                        }`}
                      >
                        <IconComp className="w-3.5 h-3.5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h5
                            className={`text-sm font-bold ${
                              state !== 'upcoming' ? 'text-white' : 'text-zinc-500'
                            }`}
                          >
                            {st.title}
                          </h5>
                          {state === 'active' && (
                            <span className="bg-[#FFD100]/20 text-[#FFD100] text-[10px] font-black uppercase px-2 py-0.5 rounded border border-[#FFD100]/30">
                              Current Phase
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-400 mt-0.5">{st.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Ordered Items Breakdown */}
              <div className="p-4 rounded-2xl bg-zinc-900/50 border border-white/5">
                <span className="text-xs font-bold uppercase text-zinc-400 block mb-3">
                  Vehicle & Accessories Manifest
                </span>
                <div className="space-y-2 text-xs">
                  {searchedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1 border-b border-white/5 last:border-none">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-10 h-10 object-cover rounded-lg bg-zinc-950"
                        />
                        <div>
                          <span className="font-bold text-white block">{item.product.name}</span>
                          <span className="text-[10px] text-zinc-400">Qty: {item.quantity} {item.selectedColor ? `• ${item.selectedColor}` : ''}</span>
                        </div>
                      </div>
                      <span className="font-bold text-zinc-300">
                        {formatPrice((item.product.salePrice || item.product.price) * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center text-zinc-500">
              <p>No order selected. Enter your order code above.</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
