export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  helpfulCount: number;
  verifiedPurchase: boolean;
}

export interface Specification {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  subCategory?: string;
  brand: string;
  price: number; // Current selling price in INR
  originalPrice: number; // MRP in INR
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  images: string[];
  modelType: 'smartphone' | 'laptop' | 'headphones' | 'smartwatch' | 'tv' | 'sneaker' | 'gadget';
  modelColor?: string;
  isFlipkartAssured: boolean;
  isDealOfDay?: boolean;
  stock: number;
  description: string;
  specifications: Specification[];
  features: string[];
  reviews: Review[];
  sellerName: string;
  sellerRating: number;
  pincodeDeliveryDays?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface OrderItem {
  productId: string;
  productTitle: string;
  productImage: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  items: OrderItem[];
  totalAmount: number;
  discountAmount: number;
  shippingFee: number;
  paymentMethod: 'UPI' | 'CARD' | 'NETBANKING' | 'COD' | 'RAZORPAY';
  paymentStatus: 'PAID' | 'PENDING' | 'FAILED';
  orderStatus: 'PLACED' | 'PACKED' | 'SHIPPED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED';
  shippingAddress: {
    fullName: string;
    phone: string;
    pincode: string;
    addressLine: string;
    city: string;
    state: string;
  };
  trackingSteps: {
    title: string;
    description: string;
    timestamp?: string;
    completed: boolean;
  }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin' | 'seller';
  superCoins: number;
  wishlist: string[]; // Product IDs
  savedAddresses: {
    id: string;
    fullName: string;
    phone: string;
    pincode: string;
    addressLine: string;
    city: string;
    state: string;
    isDefault: boolean;
  }[];
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  imageUrl: string;
  itemCount: number;
  popularBrands: string[];
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  recommendedProducts?: Product[];
}

export interface AdminAnalytics {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
  salesByCategory: { category: string; sales: number }[];
  recentOrders: Order[];
}
