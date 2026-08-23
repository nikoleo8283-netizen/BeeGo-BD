import { Article, Dealership, HeroSlide, Order, Product, StoreSettings, TestRideBooking } from '../types';

export const INITIAL_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-1',
    title: 'THE HYPERION R',
    subtitle: 'Pure Electric Superbike. 210 KM/H. Zero Compromise.',
    badge: 'Limited Launch Edition',
    promoNote: '⚡ Up to 15% off on first 100 pre-orders + Free Carbon Helmet',
    image: '/src/assets/images/beego_hero_bike_1787448167882.jpg',
    ctaText: 'Explore Hyperion R',
    ctaLink: 'superbike',
    secondaryCtaText: 'Book VIP Test Ride',
    secondaryCtaLink: 'test-ride',
    accentHighlight: '#FFD100',
  },
  {
    id: 'hero-2',
    title: 'BEEGO APEX GT',
    subtitle: 'Street Precision Meets Instant Electric Torque. 180 KM Range.',
    badge: 'Flagship Performance',
    promoNote: '🔋 Complimentary 5-Year Solid-State Battery Warranty & 0% EMI',
    image: '/src/assets/images/beego_apex_gt_1787448181694.jpg',
    ctaText: 'Configure Yours',
    ctaLink: 'sport',
    secondaryCtaText: 'Compare Specs',
    secondaryCtaLink: 'specs',
    accentHighlight: '#FFD100',
  },
  {
    id: 'hero-3',
    title: 'URBAN PULSE NEO',
    subtitle: 'The Smart EV Scooter Engineered for Modern Metropolis Commutes.',
    badge: 'Best City Commuter',
    promoNote: '🏙️ 120 KM City Range • Dual Removable Swappable Packs • Smart GPS OS',
    image: '/src/assets/images/beego_urban_pulse_1787448194163.jpg',
    ctaText: 'Discover Urban Pulse',
    ctaLink: 'scooter',
    secondaryCtaText: 'Find Nearest Hub',
    secondaryCtaLink: 'dealers',
    accentHighlight: '#FFFFFF',
  },
  {
    id: 'hero-4',
    title: 'POWERMESH™ ECOSYSTEM',
    subtitle: '60-Second Battery Swapping & GaN UltraFast Charging Infrastructure.',
    badge: 'Next-Gen Energy Tech',
    promoNote: '🔄 Never Wait to Charge: Swap & Go across 150+ Beego Power Stations',
    image: '/src/assets/images/beego_battery_swap_1787448205748.jpg',
    ctaText: 'Explore Battery Tech',
    ctaLink: 'battery',
    secondaryCtaText: 'Calculate Savings',
    secondaryCtaLink: 'calculator',
    accentHighlight: '#FFD100',
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  // --- ELECTRIC MOTORCYCLES & SCOOTERS ---
  {
    id: 'prod-hyperion-r',
    name: 'Beego Hyperion R',
    slug: 'beego-hyperion-r',
    category: 'superbike',
    tagline: 'The Apex Electric Superbike: 210 km/h Top Speed with Instant 180 Nm Torque',
    price: 8499,
    salePrice: 7899,
    stock: 14,
    sku: 'BEEGO-HYP-R01',
    images: [
      '/src/assets/images/beego_hero_bike_1787448167882.jpg',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=2400&q=90',
    ],
    badge: 'Flagship Superbike',
    isFeatured: true,
    rating: 4.9,
    reviewsCount: 48,
    description: 'The Beego Hyperion R redefines performance motorcycling. Powered by our proprietary liquid-cooled axial flux motor producing 32 kW peak output and 180 Nm instantaneous torque. Equipped with Brembo Stylema regenerative ABS braking, carbon-monocoque subframe, and our advanced BeegoOS with 7-inch anti-glare OLED display.',
    features: [
      '32 kW Liquid-Cooled Motor with HyperBoost Launch Control',
      'Solid-State High Energy Density Battery (8.2 kWh)',
      'UltraFast 800V DC Fast Charging: 0-80% in 28 minutes',
      'Carbon-Kevlar composite aero fairings with active downforce winglets',
      '6-Axis IMU with Lean-Angle Cornering Traction Control',
      'Over-The-Air (OTA) smart updates & smartphone telemetry logging'
    ],
    specs: {
      rangeKm: 240,
      topSpeedKmh: 210,
      acceleration0To60: '2.6s',
      peakPowerKw: 32,
      batteryCapacityKwh: 8.2,
      chargingTimeHours: '28 min (DC Fast) / 3.5h (AC)',
      weightKg: 178,
      motorType: 'Liquid-Cooled Permanent Magnet Axial Flux',
      regenBraking: 'Quad-Level Dynamic Brembo ABS',
      smartDisplay: '7.2" Full Color OLED with Turn-by-Turn GPS & 4G'
    },
    colors: [
      { name: 'Cyber Electric Gold', hex: '#FFD100', image: '/src/assets/images/beego_hero_bike_1787448167882.jpg' },
      { name: 'Obsidian Matte Stealth', hex: '#18181B', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=2400&q=90' },
      { name: 'Arctic Liquid Silver', hex: '#E4E4E7', image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=2400&q=90' }
    ],
    warrantyYears: 5,
    emiStartingPerMonth: 189,
    includedItems: ['GaN 3.3kW Rapid Wallbox', 'Carbon Rider Key Fob', '5-Year BeegoOS Connect Pro', 'Toolkit']
  },
  {
    id: 'prod-apex-gt',
    name: 'Beego Apex GT',
    slug: 'beego-apex-gt',
    category: 'sport',
    tagline: 'Aggressive Naked Streetfighter EV Engineered for Pure Riding Euphoria',
    price: 5999,
    salePrice: 5499,
    stock: 22,
    sku: 'BEEGO-APX-GT02',
    images: [
      '/src/assets/images/beego_apex_gt_1787448181694.jpg',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Best Seller',
    isFeatured: true,
    rating: 4.8,
    reviewsCount: 92,
    description: 'Stripped down to bare muscular geometry, the Apex GT offers phenomenal power-to-weight balance. Lightweight trellis frame with integrated high-density cell pack delivers 180 km real-world spirited riding range and explosive 0-60 km/h in 3.1 seconds.',
    features: [
      '18 kW Mid-Drive Motor with carbon belt final drive (silent & maintenance-free)',
      'Dual Riding Profiles: Eco Cruise, Urban Dynamic, and Track Pro',
      'Smart Battery Warm-up and Cooling System for all-weather stamina',
      'Dual Full-LED Projector Headlights with adaptive high beams',
      'Keyless NFC Card & Biometric Mobile App Unlock'
    ],
    specs: {
      rangeKm: 195,
      topSpeedKmh: 155,
      acceleration0To60: '3.1s',
      peakPowerKw: 18,
      batteryCapacityKwh: 6.4,
      chargingTimeHours: '45 min (DC Fast) / 4h (Home AC)',
      weightKg: 152,
      motorType: 'High-Torque Mid-Mounted Brushless Synchronous',
      regenBraking: 'Dual Regenerative Disc System with Bosch ABS',
      smartDisplay: '5.8" High-Nit TFT Display with Bluetooth Audio'
    },
    colors: [
      { name: 'Vibrant Solar Yellow', hex: '#FFD100', image: '/src/assets/images/beego_apex_gt_1787448181694.jpg' },
      { name: 'Graphite Carbon', hex: '#27272A', image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=2400&q=90' },
      { name: 'Glacier Pure White', hex: '#F4F4F5', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=2400&q=90' }
    ],
    warrantyYears: 4,
    emiStartingPerMonth: 135,
    includedItems: ['Portable GaN Charger', 'Smart NFC Card', '2-Year Roadside VIP Assistance']
  },
  {
    id: 'prod-urban-pulse',
    name: 'Beego Urban Pulse Neo',
    slug: 'beego-urban-pulse-neo',
    category: 'scooter',
    tagline: 'Ultra-Sleek Luxury Smart Scooter for Urban Commuters & City Explorers',
    price: 2899,
    salePrice: 2699,
    stock: 35,
    sku: 'BEEGO-URB-PLS03',
    images: [
      '/src/assets/images/beego_urban_pulse_1787448194163.jpg',
      'https://images.unsplash.com/photo-1597687210367-a4915552d890?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Popular Choice',
    isFeatured: true,
    rating: 4.9,
    reviewsCount: 134,
    description: 'Designed from the ground up for modern city dwellers. Features dual swappable PowerMesh battery modules that can be carried upstairs like a laptop bag and plugged into any standard wall socket. Spacious 34L under-seat storage holds two full helmets.',
    features: [
      'Dual Swappable 1.8 kWh PowerMesh Batteries (3.6 kWh total capacity)',
      'Generous 34L illuminated under-seat trunk storage',
      'Hill-Hold Control and Reverse Mode for effortless parking',
      'Built-in Anti-Theft GPS Tracking & Geofencing sensor array',
      'Integrated USB-C 65W Fast Charging port for rider gadgets'
    ],
    specs: {
      rangeKm: 140,
      topSpeedKmh: 95,
      acceleration0To60: '4.2s',
      peakPowerKw: 8.5,
      batteryCapacityKwh: 3.6,
      chargingTimeHours: '2.5h (Home Wall Plug) / 60s (Station Swap)',
      weightKg: 108,
      motorType: 'High-Efficiency Direct-Drive Hub Motor',
      regenBraking: 'Electronic Combined Braking System (CBS)',
      smartDisplay: '5.0" Anti-Glare Beego TouchOS with Navigation'
    },
    colors: [
      { name: 'Pearl White & Solar Gold', hex: '#FFFFFF', image: '/src/assets/images/beego_urban_pulse_1787448194163.jpg' },
      { name: 'Cyber Electric Yellow', hex: '#FFD100', image: 'https://images.unsplash.com/photo-1597687210367-a4915552d890?auto=format&fit=crop&w=2400&q=90' },
      { name: 'Midnight Charcoal', hex: '#1E293B', image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=2400&q=90' }
    ],
    warrantyYears: 3,
    emiStartingPerMonth: 69,
    includedItems: ['Dual Removable Battery Packs', 'Smart Home Dock', 'Beego Mobile App Pass']
  },
  {
    id: 'prod-cyberstrider',
    name: 'Beego CyberStrider Pro',
    slug: 'beego-cyberstrider-pro',
    category: 'commuter',
    tagline: 'Futuristic Neo-Retro Commuter with 160 KM Long-Range Endurance',
    price: 3799,
    salePrice: 3499,
    stock: 18,
    sku: 'BEEGO-CYB-STR04',
    images: [
      'https://images.unsplash.com/photo-1558981408-db0ecd8a1ee4?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'New Launch',
    isFeatured: true,
    rating: 4.7,
    reviewsCount: 38,
    description: 'A striking blend of café-racer minimalism and cybernetic electric powertrain. Lightweight aluminum alloy frame, custom stitched cafe saddle, circular LED halo headlight, and smooth thumb-throttle acceleration.',
    features: [
      '12 kW Peak Motor with silky smooth acceleration curve',
      'Dual hydraulic disc brakes with electronic brake force distribution',
      'Vintage round LED headlight with modern daytime signature',
      'Bluetooth ride recording & automated trip cost analyzer'
    ],
    specs: {
      rangeKm: 165,
      topSpeedKmh: 120,
      acceleration0To60: '3.6s',
      peakPowerKw: 12,
      batteryCapacityKwh: 5.2,
      chargingTimeHours: '1h (Fast Charger) / 4h (Standard)',
      weightKg: 134,
      motorType: 'Mid-Drive Belt Transmission',
      regenBraking: 'Dual E-Regen Disc ABS',
      smartDisplay: 'Circular Retro-Digital Color Matrix Gauge'
    },
    colors: [
      { name: 'Solar Yellow & Satin Black', hex: '#FFD100', image: 'https://images.unsplash.com/photo-1558981408-db0ecd8a1ee4?auto=format&fit=crop&w=2400&q=90' },
      { name: 'Brushed Aluminum Silver', hex: '#D1D5DB', image: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=2400&q=90' }
    ],
    warrantyYears: 4,
    emiStartingPerMonth: 89,
    includedItems: ['Rapid 2kW Charger', 'Vintage Leather Tool Roll', 'Smart Helmet Link Adapter']
  },
  {
    id: 'prod-voltcruiser-x',
    name: 'Beego VoltCruiser X',
    slug: 'beego-voltcruiser-x',
    category: 'commuter',
    tagline: 'High-Comfort Electric Cruiser Built for Highway Touring & Weekend Getaways',
    price: 6799,
    salePrice: 6299,
    stock: 9,
    sku: 'BEEGO-VLT-CRZ05',
    images: [
      'https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558980394-a3099ed53abb?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558981420-87aa9210d906?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Touring Edition',
    isFeatured: false,
    rating: 4.8,
    reviewsCount: 29,
    description: 'Designed for riders who crave the open road. Features low relaxed seating geometry, electronic cruise control, massive 7.5 kWh battery pack, and optional aerodynamic side panniers with 50L carrying capacity.',
    features: [
      'Electronic Adaptive Cruise Control with speed lock',
      'Dual pillion ergonomic heated seat with lumbar support',
      'Integrated surround sound Bluetooth highway speakers',
      'Dual front high-performance inverted telescopic forks'
    ],
    specs: {
      rangeKm: 210,
      topSpeedKmh: 140,
      acceleration0To60: '3.4s',
      peakPowerKw: 20,
      batteryCapacityKwh: 7.5,
      chargingTimeHours: '35 min (DC Fast) / 4.5h (AC)',
      weightKg: 190,
      motorType: 'Permanent Magnet Synchronous Dual-Mode',
      regenBraking: 'Dual Brembo Discs with Cornering ABS',
      smartDisplay: '7" Beego Touring Display with Apple CarPlay & Android Auto'
    },
    colors: [
      { name: 'Metallic Cyber Yellow', hex: '#FFD100', image: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=2400&q=90' },
      { name: 'Gloss Deep Onyx', hex: '#09090B', image: 'https://images.unsplash.com/photo-1558980394-a3099ed53abb?auto=format&fit=crop&w=2400&q=90' }
    ],
    warrantyYears: 5,
    emiStartingPerMonth: 155,
    includedItems: ['Touring Windscreen', 'Side Pannier Mounting Kit', 'Fast Home Charging Station']
  },
  {
    id: 'prod-aeroglide-s',
    name: 'Beego AeroGlide S',
    slug: 'beego-aeroglide-s',
    category: 'scooter',
    tagline: 'Maxi-Scooter Luxury with Instant Acceleration and Dual Swappable Modules',
    price: 3499,
    salePrice: 3199,
    stock: 26,
    sku: 'BEEGO-AER-GLD06',
    images: [
      'https://images.unsplash.com/photo-1621359721014-805d82648960?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Executive EV',
    isFeatured: false,
    rating: 4.9,
    reviewsCount: 64,
    description: 'Combining the ease of a step-through scooter with the highway velocity of a motorcycle. Aerodynamic wind deflectors, high-traction Pirelli Angel Scooter tires, and intelligent auto-balancing kickstand.',
    features: [
      'Dual 2.2 kWh Swappable Battery Cartridges',
      'Keyless Smart Tag with Walk-Away Auto-Lock',
      'Front and rear integrated HD Dashcam with crash sensor recording',
      'Full LED halo running lights with sequential indicators'
    ],
    specs: {
      rangeKm: 150,
      topSpeedKmh: 110,
      acceleration0To60: '3.8s',
      peakPowerKw: 10,
      batteryCapacityKwh: 4.4,
      chargingTimeHours: '2h (Fast Charger) / 60s (Swap Station)',
      weightKg: 122,
      motorType: 'High-Efficiency Center Hub Induction',
      regenBraking: 'Dual CBS with Electronic Braking Energy Recovery',
      smartDisplay: '6.0" Full Color Smart Dashboard with Weather Radar'
    },
    colors: [
      { name: 'Pure Alabaster White', hex: '#FFFFFF', image: 'https://images.unsplash.com/photo-1621359721014-805d82648960?auto=format&fit=crop&w=2400&q=90' },
      { name: 'Beego Electric Gold', hex: '#FFD100', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2400&q=90' }
    ],
    warrantyYears: 3,
    emiStartingPerMonth: 79,
    includedItems: ['Dual Fast Cartridges', 'Mobile Phone Qi Mount', 'Smart Alarm Tag']
  },
  {
    id: 'prod-phantom-stealth',
    name: 'Beego Phantom Stealth',
    slug: 'beego-phantom-stealth',
    category: 'superbike',
    tagline: 'Track-Focused Dark Matter Edition with Full Forged Carbon Construction',
    price: 9999,
    salePrice: 9499,
    stock: 5,
    sku: 'BEEGO-PHT-STL07',
    images: [
      'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558980664-2cd663cf8dde?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558981820-22c608770d10?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Limited to 50 Units',
    isFeatured: true,
    rating: 5.0,
    reviewsCount: 17,
    description: 'The pinnacle of bespoke electric hyperbikes. Handcrafted forged carbon chassis, titanium hardware, Öhlins electronic active suspension, and a mind-bending 0-100 km/h in 2.9 seconds with zero engine vibrations.',
    features: [
      '38 kW Peak Track Motor with Nitrogen-Cooled Stator',
      'Öhlins Semi-Active Smart EC 2.0 Electronic Suspension',
      'Full Forged Carbon Bodywork weighing only 162 kg total',
      'Track Telemetry with Corner Speed, G-Force & Lean Angle Analysis'
    ],
    specs: {
      rangeKm: 260,
      topSpeedKmh: 230,
      acceleration0To60: '2.4s',
      peakPowerKw: 38,
      batteryCapacityKwh: 9.6,
      chargingTimeHours: '22 min (DC 800V UltraFast)',
      weightKg: 162,
      motorType: 'Dual-Inverter Permanent Magnet Axial Flux Supercharged',
      regenBraking: 'Brembo Monobloc Track Brakes + Adjustable Regen Engine Braking',
      smartDisplay: '8.0" Anti-Glare Track Telemetry Console'
    },
    colors: [
      { name: 'Forged Carbon & Electric Yellow', hex: '#FFD100', image: 'https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&w=2400&q=90' },
      { name: 'Matte Stealth Shadow', hex: '#111827', image: 'https://images.unsplash.com/photo-1558980664-2cd663cf8dde?auto=format&fit=crop&w=2400&q=90' }
    ],
    warrantyYears: 5,
    emiStartingPerMonth: 239,
    includedItems: ['Forged Carbon Helmet', 'Track Lap-Timer Beacon', 'UltraFast DC Home Box', 'VIP Track Day Invitation']
  },
  {
    id: 'prod-nomad-explorer',
    name: 'Beego Nomad Explorer',
    slug: 'beego-nomad-explorer',
    category: 'sport',
    tagline: 'Dual-Sport Electric Adventure Bike Capable of Conquering Dirt, Mud & Highway',
    price: 4999,
    salePrice: 4699,
    stock: 16,
    sku: 'BEEGO-NMD-EXP08',
    images: [
      '/src/assets/images/beego_adventure_ev_1787452004733.jpg',
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558981420-bf9d82136e09?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'All-Terrain EV',
    isFeatured: false,
    rating: 4.8,
    reviewsCount: 41,
    description: 'Conquer both city pavement and backcountry fire roads. Features 220mm long-travel suspension, spoke wheels with rugged knobby tires, IP67 waterproof battery enclosure, and Enduro rock-crawl crawling torque mode.',
    features: [
      'IP67 Submersible Waterproof Powertrain (Water crossings up to 0.7m)',
      'Long-travel 220mm adjustable front forks and rear monoshock',
      'Reinforced aluminum skid plate and high-clearance frame',
      'Dual High-Beam LED Dakar rally headlight cluster'
    ],
    specs: {
      rangeKm: 175,
      topSpeedKmh: 135,
      acceleration0To60: '3.3s',
      peakPowerKw: 16,
      batteryCapacityKwh: 5.8,
      chargingTimeHours: '1h (Fast Charger) / 4h (Home AC)',
      weightKg: 138,
      motorType: 'Direct-Drive High Torque Mid-Motor with Waterproof Seals',
      regenBraking: 'Enduro-Grade Wave Discs with Switchable Rear ABS for Off-Road',
      smartDisplay: '5.5" High-Contrast Sunlight Readable Outdoor Display'
    },
    colors: [
      { name: 'Safari Yellow & Olive Black', hex: '#FFD100', image: '/src/assets/images/beego_adventure_ev_1787452004733.jpg' },
      { name: 'Desert Dune Silver', hex: '#E5E7EB', image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=2400&q=90' }
    ],
    warrantyYears: 4,
    emiStartingPerMonth: 119,
    includedItems: ['Heavy-Duty Skid Plate', 'Hand Guards', 'Off-Road Tire Repair Kit', 'Fast Home Charger']
  },

  // --- BATTERIES & SWAPPING ACCESSORIES ---
  {
    id: 'prod-powermesh-battery-pack',
    name: 'Beego PowerMesh™ Solid-State Battery Module (2.4 kWh)',
    slug: 'beego-powermesh-battery-pack',
    category: 'battery',
    tagline: 'Next-Gen High Energy Density Removable Battery for Beego Scooters & Bikes',
    price: 699,
    salePrice: 629,
    stock: 45,
    sku: 'BEEGO-BAT-PM24',
    images: [
      '/src/assets/images/beego_battery_swap_1787448205748.jpg',
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Best Seller',
    isFeatured: true,
    rating: 4.9,
    reviewsCount: 78,
    description: 'Engineered with solid-state cell architecture for 40% higher energy density and 3,000+ charge cycles. Features an integrated ergonomic aluminum carrying handle, magnetic quick-latch connection, and LED capacity bar graph.',
    features: [
      '2.4 kWh Solid-State cell configuration with smart thermal management',
      'Weighs only 11.2 kg with balanced ergonomic handle',
      '3,000+ Full Charge Cycles with 85% capacity retention',
      'Compatible with all Beego Urban Pulse, AeroGlide, and EcoGlide series'
    ],
    warrantyYears: 5,
    includedItems: ['Battery Module', 'Protective Rubber Base Boots', 'NFC Sync Key']
  },
  {
    id: 'prod-gan-ultra-fast-charger',
    name: 'Beego 3.3 kW GaN UltraFast Home Wallbox & Charger',
    slug: 'beego-gan-ultrafast-charger',
    category: 'battery',
    tagline: 'Gallium Nitride (GaN) Compact Supercharger for Lightning Fast Home Power',
    price: 299,
    salePrice: 249,
    stock: 60,
    sku: 'BEEGO-CHG-GAN33',
    images: [
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Essential Gear',
    isFeatured: false,
    rating: 4.9,
    reviewsCount: 110,
    description: 'Cuts home charging time by 60% using cutting-edge GaN semiconductors. Compact form factor plugs into standard domestic 220V/110V wall outlets or mounts as a stylish garage wallbox.',
    features: [
      'Charges a 4 kWh pack to 80% in under 55 minutes',
      'Smart Wi-Fi enabled scheduling for cheap off-peak electricity hours',
      'Surge protection, over-current, short-circuit, and ground fault safety'
    ],
    warrantyYears: 3,
    includedItems: ['GaN Charger Brick', 'Magnetic Wall Dock', 'Universal Outlet Adapters']
  },

  // --- RIDING GEAR & HELMETS ---
  {
    id: 'prod-carbon-smart-helmet',
    name: 'Beego Apex Carbon Smart Helmet with HUD & Bluetooth 5.3',
    slug: 'beego-carbon-smart-helmet',
    category: 'gear',
    tagline: 'Aerodynamic Full Carbon Fiber Helmet with Integrated HUD & Sound System',
    price: 389,
    salePrice: 349,
    stock: 28,
    sku: 'BEEGO-HLM-CRB01',
    images: [
      '/src/assets/images/beego_carbon_helmet_1787451973040.jpg',
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Top Rated',
    isFeatured: true,
    rating: 5.0,
    reviewsCount: 65,
    description: 'ECE 22.06 and DOT certified full carbon shell weighing only 1,280 grams. Features built-in Harman Kardon audio drivers, dual noise-cancelling mics, electrochromic auto-tinting visor, and heads-up speed telemetry.',
    features: [
      'Ultra-light 100% 3K Carbon Fiber aerospace weave construction',
      'Integrated Heads-Up Display showing speed, turn cues, and battery level',
      'Auto-tinting phototropic visor darkens in 0.5s under sunlight',
      'Crash SOS automatic emergency alerting to your contacts via Beego App'
    ],
    warrantyYears: 2,
    includedItems: ['Carbon Helmet', 'Visor Pinlock 120 Anti-Fog Lens', 'Velvet Carry Bag', 'USB-C Charging Cable']
  },
  {
    id: 'prod-kevlar-armored-jacket',
    name: 'Beego AeroShield Kevlar Rider Jacket (CE Level 2 Protected)',
    slug: 'beego-aeroshield-kevlar-jacket',
    category: 'gear',
    tagline: 'Breathable All-Weather Armored Jacket with D3O Impact Protection',
    price: 249,
    salePrice: 219,
    stock: 35,
    sku: 'BEEGO-JKT-AER02',
    images: [
      '/src/assets/images/beego_armored_jacket_1787451990242.jpg',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Rider Safety',
    isFeatured: false,
    rating: 4.8,
    reviewsCount: 52,
    description: 'Engineered with abrasion-resistant Cordura 600D and DuPont™ Kevlar® reinforced slide zones. Removable CE Level 2 D3O armor at back, shoulders, and elbows.',
    features: [
      'Full CE Level 2 D3O impact armor in shoulders, elbows, and spine',
      'Waterproof YKK zippers and breathable mesh ventilation channels',
      'Subtle 3M reflective Beego signature accents for night visibility'
    ],
    warrantyYears: 2,
    includedItems: ['Jacket', 'D3O Level 2 Armor Set', 'Removable Thermal Winter Liner']
  },
  {
    id: 'prod-graphene-pro-gloves',
    name: 'Beego Graphene Pro Touch Gloves',
    slug: 'beego-graphene-pro-gloves',
    category: 'gear',
    tagline: 'Goatskin Leather with Carbon Knuckle Guards & Smart Touchscreen Tips',
    price: 79,
    salePrice: 69,
    stock: 80,
    sku: 'BEEGO-GLV-GPH03',
    images: [
      'https://images.unsplash.com/photo-1584905066893-7d5c142ba4e1?auto=format&fit=crop&w=2400&q=90',
      'https://images.unsplash.com/photo-1608248597358-15492d5257dc?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Popular',
    isFeatured: false,
    rating: 4.9,
    reviewsCount: 140,
    description: 'Supple premium goatskin leather combined with graphene heat-dissipating palm inserts and carbon-fiber knuckle sliders for optimal throttle feel and safety.',
    features: [
      'Carbon-fiber composite knuckle armor & palm slider',
      'Conductive silver thread in thumb and index for phone screens',
      'Pre-curved ergonomic finger design prevents hand fatigue'
    ],
    warrantyYears: 1,
    includedItems: ['Pair of Gloves', 'Carabiner Clip']
  },

  // --- GENUINE PARTS & SMART ACCESSORIES ---
  {
    id: 'prod-magnetic-qi-mount',
    name: 'Beego MagLock™ 15W Wireless Qi Phone Mount with Vibration Damper',
    slug: 'beego-maglock-qi-phone-mount',
    category: 'parts',
    tagline: 'CNC Aluminum Bar Mount with Magnetic Auto-Lock & Fast Inductive Charge',
    price: 65,
    salePrice: 49,
    stock: 120,
    sku: 'BEEGO-MNT-MAG15',
    images: [
      'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Must Have',
    isFeatured: false,
    rating: 4.9,
    reviewsCount: 215,
    description: 'Precision CNC machined from 6061 aircraft-grade aluminum. Proprietary silicone dampeners protect fragile smartphone optical camera stabilizers from road vibration.',
    features: [
      'Built-in 15W Qi fast charging connects directly to Beego harness',
      'Quad-point high-grade neodymium magnets resist 150 km/h wind shear',
      'Universal handlebar clamp fits 22mm, 28mm, and 32mm handlebars'
    ],
    warrantyYears: 2,
    includedItems: ['Aluminum Phone Mount', 'Vibration Isolator', 'Wiring Harness']
  },
  {
    id: 'prod-smart-gps-disc-lock',
    name: 'Beego Sentinel GPS Anti-Theft Smart Disc Lock with 120dB Alarm',
    slug: 'beego-sentinel-gps-disc-lock',
    category: 'parts',
    tagline: 'Heavy-Duty Forged Steel Rotor Lock with Motion Sensor & Cellular GPS',
    price: 119,
    salePrice: 99,
    stock: 50,
    sku: 'BEEGO-LCK-SNT12',
    images: [
      'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=2400&q=90'
    ],
    badge: 'Security Pick',
    isFeatured: false,
    rating: 4.8,
    reviewsCount: 88,
    description: '14mm hardened carbide-reinforced steel pin resists angle grinders and bolt cutters. Triggers ear-piercing 120dB siren and sends instant smartphone push notification on unauthorized movement.',
    features: [
      '120dB motion & tilt sensing anti-tamper siren',
      'Built-in 4G LTE GPS tracking with 6-month rechargeable battery',
      'Bluetooth auto-disarm when rider approaches bike'
    ],
    warrantyYears: 2,
    includedItems: ['Carbide Disc Lock', '3 Laser-Cut Keys', 'High-Vis Reminder Cable']
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Solid-State Battery Revolution: How Beego Delivers 240 KM Range in Single Charge',
    slug: 'solid-state-battery-revolution',
    excerpt: 'Exploring the chemistry behind our silicon-anode solid electrolyte cells that provide double the energy density while maintaining absolute thermal safety.',
    content: 'Electric two-wheelers are experiencing their greatest leap forward in automotive history. For years, traditional lithium-ion packs were constrained by weight and thermal bottlenecks. In this deep dive, our Chief Powertrain Architect explains how Beego partnered with tier-1 battery laboratories to develop the PowerMesh™ Solid-State architecture. With 40% less bulk, instant cold-weather start capability, and full compatibility with our 60-second city swap pods, electric mobility is now faster and more convenient than petrol refuelling.',
    readTime: '4 min read',
    author: {
      name: 'Dr. Evelyn Vance',
      role: 'Chief of Powertrain Engineering',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop'
    },
    date: 'August 18, 2026',
    category: 'Innovation & Tech',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2400&q=90',
    tags: ['Batteries', 'Engineering', 'Range', 'Innovation']
  },
  {
    id: 'art-2',
    title: 'Electric Torque vs Petrol Horsepower: Why Instant 180 Nm Changes Everything',
    slug: 'electric-torque-vs-petrol-horsepower',
    excerpt: 'Understanding the instant power delivery of axial flux electric motors and why you never need to downshift again to overtake with surgical confidence.',
    content: 'When you twist the throttle of the Beego Hyperion R, 180 Nm of peak torque is delivered to the rear tire in less than 12 milliseconds. Unlike internal combustion engines that must climb a rev band through multiple mechanical gear ratios, electric flux motors produce 100% torque from zero RPM. This translates into unparalleled real-world acceleration, instantaneous corner exits, and zero drivetrain backlash.',
    readTime: '3 min read',
    author: {
      name: 'Marcus Sterling',
      role: 'Lead Test Rider & Ex-MotoGP Tech',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop'
    },
    date: 'August 10, 2026',
    category: 'Riding Dynamics',
    coverImage: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=2400&q=90',
    tags: ['Performance', 'Torque', 'Superbike', 'Track']
  },
  {
    id: 'art-3',
    title: 'The Real Financial Math: Saving $1,400+ Every Year Switching to an Electric Commuter',
    slug: 'real-financial-math-saving-money-ev',
    excerpt: 'Detailed cost breakdown comparing petrol fuel prices, oil changes, valve adjustments, and chain maintenance against clean electric charging.',
    content: 'Riding electric is not just about zero emissions and thrilling throttle response—it is also the smartest financial decision a daily commuter can make. With average petrol costs hovering at historic highs and regular combustion motorcycles requiring oil, filter, spark plug, and valve servicing every 4,000 kilometers, a typical urban rider spends over $1,600 annually on upkeep. A Beego commuter costs less than $0.01 per kilometer in electric juice, saving you thousands of dollars.',
    readTime: '5 min read',
    author: {
      name: 'Sarah Chen',
      role: 'Urban Mobility Analyst',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop'
    },
    date: 'July 29, 2026',
    category: 'Economics & Savings',
    coverImage: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=2400&q=90',
    tags: ['Economy', 'Commuting', 'Urban Mobility', 'Cost Savings']
  },
  {
    id: 'art-4',
    title: 'Essential Safety Checklist for High-Torque Electric Motorcycle Riding',
    slug: 'essential-safety-checklist-electric-riding',
    excerpt: 'Expert tips on regenerative braking modulation, tire pressure optimization, and smart helmet connectivity to stay protected on every journey.',
    content: 'Electric motorcycles require a subtle recalibration of rider reflexes. With silent motors and massive instantaneous torque, situational awareness and proper protective gear are paramount. In this safety guide, we outline the golden rules: always wear an ECE/DOT certified helmet, utilize regenerative engine braking to settle the chassis before turn-in, and keep your BeegoOS firmware updated for optimal traction control sensitivity.',
    readTime: '4 min read',
    author: {
      name: 'David Thorne',
      role: 'Safety & Training Director',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop'
    },
    date: 'July 14, 2026',
    category: 'Safety & Training',
    coverImage: '/src/assets/images/beego_carbon_helmet_1787451973040.jpg',
    tags: ['Safety', 'Riding Tips', 'Helmets', 'Gear']
  }
];

export const INITIAL_DEALERSHIPS: Dealership[] = [
  {
    id: 'dlr-dhaka-gulshan',
    name: 'Beego Flagship Experience Center — Gulshan',
    city: 'Dhaka',
    state: 'Dhaka Division',
    country: 'Bangladesh',
    address: 'Avenue 54, Plot 12, Gulshan-2, Dhaka 1212',
    phone: '+880 1800-BEEGO-1',
    email: 'gulshan.hub@beego-ev.com',
    hours: 'Mon - Sat: 10:00 AM - 08:30 PM (Sun: 11 AM - 6 PM)',
    hasFastCharger: true,
    hasTestRideBay: true,
    availableModels: ['Beego Hyperion R', 'Beego Apex GT', 'Beego Urban Pulse Neo', 'Beego CyberStrider'],
    image: '/src/assets/images/beego_flagship_hub_1787452027671.jpg',
    coordinates: { lat: 23.7925, lng: 90.4078 }
  },
  {
    id: 'dlr-chattogram-agrabad',
    name: 'Beego Performance Hub — Agrabad C/A',
    city: 'Chattogram',
    state: 'Chattogram Division',
    country: 'Bangladesh',
    address: 'Finlay Tower, Level 1, Agrabad Commercial Area, Chattogram',
    phone: '+880 1800-BEEGO-2',
    email: 'ctg.agrabad@beego-ev.com',
    hours: 'Mon - Sat: 10:00 AM - 08:00 PM',
    hasFastCharger: true,
    hasTestRideBay: true,
    availableModels: ['Beego Apex GT', 'Beego Urban Pulse Neo', 'Beego AeroGlide S'],
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=85',
    coordinates: { lat: 22.3275, lng: 91.8123 }
  },
  {
    id: 'dlr-sylhet-kumarpara',
    name: 'Beego Green Mobility Hub — Kumarpara',
    city: 'Sylhet',
    state: 'Sylhet Division',
    country: 'Bangladesh',
    address: 'East Zindabazar Main Rd, Kumarpara Point, Sylhet 3100',
    phone: '+880 1800-BEEGO-3',
    email: 'sylhet.hub@beego-ev.com',
    hours: 'Mon - Sat: 10:30 AM - 07:30 PM',
    hasFastCharger: true,
    hasTestRideBay: true,
    availableModels: ['Beego Urban Pulse Neo', 'Beego CyberStrider', 'Beego VoltCruiser X'],
    image: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?auto=format&fit=crop&w=1200&q=85',
    coordinates: { lat: 24.8949, lng: 91.8687 }
  },
  {
    id: 'dlr-usa-california',
    name: 'Beego Silicon Valley Experience Studio',
    city: 'San Jose / Palo Alto',
    state: 'California',
    country: 'United States',
    address: '320 University Ave, Palo Alto, CA 94301',
    phone: '+1 (800) 555-BEEGO',
    email: 'california.studio@beego-ev.com',
    hours: 'Mon - Sun: 09:00 AM - 08:00 PM',
    hasFastCharger: true,
    hasTestRideBay: true,
    availableModels: ['Beego Hyperion R', 'Beego Phantom Stealth', 'Beego Apex GT', 'Beego Nomad Explorer'],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85',
    coordinates: { lat: 37.4419, lng: -122.143 }
  },
  {
    id: 'dlr-uk-london',
    name: 'Beego London Mayfair Atelier',
    city: 'London',
    state: 'Greater London',
    country: 'United Kingdom',
    address: '14 Berkeley Square, Mayfair, London W1J 6BQ',
    phone: '+44 20 7946 0988',
    email: 'london.atelier@beego-ev.com',
    hours: 'Mon - Sat: 10:00 AM - 07:00 PM',
    hasFastCharger: true,
    hasTestRideBay: true,
    availableModels: ['Beego Hyperion R', 'Beego Urban Pulse Neo', 'Beego Apex GT'],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    coordinates: { lat: 51.5098, lng: -0.1448 }
  },
  {
    id: 'dlr-dubai-marina',
    name: 'Beego Dubai Electric Pavilion',
    city: 'Dubai',
    state: 'Dubai',
    country: 'United Arab Emirates',
    address: 'Marina Promenade Walk, Tower 4, Dubai Marina',
    phone: '+971 4 800 BEEGO',
    email: 'dubai.pavilion@beego-ev.com',
    hours: 'Daily: 11:00 AM - 10:00 PM',
    hasFastCharger: true,
    hasTestRideBay: true,
    availableModels: ['Beego Hyperion R', 'Beego Phantom Stealth', 'Beego VoltCruiser X'],
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    coordinates: { lat: 25.0772, lng: 55.1396 }
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'BEEGO-98214',
    customer: {
      fullName: 'Tahmid Rahman',
      email: 'tahmid.rahman@gmail.com',
      phone: '+880 1711-234567',
      address: 'House 42, Road 11, Banani',
      city: 'Dhaka',
      postalCode: '1213',
      country: 'Bangladesh',
      notes: 'Please arrange delivery with VIP handover certificate.'
    },
    items: [
      {
        product: INITIAL_PRODUCTS[0],
        selectedColor: 'Cyber Electric Gold',
        quantity: 1,
        performanceTuningPack: true
      },
      {
        product: INITIAL_PRODUCTS[9], // Carbon Smart Helmet
        quantity: 1
      }
    ],
    subtotal: 8288,
    discount: 500,
    shipping: 0,
    tax: 0,
    total: 7788,
    currency: 'USD',
    paymentMethod: 'credit_card',
    paymentStatus: 'Paid',
    orderStatus: 'In Assembly',
    createdAt: '2026-08-20T14:32:00Z',
    estimatedDelivery: '2026-08-28',
    trackingTimeline: [
      { step: 'Order Placed & Payment Verified', description: 'Transaction approved via secure payment gateway.', date: 'Aug 20, 2026', completed: true },
      { step: 'Chassis & Battery Pairing', description: 'Solid-state 8.2 kWh battery module matched with motor unit.', date: 'Aug 21, 2026', completed: true },
      { step: 'Precision Calibration & Dyno Test', description: 'Dyno power output & Brembo ABS telemetry tested on factory dyno.', date: 'Aug 22, 2026', completed: true },
      { step: 'En Route to Delivery Hub', description: 'Specialized climate-controlled EV transport carrier dispatched.', date: 'Expected Aug 25, 2026', completed: false },
      { step: 'White-Glove VIP Delivery Handover', description: 'Final inspection, license plate attachment, and mobile app sync.', date: 'Expected Aug 28, 2026', completed: false }
    ]
  },
  {
    id: 'ord-1002',
    orderNumber: 'BEEGO-98215',
    customer: {
      fullName: 'Samantha Miller',
      email: 'samantha.m@techcorp.io',
      phone: '+1 (415) 890-1234',
      address: '742 Evergreen Terrace',
      city: 'San Jose',
      postalCode: '95112',
      country: 'United States'
    },
    items: [
      {
        product: INITIAL_PRODUCTS[2], // Urban Pulse Neo
        selectedColor: 'Pearl White & Solar Gold',
        quantity: 1,
        batterySwapPlan: true
      }
    ],
    subtotal: 2899,
    discount: 200,
    shipping: 0,
    tax: 0,
    total: 2699,
    currency: 'USD',
    paymentMethod: 'apple_pay',
    paymentStatus: 'Paid',
    orderStatus: 'Confirmed',
    createdAt: '2026-08-22T09:15:00Z',
    estimatedDelivery: '2026-08-30',
    trackingTimeline: [
      { step: 'Order Placed & Payment Verified', description: 'Payment confirmed via Apple Pay.', date: 'Aug 22, 2026', completed: true },
      { step: 'Chassis & Battery Pairing', description: 'Allocating dual PowerMesh swappable battery modules.', date: 'In Queue', completed: false },
      { step: 'Precision Calibration & Dyno Test', description: 'Quality safety inspection.', date: 'Pending', completed: false },
      { step: 'En Route to Delivery Hub', description: 'Preparing dispatch.', date: 'Pending', completed: false },
      { step: 'White-Glove VIP Delivery Handover', description: 'Doorstep delivery & tutorial.', date: 'Expected Aug 30, 2026', completed: false }
    ]
  }
];

export const INITIAL_TEST_RIDES: TestRideBooking[] = [
  {
    id: 'tr-301',
    bookingCode: 'TR-BEEGO-8841',
    fullName: 'Asif Karim',
    email: 'asif.karim@outlook.com',
    phone: '+880 1712-998877',
    city: 'Dhaka',
    dealerId: 'dlr-dhaka-gulshan',
    dealerName: 'Beego Flagship Experience Center — Gulshan',
    modelId: 'prod-hyperion-r',
    modelName: 'Beego Hyperion R',
    preferredDate: '2026-08-25',
    preferredTimeSlot: '03:00 PM - 04:00 PM',
    hasMotorcycleLicense: true,
    status: 'Confirmed',
    createdAt: '2026-08-21T11:20:00Z'
  },
  {
    id: 'tr-302',
    bookingCode: 'TR-BEEGO-8842',
    fullName: 'Zubair Hossain',
    email: 'zubair.h@fintech.bd',
    phone: '+880 1819-445566',
    city: 'Chattogram',
    dealerId: 'dlr-chattogram-agrabad',
    dealerName: 'Beego Performance Hub — Agrabad C/A',
    modelId: 'prod-apex-gt',
    modelName: 'Beego Apex GT',
    preferredDate: '2026-08-26',
    preferredTimeSlot: '11:00 AM - 12:00 PM',
    hasMotorcycleLicense: true,
    status: 'Confirmed',
    createdAt: '2026-08-22T08:45:00Z'
  }
];

export const INITIAL_STORE_SETTINGS: StoreSettings = {
  brandName: 'BEEGO',
  motto: 'Ride Electric. Ride Premium.',
  announcementBarText: '⚡ LIMITED LAUNCH OFFER: FREE EXTENDED BATTERY WARRANTY + 0% EMI AVAILABLE ON ALL MODELS',
  announcementActive: true,
  freeShippingThreshold: 100,
  promoDiscountCode: 'BEEGOVIP10',
  promoDiscountPercentage: 10,
  currency: 'USD',
  bdtRate: 120, // 1 USD = 120 BDT
  eurRate: 0.92,
  supportPhone: '+880 1800-BEEGO-EV (23346)',
  supportEmail: 'concierge@beego-ev.com',
  headquarters: 'Beego Global Mobility Innovation Center, Gulshan-2, Dhaka & Palo Alto, CA',
  socialLinks: {
    facebook: 'https://facebook.com/beego.electric',
    instagram: 'https://instagram.com/beego.ev',
    youtube: 'https://youtube.com/@beego-ev',
    tiktok: 'https://tiktok.com/@beego.electric',
    twitter: 'https://twitter.com/beego_ev'
  }
};
