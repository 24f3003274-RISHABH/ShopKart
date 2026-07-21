import React, { useState } from 'react';
import {
  X,
  Star,
  ShieldCheck,
  Truck,
  Heart,
  ShoppingCart,
  Zap,
  Box,
  Image as ImageIcon,
  CheckCircle2,
  Sparkles,
  MapPin,
  MessageSquare
} from 'lucide-react';
import { Product } from '../types';
import { ThreeDProductViewer } from './ThreeDProductViewer';

interface ProductDetailModalProps {
  product: Product;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  onBuyNow: (p: Product) => void;
  onToggleWishlist: (id: string) => void;
  onAddReview: (productId: string, title: string, comment: string, rating: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onAddReview
}) => {
  const [activeTab, setActiveTab] = useState<'photos' | '3d'>('photos');
  const [selectedImage, setSelectedImage] = useState(product.images[0] || '');
  const [pincode, setPincode] = useState('400001');
  const [deliveryChecked, setDeliveryChecked] = useState(true);

  // New review form state
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [showReviewForm, setShowReviewForm] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewTitle || !newReviewComment) return;
    onAddReview(product.id, newReviewTitle, newReviewComment, newReviewRating);
    setNewReviewTitle('');
    setNewReviewComment('');
    setShowReviewForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden my-auto border border-slate-200 max-h-[92vh] flex flex-col">
        {/* Header Modal Bar */}
        <div className="bg-slate-900 text-white px-6 py-3.5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 text-white font-bold text-xs px-2.5 py-1 rounded">
              ShopKart Assured
            </span>
            <span className="text-xs text-slate-400 font-medium">{product.category}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Visual Media Gallery & 3D Viewer Switcher */}
          <div className="space-y-4">
            {/* View Mode Tabs */}
            <div className="flex items-center justify-center gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
              <button
                onClick={() => setActiveTab('photos')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  activeTab === 'photos'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ImageIcon className="w-4 h-4" /> Photo Gallery
              </button>
              <button
                onClick={() => setActiveTab('3d')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                  activeTab === '3d'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Box className="w-4 h-4 text-amber-300" /> Interactive 3D Model
              </button>
            </div>

            {/* Display Area */}
            {activeTab === 'photos' ? (
              <div className="space-y-4">
                <div className="w-full h-80 bg-slate-50 rounded-2xl border border-slate-200 p-6 flex items-center justify-center relative overflow-hidden">
                  <img
                    src={selectedImage || product.images[0]}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain"
                  />
                  <button
                    onClick={() => onToggleWishlist(product.id)}
                    className="absolute top-3 right-3 p-2.5 rounded-full bg-white shadow-md text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>

                {/* Thumbnails */}
                {product.images.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImage(img)}
                        className={`w-16 h-16 rounded-xl border-2 p-1 bg-slate-50 flex items-center justify-center overflow-hidden transition-all ${
                          selectedImage === img ? 'border-blue-600 shadow-md' : 'border-slate-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="max-h-full max-w-full object-contain" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-96">
                <ThreeDProductViewer
                  modelType={product.modelType}
                  modelColor={product.modelColor}
                  title={`${product.brand} 3D Showcase`}
                  className="w-full h-full"
                />
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <button
                onClick={() => onAddToCart(product)}
                className="bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold py-3 rounded-xl uppercase tracking-wider text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <ShoppingCart className="w-4 h-4" /> Add to Cart
              </button>
              <button
                onClick={() => onBuyNow(product)}
                className="bg-orange-600 hover:bg-orange-500 text-white font-extrabold py-3 rounded-xl uppercase tracking-wider text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <Zap className="w-4 h-4 fill-white" /> Buy Now
              </button>
            </div>
          </div>

          {/* Right Column: Specifications, Price & Reviews */}
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">{product.brand}</p>
              <h1 className="text-xl font-black text-slate-900 leading-snug">{product.title}</h1>
              {product.subtitle && <p className="text-xs text-slate-500 font-medium mt-1">{product.subtitle}</p>}

              <div className="flex items-center gap-3 mt-3">
                <span className="bg-emerald-600 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  {product.rating} <Star className="w-3 h-3 fill-white" />
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {product.reviewCount.toLocaleString()} Ratings & Reviews
                </span>
                {product.isFlipkartAssured && (
                  <span className="text-xs font-black italic text-blue-600 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" /> Assured
                  </span>
                )}
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-slate-900">₹{product.price.toLocaleString()}</span>
                  <span className="text-sm text-slate-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="text-sm font-extrabold text-emerald-600">{product.discountPercentage}% OFF</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">Inclusive of all taxes + No Cost EMI available</p>
              </div>
            </div>

            {/* Pincode Delivery Check */}
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-600" /> Delivery & Stock Check
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={e => setPincode(e.target.value)}
                  placeholder="Enter 6-digit Pincode"
                  className="border border-slate-300 rounded-lg px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-600 w-44"
                />
                <button
                  onClick={() => setDeliveryChecked(true)}
                  className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  Check
                </button>
              </div>
              {deliveryChecked && (
                <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span>Free Express Delivery by Tomorrow • Cash on Delivery Available</span>
                </div>
              )}
            </div>

            {/* Specifications */}
            <div className="space-y-2 border-t border-slate-100 pt-4">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Key Specifications</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {product.specifications.map((spec, i) => (
                  <div key={i} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <span className="font-semibold text-slate-500 block">{spec.name}</span>
                    <span className="font-bold text-slate-800 block mt-0.5">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Reviews Section */}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-blue-600" /> Customer Ratings & Reviews
                </h4>
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  {showReviewForm ? 'Cancel' : '+ Rate Product'}
                </button>
              </div>

              {/* Review Input Form */}
              {showReviewForm && (
                <form onSubmit={handleSubmitReview} className="bg-blue-50/60 p-4 rounded-xl border border-blue-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-700">Rating:</span>
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReviewRating(star)}
                        className={`p-1 text-sm font-bold ${
                          star <= newReviewRating ? 'text-amber-500' : 'text-slate-300'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={newReviewTitle}
                    onChange={e => setNewReviewTitle(e.target.value)}
                    placeholder="Review Headline"
                    className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium bg-white"
                    required
                  />
                  <textarea
                    value={newReviewComment}
                    onChange={e => setNewReviewComment(e.target.value)}
                    placeholder="Write detailed customer feedback..."
                    className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium bg-white h-20"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Submit Review
                  </button>
                </form>
              )}

              {/* Review Cards */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {product.reviews.map(rev => (
                  <div key={rev.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="bg-emerald-600 text-white font-bold px-1.5 py-0.2 rounded text-[10px]">
                          {rev.rating} ★
                        </span>
                        <span className="font-bold text-slate-800">{rev.title}</span>
                      </div>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>
                    <p className="text-slate-600">{rev.comment}</p>
                    <p className="text-[10px] font-semibold text-slate-400">By {rev.userName} • Verified Buyer</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
