export type ProductCategory =
  | 'all'
  | 'superbike'
  | 'commuter'
  | 'sport'
  | 'scooter'
  | 'battery'
  | 'gear'
  | 'parts';

export interface ProductColorVariant {
  name: string;
  hex: string;
  image: string;
}

export interface BikeSpecs {
  rangeKm: number;
  topSpeedKmh: number;
  acceleration0To60: string; // e.g. "2.8s"
  peakPowerKw: number; // e.g. 15 kW
  batteryCapacityKwh: number; // e.g. 4.8 kWh
  chargingTimeHours: string; // e.g. "1.5h (Fast DC) / 4h (Home AC)"
  weightKg: number;
  motorType: string;
  regenBraking: string;
  smartDisplay: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  tagline: string;
  price: number; // In USD default, converts automatically
  salePrice?: number;
  stock: number;
  sku: string;
  images: string[];
  specs?: BikeSpecs;
  colors?: ProductColorVariant[];
  badge?: string; // e.g. "Best Seller", "New Launch", "Flagship", "Limited Edition"
  isFeatured?: boolean;
  rating: number;
  reviewsCount: number;
  description: string;
  features: string[];
  warrantyYears: number;
  emiStartingPerMonth?: number;
  includedItems?: string[];
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  promoNote: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  accentHighlight: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  category: string;
  coverImage: string;
  tags: string[];
}

export interface Dealership {
  id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  hasFastCharger: boolean;
  hasTestRideBay: boolean;
  availableModels: string[];
  image?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface TestRideBooking {
  id: string;
  bookingCode: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  dealerId: string;
  dealerName: string;
  modelId: string;
  modelName: string;
  preferredDate: string;
  preferredTimeSlot: string;
  hasMotorcycleLicense: boolean;
  status: 'Confirmed' | 'Completed' | 'Cancelled' | 'Rescheduled';
  createdAt: string;
}

export interface CartItem {
  product: Product;
  selectedColor?: string;
  quantity: number;
  selectedVariant?: string;
  batterySwapPlan?: boolean;
  performanceTuningPack?: boolean;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: CustomerDetails;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: 'USD' | 'BDT' | 'EUR';
  paymentMethod: 'credit_card' | 'bkash' | 'apple_pay' | 'emi_installments' | 'cash_on_delivery';
  paymentStatus: 'Paid' | 'Pending' | 'Financed';
  orderStatus: 'Pending' | 'Confirmed' | 'In Assembly' | 'Quality Check' | 'Out for Delivery' | 'Delivered';
  createdAt: string;
  estimatedDelivery: string;
  trackingTimeline: {
    step: string;
    description: string;
    date: string;
    completed: boolean;
  }[];
}

export interface StoreSettings {
  brandName: string;
  motto: string;
  announcementBarText: string;
  announcementActive: boolean;
  freeShippingThreshold: number;
  promoDiscountCode: string;
  promoDiscountPercentage: number;
  currency: 'USD' | 'BDT' | 'EUR';
  bdtRate: number; // 1 USD = 120 BDT
  eurRate: number; // 1 USD = 0.92 EUR
  supportPhone: string;
  supportEmail: string;
  headquarters: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
    tiktok: string;
    twitter: string;
  };
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
