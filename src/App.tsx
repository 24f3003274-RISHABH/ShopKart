import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  SlidersHorizontal,
  Bot,
  Heart,
  ShoppingCart,
  ShieldCheck,
  Zap,
  TrendingUp,
  Filter,
  ArrowUpDown
} from 'lucide-react';
import { Product, CartItem, User, Order, Category, AdminAnalytics } from './types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from './data/mockProducts';

import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartCheckoutModal } from './components/CartCheckoutModal';
import { OrdersView } from './components/OrdersView';
import { AdminDashboard } from './components/AdminDashboard';
import { SellerPortal } from './components/SellerPortal';
import { AIAssistantWidget } from './components/AIAssistantWidget';

export default function App() {
  // Main State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [orders, setOrders] = useState<Order[]>([]);
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);

  const [user, setUser] = useState<User>({
    id: 'usr-1',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    phone: '+91 98765 43210',
    role: 'user',
    superCoins: 450,
    wishlist: ['prod-3', 'prod-8'],
    savedAddresses: [
      {
        id: 'addr-1',
        fullName: 'Rahul Sharma',
        phone: '+91 98765 43210',
        pincode: '400001',
        addressLine: 'Flat 402, Sunshine Heights, Marine Drive',
        city: 'Mumbai',
        state: 'Maharashtra',
        isDefault: true
      }
    ]
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('shopkart_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI State
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'rating' | 'discount'>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [activeView, setActiveView] = useState<'shop' | 'orders' | 'wishlist' | 'admin' | 'seller'>('shop');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);

  const [aiInsight, setAiInsight] = useState('Top deals recommended for you today on ShopKart Big Billion Days!');

  // Save Cart to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('shopkart_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error(e);
    }
  }, [cartItems]);

  // Fetch initial data from Express backend
  useEffect(() => {
    fetchProducts();
    fetchOrders();
    fetchAnalytics();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      }
    } catch (err) {
      console.error('Failed to fetch products from backend', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (err) {
      console.error('Failed to fetch orders', err);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await fetch('/api/analytics');
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch (err) {
      console.error('Failed to fetch analytics', err);
    }
  };

  // Trigger AI Recommendations when search or category changes
  useEffect(() => {
    if (searchQuery || selectedCategory !== 'All') {
      fetchAIRecommendations();
    }
  }, [searchQuery, selectedCategory]);

  const fetchAIRecommendations = async () => {
    try {
      const res = await fetch('/api/ai/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `${selectedCategory} ${searchQuery}`,
          cartProductIds: cartItems.map(c => c.product.id)
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.aiInsight) setAiInsight(data.aiInsight);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Cart Handlers
  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.product.id === productId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  // Wishlist Handler
  const handleToggleWishlist = async (productId: string) => {
    setUser(prev => {
      const exists = prev.wishlist.includes(productId);
      const newWishlist = exists
        ? prev.wishlist.filter(id => id !== productId)
        : [...prev.wishlist, productId];
      return { ...prev, wishlist: newWishlist };
    });

    try {
      await fetch('/api/users/wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId })
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Review Submission
  const handleAddReview = async (
    productId: string,
    title: string,
    comment: string,
    rating: number
  ) => {
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, title, comment, rating })
      });
      if (res.ok) {
        fetchProducts(); // Refresh product reviews
        if (selectedProduct && selectedProduct.id === productId) {
          const updated = await fetch(`/api/products/${productId}`).then(r => r.json());
          setSelectedProduct(updated);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Admin CRUD Handlers
  const handleAddProduct = async (productData: Partial<Product>) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      if (res.ok) {
        fetchProducts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateProduct = async (id: string, updates: Partial<Product>) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        fetchProducts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchProducts();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateOrderStatus = async (id: string, status: Order['orderStatus']) => {
    try {
      const res = await fetch(`/api/orders/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchOrders();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filter & Sort Products
  let filteredProducts = products.filter(p => {
    const matchCategory =
      selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (sortBy === 'price_asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price_desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'discount') {
    filteredProducts.sort((a, b) => b.discountPercentage - a.discountPercentage);
  }

  const wishlistedProducts = products.filter(p => user.wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans flex flex-col selection:bg-amber-400 selection:text-slate-900">
      {/* Header Navbar */}
      <Navbar
        user={user}
        cartItems={cartItems}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onSelectCategory={cat => {
          setSelectedCategory(cat);
          setActiveView('shop');
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setActiveView('wishlist')}
        onOpenOrders={() => setActiveView('orders')}
        onOpenAdmin={() => setActiveView('admin')}
        onOpenSeller={() => setActiveView('seller')}
        onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
        onRoleSwitch={role => setUser(prev => ({ ...prev, role }))}
      />

      {/* Main Body View Switching */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeView === 'orders' ? (
          <OrdersView orders={orders} onBackToShop={() => setActiveView('shop')} />
        ) : activeView === 'admin' ? (
          <AdminDashboard
            products={products}
            orders={orders}
            analytics={analytics}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onBackToShop={() => setActiveView('shop')}
          />
        ) : activeView === 'seller' ? (
          <SellerPortal onBackToShop={() => setActiveView('shop')} />
        ) : activeView === 'wishlist' ? (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <Heart className="w-6 h-6 text-rose-500 fill-rose-500" /> My Saved Wishlist ({wishlistedProducts.length})
            </h1>

            {wishlistedProducts.length === 0 ? (
              <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-3">
                <Heart className="w-12 h-12 text-slate-300 mx-auto" />
                <p className="text-sm font-bold text-slate-700">Your Wishlist is currently empty</p>
                <button
                  onClick={() => setActiveView('shop')}
                  className="bg-blue-600 text-white font-bold px-5 py-2 rounded-xl text-xs"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {wishlistedProducts.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    isWishlisted={true}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={handleAddToCart}
                    onSelectProduct={setSelectedProduct}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Storefront Main View */
          <div className="space-y-8">
            {/* Hero Carousel Banner with 3D Preview */}
            <HeroBanner
              products={products}
              aiInsight={aiInsight}
              onSelectProduct={setSelectedProduct}
              onOpenAIAssistant={() => setIsAIAssistantOpen(true)}
            />

            {/* Catalog Filters Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                <Filter className="w-4 h-4 text-blue-600" />
                <span>Category: <strong className="text-blue-600">{selectedCategory}</strong></span>
                <span className="text-slate-300">•</span>
                <span>{filteredProducts.length} Products Found</span>
              </div>

              {/* Sort By Controls */}
              <div className="flex items-center gap-2 text-xs">
                <ArrowUpDown className="w-4 h-4 text-slate-400" />
                <span className="font-bold text-slate-500">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as any)}
                  className="border border-slate-300 rounded-lg p-2 font-bold text-slate-800 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="featured">Featured Deals</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="discount">Biggest Discount</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={user.wishlist.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onSelectProduct={setSelectedProduct}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Floating ShopBot AI Button */}
      <button
        onClick={() => setIsAIAssistantOpen(true)}
        className="fixed bottom-6 left-6 z-40 bg-gradient-to-r from-blue-600 to-indigo-800 text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center gap-2 border-2 border-amber-400"
        title="Open ShopBot AI Concierge"
      >
        <Bot className="w-6 h-6 text-amber-300" />
        <span className="hidden sm:inline text-xs font-black uppercase tracking-wider pr-1">ShopBot AI</span>
      </button>

      {/* Modals & Popups */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          isWishlisted={user.wishlist.includes(selectedProduct.id)}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={p => {
            handleAddToCart(p);
            setSelectedProduct(null);
            setIsCartOpen(true);
          }}
          onToggleWishlist={handleToggleWishlist}
          onAddReview={handleAddReview}
        />
      )}

      {isCartOpen && (
        <CartCheckoutModal
          cartItems={cartItems}
          user={user}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={() => setCartItems([])}
          onOrderSuccess={newOrder => {
            setOrders(prev => [newOrder, ...prev]);
            setIsCartOpen(false);
            setActiveView('orders');
          }}
        />
      )}

      <AIAssistantWidget
        isOpen={isAIAssistantOpen}
        onClose={() => setIsAIAssistantOpen(false)}
        onSelectProduct={p => {
          setSelectedProduct(p);
          setIsAIAssistantOpen(false);
        }}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-4 mt-12 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-2">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider">ABOUT SHOPKART</h4>
            <p className="text-slate-400 leading-relaxed">
              India's premier AI-powered e-commerce platform with 3D product showcase, instant Razorpay payments, and Flipkart Plus benefits.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider">HELP & SUPPORT</h4>
            <ul className="space-y-1">
              <li>• Payments & Refunds</li>
              <li>• Shipping & Delivery</li>
              <li>• Cancellation & Returns</li>
              <li>• FAQ & 24/7 Chatbot</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider">CONSUMER POLICY</h4>
            <ul className="space-y-1">
              <li>• Terms of Use</li>
              <li>• Security & Privacy</li>
              <li>• ERP Compliance</li>
              <li>• Seller Policy</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider">PAYMENT SECURITY</h4>
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <ShieldCheck className="w-5 h-5" /> 256-Bit SSL Encrypted
            </div>
            <p className="text-slate-400">Supported: Razorpay, UPI, Visa, Mastercard, NetBanking & Cash on Delivery.</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-800 mt-8 pt-6 text-center text-slate-500 font-medium">
          © 2026 ShopKart India Pvt. Ltd. Inspired by Flipkart. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
