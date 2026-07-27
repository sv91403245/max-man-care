import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../lib/translations';
import { Search, Filter, Star, ShoppingBag, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export const ProductsView: React.FC = () => {
  const { products, categories, language, viewParams, addToCart, setBuyNowProduct, navigateTo } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(viewParams.category || 'all');
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [sortBy, setSortBy] = useState<'popular' | 'low-high' | 'high-low' | 'newest'>('popular');

  // Filter logic
  let filtered = products.filter((p) => p.status === 'published');

  if (selectedCategory !== 'all') {
    filtered = filtered.filter((p) => p.category === selectedCategory);
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.nameEn.toLowerCase().includes(q) ||
        p.nameHi.includes(q) ||
        p.shortDescEn.toLowerCase().includes(q) ||
        p.shortDescHi.includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  filtered = filtered.filter((p) => p.price <= maxPrice);

  // Sorting
  if (sortBy === 'low-high') filtered.sort((a, b) => a.price - b.price);
  if (sortBy === 'high-low') filtered.sort((a, b) => b.price - a.price);
  if (sortBy === 'newest') filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  if (sortBy === 'popular') filtered.sort((a, b) => b.reviewCount - a.reviewCount);

  return (
    <div className="py-12 bg-slate-950 min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Page Title */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            {getTranslation(language, 'products')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            {language === 'hi' ? '100% आयुर्वेदिक एवं आयुष प्रमाणित पुरुषों के वैलनेस उत्पाद' : 'Browse doctor-formulated men wellness formulations and pure Himalayan extracts.'}
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={getTranslation(language, 'searchProductsPlaceholder')}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-500"
            />
          </div>

          {/* Category Dropdown */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200 outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="all">{getTranslation(language, 'allCategories')}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {language === 'hi' ? c.nameHi : c.nameEn}
                </option>
              ))}
            </select>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200 outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="popular">{getTranslation(language, 'popular')}</option>
              <option value="low-high">{getTranslation(language, 'priceLowHigh')}</option>
              <option value="high-low">{getTranslation(language, 'priceHighLow')}</option>
              <option value="newest">{getTranslation(language, 'newest')}</option>
            </select>

            {/* Price Filter Slider */}
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
              <span className="text-slate-400">Max ₹{maxPrice}</span>
              <input
                type="range"
                min="300"
                max="2500"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-24 accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>

        </div>

        {/* Product Cards Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center text-slate-400 space-y-4">
            <p className="text-base font-semibold">
              {language === 'hi' ? 'कोई उत्पाद नहीं मिला' : 'No products matched your filters.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setMaxPrice(2000);
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-white hover:bg-slate-700"
            >
              {getTranslation(language, 'clearFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="group relative rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div
                  onClick={() => navigateTo('product-detail', { id: product.id })}
                  className="relative aspect-square overflow-hidden bg-slate-950 cursor-pointer"
                >
                  <img
                    src={product.images[0]}
                    alt={language === 'hi' ? product.nameHi : product.nameEn}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.discount > 0 && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-rose-600 text-white font-black text-[11px] shadow-lg">
                      {product.discount}% OFF
                    </div>
                  )}
                  {product.isBestSeller && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 font-black text-[10px] uppercase tracking-wider shadow-lg">
                      BEST SELLER
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span className="text-xs font-bold ml-1 text-slate-200">{product.rating}</span>
                      </div>
                      <span className="text-slate-500 text-xs">({product.reviewCount} reviews)</span>
                    </div>

                    <h3
                      onClick={() => navigateTo('product-detail', { id: product.id })}
                      className="text-base font-bold text-white group-hover:text-emerald-400 transition cursor-pointer line-clamp-2"
                    >
                      {language === 'hi' ? product.nameHi : product.nameEn}
                    </h3>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {language === 'hi' ? product.shortDescHi : product.shortDescEn}
                    </p>
                  </div>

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
        )}

      </div>
    </div>
  );
};
