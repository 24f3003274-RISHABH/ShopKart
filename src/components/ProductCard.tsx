import React from 'react';
import { Star, Heart, ShoppingCart, Zap, ShieldCheck, Box } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (p: Product) => void;
  onSelectProduct: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct
}) => {
  return (
    <div className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative">
      {/* Top Floating Badges */}
      <div className="absolute top-2 left-2 right-2 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex flex-col gap-1 items-start">
          {product.isDealOfDay && (
            <span className="bg-rose-600 text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
              Deal of the Day
            </span>
          )}
          <span className="bg-slate-900/90 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded backdrop-blur-sm flex items-center gap-1">
            <Box className="w-3 h-3" /> 3D Model
          </span>
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={e => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className="pointer-events-auto p-2 rounded-full bg-white/90 hover:bg-white shadow-md text-slate-400 hover:text-rose-500 transition-colors"
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Image Container */}
      <div
        onClick={() => onSelectProduct(product)}
        className="cursor-pointer relative w-full h-52 bg-slate-50 p-4 flex items-center justify-center overflow-hidden"
      >
        <img
          src={product.images[0]}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>

      {/* Content Area */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div onClick={() => onSelectProduct(product)} className="cursor-pointer space-y-1">
          {/* Brand & Assured */}
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>{product.brand}</span>
            {product.isFlipkartAssured && (
              <span className="text-blue-600 font-bold italic text-[11px] flex items-center gap-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" /> Assured
              </span>
            )}
          </div>

          {/* Product Title */}
          <h3 className="font-bold text-slate-800 text-sm line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
            {product.title}
          </h3>

          {/* Rating Badge */}
          <div className="flex items-center gap-2 pt-1">
            <span className="bg-emerald-600 text-white text-[11px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
              {product.rating} <Star className="w-3 h-3 fill-white" />
            </span>
            <span className="text-xs text-slate-500 font-medium">({product.reviewCount.toLocaleString()})</span>
          </div>

          {/* Price Tag */}
          <div className="flex items-baseline gap-2 pt-2">
            <span className="text-lg font-black text-slate-900">₹{product.price.toLocaleString()}</span>
            <span className="text-xs text-slate-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
            <span className="text-xs font-extrabold text-emerald-600">{product.discountPercentage}% off</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 mt-2 border-t border-slate-100">
          <button
            onClick={() => onAddToCart(product)}
            className="w-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold py-2 rounded-lg text-xs uppercase tracking-wide flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <ShoppingCart className="w-4 h-4" /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
