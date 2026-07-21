import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  User as UserIcon,
  Store,
  ChevronDown,
  Sparkles,
  Package,
  ShieldCheck,
  LogOut,
  SlidersHorizontal,
  Bot,
  Zap,
  Tag
} from 'lucide-react';
import { User, CartItem } from '../types';

interface NavbarProps {
  user: User;
  cartItems: CartItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: string) => void;
  selectedCategory: string;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
  onOpenAdmin: () => void;
  onOpenSeller: () => void;
  onOpenAIAssistant: () => void;
  onRoleSwitch: (role: 'user' | 'admin' | 'seller') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  cartItems,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  selectedCategory,
  onOpenCart,
  onOpenWishlist,
  onOpenOrders,
  onOpenAdmin,
  onOpenSeller,
  onOpenAIAssistant,
  onRoleSwitch
}) => {
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const popularSearchTerms = [
    'iPhone 15 Pro',
    'MacBook Air M3',
    'Sony WH-1000XM5',
    'Nike Air Jordan 1',
    'LG 55 inch OLED TV',
    'Samsung S24 Ultra'
  ];

  return (
    <header className="sticky top-0 z-40 bg-blue-600 text-white shadow-md">
      {/* Top Banner Promo bar */}
      <div className="bg-blue-800 px-4 py-1 text-xs text-blue-100 flex items-center justify-between border-b border-blue-700/50">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-900 font-extrabold px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider">
              BIG BILLION DAYS SALE
            </span>
            <span>Get up to 80% Off on Top Tech & Fashion + Extra 10% Instant Bank Discount!</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs font-medium">
            <button onClick={onOpenAIAssistant} className="flex items-center gap-1 hover:text-amber-300 transition-colors">
              <Bot className="w-3.5 h-3.5" />
              <span>ShopBot AI Concierge</span>
            </button>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
              <span>{user.superCoins} SuperCoins</span>
            </span>
          </div>
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => onSelectCategory('All')}
            className="flex flex-col items-start focus:outline-none group text-left"
          >
            <div className="flex items-center gap-1">
              <span className="text-2xl font-black italic tracking-tight text-white group-hover:text-amber-300 transition-colors">
                ShopKart
              </span>
              <span className="bg-amber-400 text-blue-900 text-[10px] font-black px-1 rounded-sm italic">
                PLUS
              </span>
            </div>
            <span className="text-[10px] font-medium text-blue-200 italic flex items-center gap-0.5 -mt-1">
              Explore <span className="text-amber-300 font-bold">Plus</span>
              <Sparkles className="w-2.5 h-2.5 text-amber-300" />
            </span>
          </button>
        </div>

        {/* Search Bar with AI Autocomplete */}
        <div className="relative flex-1 max-w-2xl">
          <div className="relative flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={e => {
                onSearchChange(e.target.value);
                setShowSearchSuggestions(true);
              }}
              onFocus={() => setShowSearchSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 200)}
              placeholder="Search for Products, Brands and More (e.g., iPhone 15, Sneakers)..."
              className="w-full bg-white text-slate-900 text-sm font-medium pl-4 pr-12 py-2.5 rounded-sm shadow-inner outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button className="absolute right-0 top-0 bottom-0 px-3 bg-white text-blue-600 hover:text-blue-800 rounded-r-sm">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Search Suggestions Popup */}
          {showSearchSuggestions && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white text-slate-800 rounded-lg shadow-2xl border border-slate-200 overflow-hidden z-50">
              <div className="p-2 border-b border-slate-100 bg-slate-50 flex items-center justify-between text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Trending & AI Suggestions
                </span>
              </div>
              <div className="py-1">
                {popularSearchTerms.map(term => (
                  <button
                    key={term}
                    onClick={() => {
                      onSearchChange(term);
                      setShowSearchSuggestions(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-blue-50 text-sm font-medium text-slate-700 flex items-center gap-2"
                  >
                    <Search className="w-3.5 h-3.5 text-slate-400" />
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-6">
          {/* User Account / Role Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="bg-white text-blue-600 hover:bg-slate-100 font-bold px-5 py-1.5 rounded-sm text-sm flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <UserIcon className="w-4 h-4" />
              <span>{user.name.split(' ')[0]}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {/* Account Dropdown */}
            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-64 bg-white text-slate-800 rounded-lg shadow-2xl border border-slate-200 py-2 z-50">
                <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                  <p className="text-xs font-bold text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-700 font-semibold bg-amber-50 px-2 py-1 rounded">
                    <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>{user.superCoins} SuperCoins Balance</span>
                  </div>
                </div>

                <div className="py-1 text-xs">
                  <button
                    onClick={() => {
                      onOpenOrders();
                      setShowUserDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 font-medium flex items-center gap-3 text-slate-700"
                  >
                    <Package className="w-4 h-4 text-blue-600" /> My Orders & Tracking
                  </button>
                  <button
                    onClick={() => {
                      onOpenWishlist();
                      setShowUserDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 font-medium flex items-center gap-3 text-slate-700"
                  >
                    <Heart className="w-4 h-4 text-rose-500" /> My Wishlist ({user.wishlist.length})
                  </button>

                  <div className="my-1 border-t border-slate-100" />
                  <div className="px-4 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Switch Mode / Portal
                  </div>

                  <button
                    onClick={() => {
                      onRoleSwitch('user');
                      setShowUserDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs font-medium flex items-center gap-3 ${
                      user.role === 'user' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <UserIcon className="w-4 h-4" /> Customer Shopping Mode
                  </button>

                  <button
                    onClick={() => {
                      onRoleSwitch('admin');
                      onOpenAdmin();
                      setShowUserDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs font-medium flex items-center gap-3 ${
                      user.role === 'admin' ? 'bg-purple-50 text-purple-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <SlidersHorizontal className="w-4 h-4 text-purple-600" /> Admin Dashboard
                  </button>

                  <button
                    onClick={() => {
                      onRoleSwitch('seller');
                      onOpenSeller();
                      setShowUserDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs font-medium flex items-center gap-3 ${
                      user.role === 'seller' ? 'bg-amber-50 text-amber-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <Store className="w-4 h-4 text-amber-600" /> Seller Portal
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Become a Seller */}
          <button
            onClick={onOpenSeller}
            className="hidden md:flex items-center gap-1.5 text-sm font-semibold hover:text-amber-300 transition-colors"
          >
            <Store className="w-4 h-4" />
            <span>Become a Seller</span>
          </button>

          {/* Wishlist Link */}
          <button
            onClick={onOpenWishlist}
            className="relative flex items-center gap-1 text-sm font-semibold hover:text-amber-300 transition-colors"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {user.wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                {user.wishlist.length}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-amber-400 text-slate-900 hover:bg-amber-300 px-4 py-1.5 rounded-sm font-extrabold text-sm shadow-sm transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Cart</span>
            {totalCartCount > 0 && (
              <span className="bg-blue-600 text-white text-xs font-black px-1.5 py-0.2 rounded-full">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Category Strip Bar (Flipkart Signature Icons Bar) */}
      <div className="bg-white text-slate-800 border-b border-slate-200 shadow-sm overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-6 min-w-max">
          {[
            { name: 'All Products', id: 'All', icon: '🛍️' },
            { name: 'Mobiles & Tablets', id: 'Mobiles & Tablets', icon: '📱' },
            { name: 'Laptops & Audio', id: 'Laptops & Audio', icon: '💻' },
            { name: 'Fashion & Sneakers', id: 'Fashion & Sneakers', icon: '👟' },
            { name: 'Home & Appliances', id: 'Home & Appliances', icon: '📺' },
            { name: 'Smartwatches & Tech', id: 'Smartwatches & Tech', icon: '⌚' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-bold text-xs transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <span className="text-sm">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
