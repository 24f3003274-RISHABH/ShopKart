import React, { useState } from 'react';
import { Store, ShieldCheck, Zap, TrendingUp, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface SellerPortalProps {
  onBackToShop: () => void;
}

export const SellerPortal: React.FC<SellerPortalProps> = ({ onBackToShop }) => {
  const [businessName, setBusinessName] = useState('');
  const [gstin, setGstin] = useState('');
  const [category, setCategory] = useState('Electronics & Mobiles');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <button
        onClick={onBackToShop}
        className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Customer Shopping
      </button>

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-900 text-white p-8 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
        <span className="bg-amber-400 text-slate-900 font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
          0% Commission Fee Offer
        </span>
        <h1 className="text-3xl font-black leading-tight">Sell on ShopKart & Scale Your Business Across India</h1>
        <p className="text-xs text-blue-200 max-w-xl">
          Join 500,000+ successful sellers. List your products with 3D models, reach 45 crore+ registered buyers, and get payments credited within 7 days.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-blue-600/50 text-xs">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-300" />
            <span>10-Minute Onboarding Setup</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-300" />
            <span>Lowest Return Protection</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-sky-300" />
            <span>AI Product Optimization</span>
          </div>
        </div>
      </div>

      {/* Registration Form */}
      {isSubmitted ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-4">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
          <h3 className="text-2xl font-black text-slate-900">Seller Account Created Successfully!</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Welcome to ShopKart Seller Hub, <strong>{businessName}</strong>! You can now start adding inventory and managing 3D product listings from your seller dashboard.
          </p>
          <button
            onClick={onBackToShop}
            className="bg-blue-600 text-white font-bold px-6 py-2.5 rounded-xl text-xs hover:bg-blue-700"
          >
            Go to Storefront
          </button>
        </div>
      ) : (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Store className="w-5 h-5 text-blue-600" /> Register as a ShopKart Partner Seller
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Company / Business Name</label>
                <input
                  type="text"
                  placeholder="e.g. Apex Tech Retailers"
                  value={businessName}
                  onChange={e => setBusinessName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-medium"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">GSTIN Number / PAN</label>
                <input
                  type="text"
                  placeholder="22AAAAA0000A1Z5"
                  value={gstin}
                  onChange={e => setGstin(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-medium uppercase"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Primary Selling Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-medium"
                >
                  <option value="Electronics & Mobiles">Electronics & Mobiles</option>
                  <option value="Fashion & Shoes">Fashion & Shoes</option>
                  <option value="Home & Kitchen">Home & Kitchen</option>
                  <option value="Beauty & Health">Beauty & Health</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Mobile Phone Number</label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-medium"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-colors"
            >
              Start Selling Today
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
