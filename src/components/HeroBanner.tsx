import React, { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Zap, ShieldCheck, Box, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { ThreeDProductViewer } from './ThreeDProductViewer';

interface HeroBannerProps {
  products: Product[];
  aiInsight?: string;
  onSelectProduct: (p: Product) => void;
  onOpenAIAssistant: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  products,
  aiInsight,
  onSelectProduct,
  onOpenAIAssistant
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroBanners = [
    {
      title: 'BIG BILLION DAYS SALE IS LIVE',
      subtitle: 'Up to 80% Off Electronics, Laptops & Smartphones + Extra Bank EMI Discounts',
      tag: 'India’s Biggest Shopping Festival',
      color: 'from-blue-700 via-indigo-900 to-slate-900',
      highlightProductId: 'prod-1'
    },
    {
      title: 'Experience Flagship Tech in 3D',
      subtitle: 'Interactive 360° product models powered by WebGL & AI recommendations',
      tag: 'ShopKart 3D Innovation',
      color: 'from-slate-900 via-purple-950 to-blue-950',
      highlightProductId: 'prod-2'
    }
  ];

  const currentBanner = heroBanners[currentSlide];
  const featuredProduct = products.find(p => p.id === currentBanner.highlightProductId) || products[0];

  return (
    <div className="space-y-4">
      {/* Primary Hero Section */}
      <div className={`relative bg-gradient-to-r ${currentBanner.color} text-white rounded-3xl overflow-hidden shadow-2xl border border-slate-800`}>
        <div className="max-w-7xl mx-auto p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Text & Offer Info */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="bg-amber-400 text-slate-900 font-extrabold text-[11px] px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">
                {currentBanner.tag}
              </span>
              <span className="text-xs text-blue-200 font-bold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> ShopKart Assured
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black italic leading-tight tracking-tight">
              {currentBanner.title}
            </h1>

            <p className="text-sm text-slate-300 font-medium max-w-lg">
              {currentBanner.subtitle}
            </p>

            {/* Price & Action Button */}
            {featuredProduct && (
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20">
                  <span className="text-[10px] text-slate-300 uppercase font-bold block">Featured Flagship</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-black text-amber-300">₹{featuredProduct.price.toLocaleString()}</span>
                    <span className="text-xs text-slate-400 line-through">₹{featuredProduct.originalPrice.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectProduct(featuredProduct)}
                  className="bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-xl flex items-center gap-2 transition-all hover:scale-105"
                >
                  <Zap className="w-4 h-4 fill-slate-900" /> View Deal & 3D Model
                </button>
              </div>
            )}
          </div>

          {/* Interactive 3D Model Preview Widget right on Hero */}
          <div className="lg:col-span-5 h-[320px]">
            {featuredProduct && (
              <ThreeDProductViewer
                modelType={featuredProduct.modelType}
                modelColor={featuredProduct.modelColor}
                title={`${featuredProduct.brand} 360° Live Model`}
                className="w-full h-full shadow-2xl border-2 border-amber-400/30"
              />
            )}
          </div>
        </div>

        {/* Carousel Slide Indicators */}
        <div className="absolute bottom-4 left-6 flex items-center gap-2">
          {heroBanners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                currentSlide === idx ? 'w-8 bg-amber-400' : 'w-2 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* AI Smart Insight Bar */}
      {aiInsight && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 p-4 rounded-2xl flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-400 text-slate-900 rounded-xl font-black shrink-0">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[11px] font-black text-amber-900 uppercase tracking-wider block">
                ShopBot AI Daily Insight
              </span>
              <p className="text-xs text-slate-700 font-semibold">{aiInsight}</p>
            </div>
          </div>

          <button
            onClick={onOpenAIAssistant}
            className="hidden sm:flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold px-4 py-2 rounded-xl text-xs uppercase tracking-wider shrink-0 transition-colors"
          >
            Ask AI Assistant <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
