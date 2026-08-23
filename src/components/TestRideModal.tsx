import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Zap,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  QrCode,
  ShieldCheck,
  User,
  Phone,
  Mail,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const TestRideModal: React.FC = () => {
  const {
    isTestRideOpen,
    setIsTestRideOpen,
    testRidePreselectedModelId,
    products,
    dealerships,
    addToast,
  } = useStore();

  const vehicleModels = products.filter((p) =>
    ['superbike', 'sport', 'commuter', 'scooter'].includes(p.category)
  );

  const [selectedModelId, setSelectedModelId] = useState<string>(
    testRidePreselectedModelId || vehicleModels[0]?.id || ''
  );
  const [selectedCity, setSelectedCity] = useState<string>('Dhaka');
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-25');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('11:00 AM - 12:00 PM');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [hasLicense, setHasLicense] = useState(true);

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [vipPassId, setVipPassId] = useState('');

  if (!isTestRideOpen) return null;

  const chosenProduct =
    products.find((p) => p.id === selectedModelId) || vehicleModels[0];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      alert('Please fill out your contact details.');
      return;
    }
    const randomPass = 'BEEGO-VIP-' + Math.floor(100000 + Math.random() * 900000);
    setVipPassId(randomPass);
    setBookingConfirmed(true);
    addToast('VIP Test Ride Booked!', `Confirmation pass #${randomPass} generated.`);
  };

  const timeSlots = [
    '10:00 AM - 11:00 AM',
    '11:30 AM - 12:30 PM',
    '02:00 PM - 03:00 PM',
    '04:00 PM - 05:00 PM',
    '05:30 PM - 06:30 PM (Golden Hour)',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div
        onClick={() => setIsTestRideOpen(false)}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
      />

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
              <span className="text-[10px] font-black uppercase text-[#FFD100] tracking-widest block">
                Complimentary Track & Street Access
              </span>
              <h3 className="text-lg font-black font-display text-white uppercase">
                Book VIP Test Ride Experience
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsTestRideOpen(false)}
            className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {!bookingConfirmed ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleBook}
                className="space-y-4"
              >
                {/* 1. Model Selector */}
                <div>
                  <label className="text-xs font-bold uppercase text-zinc-400 block mb-1.5">
                    1. Select Vehicle to Experience
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {vehicleModels.map((m) => (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => setSelectedModelId(m.id)}
                        className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                          selectedModelId === m.id
                            ? 'bg-zinc-800 border-[#FFD100] text-white ring-1 ring-[#FFD100]'
                            : 'bg-zinc-900 border-white/10 text-zinc-400 hover:text-white'
                        }`}
                      >
                        <span className="font-bold block truncate text-white">{m.name}</span>
                        <span className="text-[10px] text-[#FFD100] font-semibold">
                          {m.specs?.acceleration0To60} • {m.specs?.rangeKm} km
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. City & Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-400 block mb-1.5">
                      2. Experience Center Hub
                    </label>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/10 px-4 py-2.5 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFD100]"
                    >
                      <option value="Dhaka">Beego Flagship Hub, Gulshan 2 (Dhaka)</option>
                      <option value="Chittagong">Beego Experience Center, GEC Circle (Chittagong)</option>
                      <option value="Sylhet">Beego Hub, Zindabazar (Sylhet)</option>
                      <option value="California">Beego US Studio, Irvine (California)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase text-zinc-400 block mb-1.5">
                      3. Preferred Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/10 px-4 py-2.5 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFD100]"
                    />
                  </div>
                </div>

                {/* 3. Time Slot */}
                <div>
                  <label className="text-xs font-bold uppercase text-zinc-400 block mb-1.5">
                    4. Select Dedicated Time Slot
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                          selectedTimeSlot === slot
                            ? 'bg-[#FFD100] text-black border-[#FFD100]'
                            : 'bg-zinc-900 border-white/10 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Rider Information */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div>
                    <label className="text-[11px] font-bold uppercase text-zinc-400 block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Asif Rahman"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFD100]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase text-zinc-400 block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. asif@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFD100]"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase text-zinc-400 block mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+880 1711-000000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/10 px-3 py-2 rounded-xl text-xs text-white focus:outline-none focus:border-[#FFD100]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="licenseCheck"
                    checked={hasLicense}
                    onChange={(e) => setHasLicense(e.target.checked)}
                    className="accent-[#FFD100]"
                  />
                  <label htmlFor="licenseCheck" className="text-xs text-zinc-400">
                    I hold a valid motorcycle driving license and agree to wear full helmet safety gear.
                  </label>
                </div>

                <div className="pt-3 flex justify-end">
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Zap className="w-4 h-4 fill-black" />
                    <span>Confirm VIP Reservation</span>
                  </button>
                </div>
              </motion.form>
            ) : (
              /* VIP PASS TICKET VIEW */
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#FFD100] text-black flex items-center justify-center mx-auto shadow-xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-[11px] font-black uppercase text-[#FFD100] tracking-widest block">
                    VIP Test Ride Pass Issued
                  </span>
                  <h3 className="text-2xl font-black font-display text-white mt-1">
                    You're Ready to Ride {chosenProduct?.name}!
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Please arrive 10 minutes prior to your slot at the designated Experience Hub.
                  </p>
                </div>

                {/* Digital VIP Pass Card */}
                <div className="p-6 rounded-2xl bg-zinc-900 border-2 border-[#FFD100] max-w-md mx-auto text-left relative overflow-hidden shadow-2xl">
                  <div className="flex items-start justify-between border-b border-white/10 pb-4 mb-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-zinc-400 block">
                        VIP Pass ID
                      </span>
                      <span className="text-lg font-black text-[#FFD100] font-display">
                        {vipPassId}
                      </span>
                    </div>
                    <div className="w-12 h-12 bg-white text-black p-1 rounded-lg flex items-center justify-center">
                      <QrCode className="w-10 h-10" />
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-zinc-300">
                    <div>
                      <span className="text-zinc-500 block text-[10px] uppercase">Rider:</span>
                      <strong className="text-white">{fullName}</strong> ({phone})
                    </div>
                    <div>
                      <span className="text-zinc-500 block text-[10px] uppercase">Vehicle:</span>
                      <strong className="text-white">{chosenProduct?.name}</strong>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/5">
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase">Date:</span>
                        <strong className="text-white">{selectedDate}</strong>
                      </div>
                      <div>
                        <span className="text-zinc-500 block text-[10px] uppercase">Time:</span>
                        <strong className="text-white">{selectedTimeSlot}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setIsTestRideOpen(false)}
                    className="bg-[#FFD100] text-black font-extrabold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
                  >
                    Done & Return to Site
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
