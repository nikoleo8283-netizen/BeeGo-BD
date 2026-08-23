import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Zap,
  TrendingDown,
  DollarSign,
  Leaf,
  BatteryCharging,
  ArrowRight,
  ShieldCheck,
  Fuel,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

export const RangeCalculator: React.FC = () => {
  const { formatPrice, currency, setIsTestRideOpen, products, setSelectedProductForModal } = useStore();

  const [dailyKm, setDailyKm] = useState(35);
  const [petrolMileageKmPerLiter, setPetrolMileageKmPerLiter] = useState(38);
  const [ridingDaysPerYear, setRidingDaysPerYear] = useState(300);

  // Calculations
  const annualKm = dailyKm * ridingDaysPerYear;

  // Petrol cost: Assuming $1.35 per Liter (or BDT 130)
  const petrolLitersPerYear = annualKm / petrolMileageKmPerLiter;
  const petrolCostPerLiterUSD = currency === 'BDT' ? 1.15 : 1.35;
  const annualPetrolCost = petrolLitersPerYear * petrolCostPerLiterUSD;
  const annualPetrolMaintenanceCost = 280; // Oil changes, spark plugs, chain servicing

  // Beego EV cost: 3.5 kWh per 100 km @ $0.12 per kWh
  const evKwhPer100Km = 3.8;
  const annualKwhUsed = (annualKm / 100) * evKwhPer100Km;
  const electricityRatePerKwhUSD = currency === 'BDT' ? 0.08 : 0.14;
  const annualElectricityCost = annualKwhUsed * electricityRatePerKwhUSD;
  const annualEvMaintenanceCost = 45; // Minimal brake pads & tire checks

  const totalPetrolAnnual = annualPetrolCost + annualPetrolMaintenanceCost;
  const totalEvAnnual = annualElectricityCost + annualEvMaintenanceCost;
  const netSavingsAnnual = Math.max(0, Math.round(totalPetrolAnnual - totalEvAnnual));
  const fiveYearSavings = netSavingsAnnual * 5;

  // CO2 offset: Approx 72g CO2 per km for petrol motorbike
  const co2SavedKg = Math.round((annualKm * 0.078));
  const treesEquivalent = Math.round(co2SavedKg / 22);

  // Suggested model
  const recommendedModel =
    dailyKm > 60
      ? products.find((p) => p.slug === 'beego-hyperion-r') || products[0]
      : dailyKm > 30
      ? products.find((p) => p.slug === 'beego-apex-gt') || products[1]
      : products.find((p) => p.slug === 'beego-urban-pulse-neo') || products[2];

  return (
    <section id="savings-calculator" className="py-24 bg-[#0B0B0C] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD100]/10 text-[#FFD100] border border-[#FFD100]/20 text-xs font-bold uppercase tracking-widest mb-3">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>Financial & Energy Impact</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white uppercase">
            EV Cost & Range <span className="text-[#FFD100]">Savings Calculator</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-2">
            Calculate your exact financial return, fuel reduction, and environmental offset by riding Beego.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Column (Left) */}
          <div className="lg:col-span-6 glass-dark p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-between space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Fuel className="w-5 h-5 text-[#FFD100]" />
                <span>Your Daily Riding Profile</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Adjust sliders to reflect your typical weekly commute and current motorcycle efficiency.
              </p>
            </div>

            {/* Slider 1: Daily Distance */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase text-zinc-300 tracking-wider">
                  Daily Commuting Distance
                </label>
                <span className="text-lg font-black font-display text-[#FFD100]">
                  {dailyKm} KM / day
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={120}
                step={5}
                value={dailyKm}
                onChange={(e) => setDailyKm(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#FFD100]"
              />
              <div className="flex justify-between text-[11px] text-zinc-500 font-semibold">
                <span>10 km (Quick city errands)</span>
                <span>60 km</span>
                <span>120 km (Intercity touring)</span>
              </div>
            </div>

            {/* Slider 2: Current Petrol Mileage */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase text-zinc-300 tracking-wider">
                  Current Petrol Bike Mileage
                </label>
                <span className="text-lg font-black font-display text-white">
                  {petrolMileageKmPerLiter} KM / Liter
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={60}
                step={2}
                value={petrolMileageKmPerLiter}
                onChange={(e) => setPetrolMileageKmPerLiter(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#FFD100]"
              />
              <div className="flex justify-between text-[11px] text-zinc-500 font-semibold">
                <span>20 km/L (Heavy sports bike)</span>
                <span>40 km/L (Standard 150cc)</span>
                <span>60 km/L (100cc commuter)</span>
              </div>
            </div>

            {/* Slider 3: Riding Days Per Year */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase text-zinc-300 tracking-wider">
                  Riding Days Per Year
                </label>
                <span className="text-lg font-black font-display text-white">
                  {ridingDaysPerYear} Days
                </span>
              </div>
              <input
                type="range"
                min={150}
                max={365}
                step={15}
                value={ridingDaysPerYear}
                onChange={(e) => setRidingDaysPerYear(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#FFD100]"
              />
            </div>

            <div className="p-4 rounded-2xl bg-zinc-950/80 border border-white/5 flex items-center justify-between text-xs text-zinc-400">
              <span>Total Annual Commute:</span>
              <span className="text-white font-extrabold text-sm">{annualKm.toLocaleString()} KM / Year</span>
            </div>
          </div>

          {/* Savings Results Card (Right) */}
          <div className="lg:col-span-6 rounded-3xl bg-gradient-to-b from-[#FFD100] via-[#FFC700] to-[#E6AC00] text-black p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-black/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-widest bg-black text-[#FFD100] px-3 py-1 rounded-full">
                  Net Fuel & Service Savings
                </span>
                <span className="text-xs font-black uppercase tracking-wider text-black/70">
                  Annualized ROI
                </span>
              </div>

              {/* Big Number */}
              <div className="my-6">
                <span className="text-xs uppercase font-extrabold text-black/70 block">
                  You Will Save Approximately
                </span>
                <div className="text-4xl sm:text-6xl font-black font-display tracking-tight text-black mt-1">
                  {formatPrice(netSavingsAnnual)}
                  <span className="text-xl font-bold text-black/60"> / Year</span>
                </div>
                <span className="text-sm font-black text-black/80 mt-1 block">
                  ≈ {formatPrice(fiveYearSavings)} saved across a 5-year ownership cycle
                </span>
              </div>

              {/* Stat breakdown badges */}
              <div className="grid grid-cols-2 gap-3 my-6">
                <div className="bg-black/10 backdrop-blur-sm p-3.5 rounded-2xl border border-black/10">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-black/70">
                    <Leaf className="w-4 h-4 text-emerald-800" />
                    <span>CO2 Reduction</span>
                  </div>
                  <span className="text-xl font-black text-black block mt-1">
                    {co2SavedKg} kg / yr
                  </span>
                  <span className="text-[11px] font-semibold text-black/70">
                    Equivalent to planting {treesEquivalent} trees
                  </span>
                </div>

                <div className="bg-black/10 backdrop-blur-sm p-3.5 rounded-2xl border border-black/10">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-black/70">
                    <BatteryCharging className="w-4 h-4 text-black" />
                    <span>Weekly Charging</span>
                  </div>
                  <span className="text-xl font-black text-black block mt-1">
                    {Math.max(1, Math.round((dailyKm * 7) / (recommendedModel.specs?.rangeKm || 150)))} Swaps / wk
                  </span>
                  <span className="text-[11px] font-semibold text-black/70">
                    Only $0.35 per 100 KM
                  </span>
                </div>
              </div>
            </div>

            {/* Recommended Model Match Box */}
            <div className="bg-black text-white p-4 sm:p-5 rounded-2xl border border-black flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={recommendedModel.images[0]}
                  alt={recommendedModel.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-12 object-cover rounded-lg bg-zinc-900"
                />
                <div>
                  <span className="text-[10px] font-bold text-[#FFD100] uppercase tracking-wider block">
                    Ideal Vehicle Match For You
                  </span>
                  <h4 className="text-base font-extrabold text-white">
                    {recommendedModel.name}
                  </h4>
                  <span className="text-xs text-zinc-400">
                    {recommendedModel.specs?.rangeKm} km Range • {formatPrice(recommendedModel.salePrice || recommendedModel.price)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setSelectedProductForModal(recommendedModel)}
                  className="w-full sm:w-auto bg-[#FFD100] text-black font-extrabold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-white transition-all shadow"
                >
                  View Model
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
