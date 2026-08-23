import React, { useState, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { BeegoLogo } from './BeegoLogo';
import { AdminAuthModal } from './AdminAuthModal';
import {
  Zap,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Sparkles,
  Check,
  Lock,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const {
    settings,
    setIsTestRideOpen,
    setIsDealerLocatorOpen,
    setIsOrderTrackerOpen,
    addToast,
  } = useStore();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // 5-clicks easter egg state
  const [clickCount, setClickCount] = useState(0);
  const lastClickTimeRef = useRef<number>(0);

  const handleMottoClick = () => {
    const now = Date.now();
    // If more than 3 seconds since last click, reset count to 1
    if (now - lastClickTimeRef.current > 3000) {
      setClickCount(1);
    } else {
      const nextCount = clickCount + 1;
      setClickCount(nextCount);

      if (nextCount >= 5) {
        setClickCount(0);
        setIsAuthModalOpen(true);
        return;
      }
    }
    lastClickTimeRef.current = now;
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      addToast('Invalid Email', 'Please enter a valid email address.', 'error');
      return;
    }
    setIsSubscribed(true);
    addToast('Welcome to Beego VIP!', 'You are now subscribed to exclusive EV launch invites and OTA previews.');
    setNewsletterEmail('');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 text-white border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      {/* Background Accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 bg-[#FFD100]/40 blur-xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Callout Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-black border border-white/10 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="max-w-xl">
            <span className="text-[11px] font-black uppercase text-[#FFD100] tracking-widest block">
              VIP Insiders Circle
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-display text-white mt-1">
              Join the Electric Revolution.
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1.5">
              Receive private invitations to preview test-rides, track days, firmware updates, and limited colorway releases.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex-1 max-w-md flex gap-2">
            <input
              type="email"
              placeholder="Enter your email address..."
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 bg-black/70 border border-white/15 px-4 py-3 rounded-full text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#FFD100]"
            />
            <button
              type="submit"
              className="bg-[#FFD100] hover:bg-[#ffe043] text-black font-extrabold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg hover:scale-105 flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>{isSubscribed ? 'Subscribed' : 'Join VIP'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* 5-Column Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10 text-sm">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-left focus:outline-none"
            >
              <BeegoLogo size="lg" />
            </button>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Beego designs, manufactures, and deploys next-generation electric motorcycles, modular swappable battery networks, and high-performance carbon riding gear. Built for pure velocity and zero carbon emissions.
            </p>

            <div className="pt-2 text-xs space-y-2 text-zinc-300">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FFD100]" />
                <span>Concierge: {settings.supportPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FFD100]" />
                <span>{settings.supportEmail}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FFD100] flex-shrink-0 mt-0.5" />
                <span className="text-zinc-400">{settings.headquarters}</span>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={settings.socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-[#FFD100] hover:text-black text-zinc-400 flex items-center justify-center transition-colors"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={settings.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-[#FFD100] hover:text-black text-zinc-400 flex items-center justify-center transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={settings.socialLinks.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-[#FFD100] hover:text-black text-zinc-400 flex items-center justify-center transition-colors"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={settings.socialLinks.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-[#FFD100] hover:text-black text-zinc-400 flex items-center justify-center transition-colors"
                title="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Fleet Range */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#FFD100]">
              EV Fleet Models
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>
                <button onClick={() => scrollToSection('models-range')} className="hover:text-white transition-colors">
                  Beego Hyperion R (Superbike)
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('models-range')} className="hover:text-white transition-colors">
                  Beego Apex GT (Streetfighter)
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('models-range')} className="hover:text-white transition-colors">
                  Beego Urban Pulse Neo (Smart Scooter)
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('models-range')} className="hover:text-white transition-colors">
                  Beego CyberStrider Pro (Commuter)
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('models-range')} className="hover:text-white transition-colors">
                  Beego Nomad Explorer (Adventure)
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('models-range')} className="hover:text-white transition-colors">
                  Beego Phantom Stealth (Carbon)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Technology & Shop */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#FFD100]">
              Technology & Gear
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>
                <button onClick={() => scrollToSection('powermesh-tech')} className="hover:text-white transition-colors">
                  PowerMesh™ Swappable Battery
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('accessories-shop')} className="hover:text-white transition-colors">
                  Carbon Smart Helmets with HUD
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('accessories-shop')} className="hover:text-white transition-colors">
                  CE Level 2 Armored Jackets
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('accessories-shop')} className="hover:text-white transition-colors">
                  GaN 3.3kW Fast Chargers
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('savings-calculator')} className="hover:text-white transition-colors">
                  Fuel Savings & Range Simulator
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('beego-journal')} className="hover:text-white transition-colors">
                  Beego Engineering Journal
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Ownership & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-[#FFD100]">
              Ownership & Services
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>
                <button onClick={() => setIsTestRideOpen(true)} className="hover:text-white transition-colors text-[#FFD100] font-semibold">
                  Book Free VIP Test Ride
                </button>
              </li>
              <li>
                <button onClick={() => setIsDealerLocatorOpen(true)} className="hover:text-white transition-colors">
                  Find Experience Hubs & Swap Pods
                </button>
              </li>
              <li>
                <button onClick={() => setIsOrderTrackerOpen(true)} className="hover:text-white transition-colors">
                  Track Delivery & Assembly Status
                </button>
              </li>
              <li>
                <span className="text-zinc-500">24/7 VIP Concierge & Roadside</span>
              </li>
              <li>
                <span className="text-zinc-500">5-Year Warranty Policy</span>
              </li>
              <li>
                <span className="text-zinc-500">0% Interest Financing (EMI)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment badges & certifications */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/5 text-xs text-zinc-400">
          <div className="flex items-center gap-4">
            <span className="text-zinc-500 text-[11px] uppercase font-bold">Accepted Payments:</span>
            <span className="font-semibold text-zinc-300">Visa</span>
            <span>•</span>
            <span className="font-semibold text-zinc-300">MasterCard</span>
            <span>•</span>
            <span className="font-semibold text-zinc-300">Apple Pay</span>
            <span>•</span>
            <span className="font-semibold text-zinc-300">bKash / Nagad</span>
            <span>•</span>
            <span className="font-semibold text-zinc-300">0% EMI Available</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-zinc-400">
            <ShieldCheck className="w-4 h-4 text-[#FFD100]" />
            <span>256-Bit SSL Encrypted Automotive Checkout</span>
          </div>
        </div>

        {/* Bottom Copyright & Motto */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p className="tracking-wide">
            © 2026 <span className="text-white font-bold">Beego Electric</span> | Designed for the Future of Riding. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleMottoClick}
            className="text-[11px] text-zinc-400 hover:text-zinc-200 transition-colors font-medium italic select-none focus:outline-none cursor-default"
            title="Beego Electric"
          >
            "{settings.motto}"
          </button>
        </div>
      </div>

      {/* Admin Authentication Passcode Modal */}
      <AdminAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </footer>
  );
};
