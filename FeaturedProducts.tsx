import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { Star, ShoppingBag, Zap, ShieldCheck } from 'lucide-react';

export const FeaturedProducts: React.FC = () => {
  const { products, language, addToCart, setBuyNowProduct, navigateTo } = useApp();

  const featuredList = products.filter((p) => p.status === 'published');

  return (
    <section className="py-20 bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>{getTranslation(language, 'featuredProducts')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              {language === 'hi' ? 'आयुर्वेदिक एवं वैज्ञानिक रूप से प्रामाणिक उत्पाद' : 'Doctor-Formulated Formulations'}
            </h2>
          </div>

          <button
            onClick={() => navigateTo('products')}
            className="text-sm font-bold text-emerald-400 hover:text-emerald-300 underline underline-offset-4 flex items-center gap-1 cursor-pointer"
          >
            {getTranslation(language, 'exploreAll')} →
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredList.map((product) => (
            <div
              key={product.id}
              className="group relative rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Image & Badges */}
              <div
                onClick={() => navigateTo('product-detail', { id: product.id })}
                className="relative aspect-square overflow-hidden bg-slate-950 cursor-pointer"
              >
                <img
                  src={product.images[0]}
                  alt={language === 'hi' ? product.nameHi : product.nameEn}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rose-600 text-white font-black text-[11px] shadow-lg">
                    {product.discount}% OFF
                  </div>
                )}

                {/* Top Badge (Best Seller / Featured) */}
                {product.isBestSeller && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 font-black text-[10px] uppercase tracking-wider shadow-lg">
                    BEST SELLER
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="text-xs font-bold ml-1 text-slate-200">{product.rating}</span>
                    </div>
                    <span className="text-slate-500 text-xs">({product.reviewCount} reviews)</span>
                  </div>

                  {/* Title */}
                  <h3
                    onClick={() => navigateTo('product-detail', { id: product.id })}
                    className="text-base font-bold text-white group-hover:text-emerald-400 transition cursor-pointer line-clamp-2"
                  >
                    {language === 'hi' ? product.nameHi : product.nameEn}
                  </h3>

                  {/* Short Desc */}
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {language === 'hi' ? product.shortDescHi : product.shortDescEn}
                  </p>
                </div>

                {/* Price & Action Buttons */}
                <div className="pt-3 border-t border-slate-800/80 space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-extrabold text-emerald-400">₹{product.price}</span>
                    <span className="text-xs text-slate-500 line-through">₹{product.oldPrice}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => addToCart(product)}
                      className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{getTranslation(language, 'addToCart')}</span>
                    </button>

                    <button
                      onClick={() => setBuyNowProduct(product)}
                      className="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition cursor-pointer"
                    >
                      {getTranslation(language, 'buyNow')}
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
