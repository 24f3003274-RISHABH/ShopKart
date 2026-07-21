import { Product, Category } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'mobiles',
    name: 'Mobiles & Tablets',
    iconName: 'Smartphone',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80',
    itemCount: 142,
    popularBrands: ['Apple', 'Samsung', 'Nothing', 'Xiaomi', 'OnePlus']
  },
  {
    id: 'electronics',
    name: 'Laptops & Audio',
    iconName: 'Laptop',
    imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&q=80',
    itemCount: 98,
    popularBrands: ['Apple', 'Asus', 'Sony', 'Bose', 'Dell']
  },
  {
    id: 'fashion',
    name: 'Fashion & Sneakers',
    iconName: 'Shirt',
    imageUrl: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=300&q=80',
    itemCount: 310,
    popularBrands: ["Nike", "Adidas", "Puma", "Levi's", "Zara"]
  },
  {
    id: 'appliances',
    name: 'Home & Appliances',
    iconName: 'Tv',
    imageUrl: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&q=80',
    itemCount: 84,
    popularBrands: ['LG', 'Samsung', 'Dyson', 'Whirlpool', 'Sony']
  },
  {
    id: 'gadgets',
    name: 'Smartwatches & Tech',
    iconName: 'Watch',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80',
    itemCount: 65,
    popularBrands: ['Apple', 'Samsung', 'Noise', 'boAt', 'Garmin']
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: 'Apple iPhone 15 Pro (128 GB) - Natural Titanium',
    subtitle: 'Titanium design with A17 Pro Chip & Action Button',
    category: 'Mobiles & Tablets',
    subCategory: 'Smartphones',
    brand: 'Apple',
    price: 127990,
    originalPrice: 134900,
    discountPercentage: 5,
    rating: 4.7,
    reviewCount: 3420,
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80'
    ],
    modelType: 'smartphone',
    modelColor: '#8E8D8A',
    isFlipkartAssured: true,
    isDealOfDay: true,
    stock: 25,
    description: 'Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.',
    specifications: [
      { name: 'Display', value: '6.1-inch Super Retina XDR OLED 120Hz' },
      { name: 'Processor', value: 'Apple A17 Pro (3nm)' },
      { name: 'Camera', value: '48MP Main + 12MP Ultra Wide + 12MP Telephoto' },
      { name: 'Battery', value: 'Up to 23 hours video playback' },
      { name: 'Build', value: 'Titanium frame with Textured Matte Glass Back' }
    ],
    features: [
      'Strong & light titanium design with contoured edges',
      'Dynamic Island for alerts and live activities',
      'A17 Pro chip delivers pro-class GPU performance for gaming',
      '48MP main camera for super-high-resolution photos'
    ],
    reviews: [
      {
        id: 'rev-1',
        userName: 'Aarav Sharma',
        rating: 5,
        date: '2026-06-12',
        title: 'Insane performance & lightweight feel!',
        comment: 'Upgraded from iPhone 12. The titanium feel is noticeably lighter. Camera skin tones and portrait mode are outstanding.',
        helpfulCount: 89,
        verifiedPurchase: true
      },
      {
        id: 'rev-2',
        userName: 'Priya Verma',
        rating: 4,
        date: '2026-05-20',
        title: 'Great camera, battery life is solid',
        comment: 'Action button is super convenient for quick silent toggle or flashlight. Fast delivery from ShopKart Assured!',
        helpfulCount: 34,
        verifiedPurchase: true
      }
    ],
    sellerName: 'SuperComNet Retail',
    sellerRating: 4.8,
    pincodeDeliveryDays: 1
  },
  {
    id: 'prod-2',
    title: 'Samsung Galaxy S24 Ultra 5G (Titanium Gray, 12GB RAM, 256GB)',
    subtitle: 'Galaxy AI is here with 100x Space Zoom & Built-in S Pen',
    category: 'Mobiles & Tablets',
    subCategory: 'Smartphones',
    brand: 'Samsung',
    price: 129999,
    originalPrice: 144999,
    discountPercentage: 10,
    rating: 4.8,
    reviewCount: 2850,
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=80'
    ],
    modelType: 'smartphone',
    modelColor: '#4A4B4D',
    isFlipkartAssured: true,
    isDealOfDay: true,
    stock: 18,
    description: 'Welcome to the era of mobile AI with Galaxy S24 Ultra. Circle to Search, Live Translate, Note Assist, and spectacular 200MP camera setup.',
    specifications: [
      { name: 'Display', value: '6.8-inch Dynamic AMOLED 2X 120Hz 2600 nits' },
      { name: 'Processor', value: 'Snapdragon 8 Gen 3 for Galaxy' },
      { name: 'Camera', value: '200MP + 50MP + 12MP + 10MP Quad Camera' },
      { name: 'S Pen', value: 'Embedded low-latency S Pen included' },
      { name: 'Battery', value: '5000 mAh with 45W Fast Charging' }
    ],
    features: [
      'Live Translate speech in real-time during phone calls',
      'Circle to Search with Google for instant visual search',
      'Armor Aluminum frame with Corning Gorilla Armor glass',
      '200MP main sensor for unmatched low-light photography'
    ],
    reviews: [
      {
        id: 'rev-3',
        userName: 'Vikram Mehta',
        rating: 5,
        date: '2026-07-01',
        title: 'The king of Android flagships',
        comment: 'Display anti-reflective coating is unbelievable outdoors. Galaxy AI features are actually useful in daily life.',
        helpfulCount: 112,
        verifiedPurchase: true
      }
    ],
    sellerName: 'OmniTech Retail',
    sellerRating: 4.9,
    pincodeDeliveryDays: 1
  },
  {
    id: 'prod-3',
    title: 'Apple MacBook Air M3 (15.3-inch, 16GB RAM, 512GB SSD) - Space Grey',
    subtitle: 'Ultra-thin, liquid retina display with incredible 18-hr battery life',
    category: 'Laptops & Audio',
    subCategory: 'Laptops',
    brand: 'Apple',
    price: 144900,
    originalPrice: 154900,
    discountPercentage: 6,
    rating: 4.9,
    reviewCount: 1420,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80'
    ],
    modelType: 'laptop',
    modelColor: '#2D2E30',
    isFlipkartAssured: true,
    isDealOfDay: false,
    stock: 12,
    description: 'The 15-inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display and M3 chip power.',
    specifications: [
      { name: 'Processor', value: 'Apple M3 Chip (8-core CPU, 10-core GPU)' },
      { name: 'RAM', value: '16GB Unified Memory' },
      { name: 'Storage', value: '512GB SSD Storage' },
      { name: 'Display', value: '15.3-inch Liquid Retina with True Tone' },
      { name: 'Weight', value: '1.51 kg ultra-portable' }
    ],
    features: [
      'Supports up to two external displays with lid closed',
      'MagSafe charging port, two Thunderbolt ports',
      'Silent fanless design with up to 18 hours battery life',
      '1080p FaceTime HD camera and Studio-quality mics'
    ],
    reviews: [
      {
        id: 'rev-4',
        userName: 'Rohan Gupta',
        rating: 5,
        date: '2026-06-25',
        title: 'Perfect productivity machine!',
        comment: 'Zero fan noise, compiles code like lightning, screen size is sweet spot between 13" and 16".',
        helpfulCount: 45,
        verifiedPurchase: true
      }
    ],
    sellerName: 'Appario Retail',
    sellerRating: 4.8,
    pincodeDeliveryDays: 2
  },
  {
    id: 'prod-4',
    title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    subtitle: 'Industry Leading Noise Cancellation with 30-Hr Battery & Mic Quality',
    category: 'Laptops & Audio',
    subCategory: 'Audio',
    brand: 'Sony',
    price: 26990,
    originalPrice: 34990,
    discountPercentage: 22,
    rating: 4.6,
    reviewCount: 5120,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80'
    ],
    modelType: 'headphones',
    modelColor: '#111111',
    isFlipkartAssured: true,
    isDealOfDay: true,
    stock: 40,
    description: 'Magnificent noise cancellation thanks to two processors controlling eight microphones. High-Resolution Audio with LDAC.',
    specifications: [
      { name: 'Noise Cancellation', value: 'Dual Processor ANC with Auto NC Optimizer' },
      { name: 'Battery Life', value: 'Up to 30 hours with ANC ON' },
      { name: 'Connectivity', value: 'Bluetooth 5.2, Multipoint Pair' },
      { name: 'Microphone', value: '4 beamforming mics with AI noise reduction' }
    ],
    features: [
      'Speak-to-Chat automatically pauses music when you talk',
      'Ultra comfortable lightweight design with soft fit leather',
      'Fast Charge: 3 mins charging gives 3 hours playback'
    ],
    reviews: [
      {
        id: 'rev-5',
        userName: 'Neha Nair',
        rating: 5,
        date: '2026-06-18',
        title: 'ANC is like magic on flights',
        comment: 'Cuts out all low engine noise and office chatter. Sound quality is rich and punchy.',
        helpfulCount: 78,
        verifiedPurchase: true
      }
    ],
    sellerName: 'SuperComNet Retail',
    sellerRating: 4.8,
    pincodeDeliveryDays: 1
  },
  {
    id: 'prod-5',
    title: 'ASUS ROG Strix G16 Gaming Laptop (Intel Core i7-13650HX, RTX 4060 8GB)',
    subtitle: '16" FHD+ 165Hz Display, 16GB DDR5 RAM, 1TB SSD, Wi-Fi 6E',
    category: 'Laptops & Audio',
    subCategory: 'Gaming Laptops',
    brand: 'Asus',
    price: 114990,
    originalPrice: 139990,
    discountPercentage: 17,
    rating: 4.6,
    reviewCount: 890,
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80'
    ],
    modelType: 'laptop',
    modelColor: '#1A1D20',
    isFlipkartAssured: true,
    isDealOfDay: false,
    stock: 15,
    description: 'Draw more frames and win more games with the ROG Strix G16. Armed with up to a 13th Gen Intel Core i7 processor and NVIDIA GeForce RTX 4060 Laptop GPU.',
    specifications: [
      { name: 'Processor', value: 'Intel Core i7-13650HX (14 Cores, 20 Threads)' },
      { name: 'GPU', value: 'NVIDIA GeForce RTX 4060 8GB GDDR6 (140W TGP)' },
      { name: 'RAM', value: '16GB DDR5 4800MHz (Expandable to 32GB)' },
      { name: 'Display', value: '16-inch FHD+ 165Hz 100% sRGB' }
    ],
    features: [
      'ROG Intelligent Cooling with Tri-Fan technology',
      'Per-key RGB keyboard with Aura Sync lighting',
      'Dolby Atmos speakers with Hi-Res audio support'
    ],
    reviews: [
      {
        id: 'rev-6',
        userName: 'Karan Singhania',
        rating: 5,
        date: '2026-05-14',
        title: 'Beast of a gaming laptop!',
        comment: 'Cyberpunk 2077 runs smooth at 90+ FPS with DLSS 3. Thermals remain under control during long sessions.',
        helpfulCount: 52,
        verifiedPurchase: true
      }
    ],
    sellerName: 'OmniTech Retail',
    sellerRating: 4.9,
    pincodeDeliveryDays: 2
  },
  {
    id: 'prod-6',
    title: 'Apple Watch Series 9 GPS 45mm - Midnight Aluminium Case',
    subtitle: 'S9 SiP Chip, Double Tap Gesture, Precision Finding for iPhone',
    category: 'Smartwatches & Tech',
    subCategory: 'Smartwatches',
    brand: 'Apple',
    price: 41900,
    originalPrice: 44900,
    discountPercentage: 6,
    rating: 4.7,
    reviewCount: 1890,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80'
    ],
    modelType: 'smartwatch',
    modelColor: '#1B2430',
    isFlipkartAssured: true,
    isDealOfDay: true,
    stock: 30,
    description: 'Smartwatch powerhouse with magical Double Tap gesture control, brighter Always-On display, ECG app, and advanced blood oxygen tracking.',
    specifications: [
      { name: 'Display', value: '2000 nits Always-On Retina OLED' },
      { name: 'Processor', value: 'S9 SiP with 4-core Neural Engine' },
      { name: 'Sensors', value: 'ECG, SpO2, Temperature, Heart Rate' },
      { name: 'Water Resistance', value: '50m Water Resistant (Swimproof)' }
    ],
    features: [
      'Double tap gesture to answer calls or pause music effortlessly',
      'Siren & Fall Detection with Crash Detection alerts',
      'Carbon neutral combination with Sport Band'
    ],
    reviews: [
      {
        id: 'rev-7',
        userName: 'Ananya Deshmukh',
        rating: 5,
        date: '2026-07-10',
        title: 'Double tap gesture is seamless',
        comment: 'Love the health tracking accuracy and sleek dark midnight finish.',
        helpfulCount: 29,
        verifiedPurchase: true
      }
    ],
    sellerName: 'SuperComNet Retail',
    sellerRating: 4.8,
    pincodeDeliveryDays: 1
  },
  {
    id: 'prod-7',
    title: 'LG 139 cm (55 inches) 4K Ultra HD Smart OLED TV (OLED55C3PSA)',
    subtitle: 'α9 AI Processor 4K Gen6, 120Hz Refresh Rate, Dolby Vision & Atmos',
    category: 'Home & Appliances',
    subCategory: 'Televisions',
    brand: 'LG',
    price: 119990,
    originalPrice: 169990,
    discountPercentage: 29,
    rating: 4.8,
    reviewCount: 940,
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80',
      'https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=800&q=80'
    ],
    modelType: 'tv',
    modelColor: '#000000',
    isFlipkartAssured: true,
    isDealOfDay: true,
    stock: 8,
    description: 'Unmatched contrast with self-lit OLED pixels, 0.1ms response time, 4x HDMI 2.1 ports for 4K 120fps gaming with G-Sync & FreeSync.',
    specifications: [
      { name: 'Display', value: '55-inch Self-lit OLED 4K UHD 120Hz' },
      { name: 'Audio', value: '40W 2.2 Ch with Virtual 9.1.2 Surround' },
      { name: 'OS', value: 'webOS 23 with Hands-free Voice Control' },
      { name: 'Gaming Features', value: '4x HDMI 2.1, VRR, ALLM, G-Sync' }
    ],
    features: [
      'Infinite contrast with perfect black and vibrant colors',
      'Magic Remote with air mouse gesture navigation',
      'Brightness Booster technology for 20% higher peak brightness'
    ],
    reviews: [
      {
        id: 'rev-8',
        userName: 'Siddharth Roy',
        rating: 5,
        date: '2026-06-30',
        title: 'Best TV for PS5 gaming & movies',
        comment: 'Black levels are infinite. Movie nights feel like IMAX cinema at home!',
        helpfulCount: 63,
        verifiedPurchase: true
      }
    ],
    sellerName: 'Reliance Digital Official',
    sellerRating: 4.9,
    pincodeDeliveryDays: 2
  },
  {
    id: 'prod-8',
    title: 'Nike Air Jordan 1 Retro High OG - Chicago White Red',
    subtitle: 'Iconic sneaker crafted with premium leather and Air Cushioning',
    category: 'Fashion & Sneakers',
    subCategory: 'Sneakers',
    brand: 'Nike',
    price: 16995,
    originalPrice: 18995,
    discountPercentage: 10,
    rating: 4.9,
    reviewCount: 4120,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80'
    ],
    modelType: 'sneaker',
    modelColor: '#D32F2F',
    isFlipkartAssured: true,
    isDealOfDay: true,
    stock: 22,
    description: 'The sneaker that started it all. Premium real leather upper, iconic Wings logo on collar, and encapsulated Nike Air unit for all-day comfort.',
    specifications: [
      { name: 'Upper Material', value: '100% Genuine Full-grain Leather' },
      { name: 'Sole', value: 'Rubber Cupsole with Nike Air Unit' },
      { name: 'Style Code', value: 'DZ5485-612' },
      { name: 'Origin', value: 'Imported Authentic Nike Release' }
    ],
    features: [
      'Signature Wings logo stamped on the collar',
      'Padded high-top collar for ankle support',
      'Flex grooves on outsole for natural movement'
    ],
    reviews: [
      {
        id: 'rev-9',
        userName: 'Tarun Saxena',
        rating: 5,
        date: '2026-07-05',
        title: 'Grail sneaker! 100% authentic',
        comment: 'Leather quality is supple and stitching is clean. Fast 2-day delivery with secure ShopKart double box packing.',
        helpfulCount: 88,
        verifiedPurchase: true
      }
    ],
    sellerName: 'SneakerHead Official',
    sellerRating: 4.9,
    pincodeDeliveryDays: 1
  }
];
