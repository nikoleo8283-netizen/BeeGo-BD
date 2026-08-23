import React from 'react';
import { StoreProvider } from './context/StoreContext';
import { ToastContainer } from './components/ToastContainer';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { FeaturedRange } from './components/FeaturedRange';
import { Model360Showcase } from './components/Model360Showcase';
import { BatteryEcosystem } from './components/BatteryEcosystem';
import { RangeCalculator } from './components/RangeCalculator';
import { AccessoriesShop } from './components/AccessoriesShop';
import { TrustValueSection } from './components/TrustValueSection';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';

// Drawers & Modals
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ConfiguratorModal } from './components/ConfiguratorModal';
import { TestRideModal } from './components/TestRideModal';
import { DealerLocatorModal } from './components/DealerLocatorModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { QuickSearchModal } from './components/QuickSearchModal';
import { ArticleModal } from './components/ArticleModal';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-black text-white selection:bg-[#FFD100] selection:text-black font-sans antialiased overflow-x-hidden">
        {/* Global Notifications */}
        <ToastContainer />

        {/* Navigation */}
        <Navbar />

        {/* Main Content Flow */}
        <main>
          {/* 1. Cinematic Hero Carousel */}
          <HeroSlider />

          {/* 2. Flagship Models & Superbike Lineup */}
          <FeaturedRange />

          {/* 3. Interactive 360 Studio & 0-100 Launch Simulator */}
          <Model360Showcase />

          {/* 4. PowerMesh Swappable Battery Ecosystem */}
          <BatteryEcosystem />

          {/* 5. EV Financial Savings & Range Calculator */}
          <RangeCalculator />

          {/* 6. Riding Gear, Carbon Helmets & Parts Shop */}
          <AccessoriesShop />

          {/* 7. Safety Pledge & Comprehensive Warranty Value */}
          <TrustValueSection />

          {/* 8. The Beego Journal / Editorial */}
          <BlogSection />
        </main>

        {/* Global Premium Footer */}
        <Footer />

        {/* Drawers and Overlays */}
        <CartDrawer />
        <CheckoutModal />
        <ProductDetailModal />
        <ConfiguratorModal />
        <TestRideModal />
        <DealerLocatorModal />
        <OrderTrackerModal />
        <QuickSearchModal />
        <ArticleModal />
        <AdminDashboard />
      </div>
    </StoreProvider>
  );
}
