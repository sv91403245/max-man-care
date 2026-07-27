import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../lib/translations';
import { Star, ShieldCheck, Truck, Lock, CheckCircle2, ShoppingBag, ArrowLeft, Plus, Minus } from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const { products, reviews, language, viewParams, addToCart, setBuyNowProduct, saveReview, navigateTo } = useApp();

  const productId = viewParams.id || products[0]?.id;
  const product = products.find((p) => p.id === productId) || products[0];

  const [selectedImg, setSelectedImg] = useState(0);
  const [activeTab, setActiveTab] = useState<'benefits' | 'ingredients' | 'directions' | 'warnings' | 'desc'>('benefits');
  const [quantity, setQuantity] = useState(1);

  // New review form state
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  if (!product) return null;

  const productReviews = reviews.filter((r) => r.productId === product.id || !r.productId);
  const relatedProducts = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText || !newReviewName) return;
    saveReview({
      customerName: newReviewName,
      rating: newReviewRating,
      reviewEn: newReviewText,
      reviewHi: newReviewText,
      productId: product.id,
      verified: true
    });
    setNewReviewText('');
    setNewReviewName('');
  };

  return (
    <div className="py-12 bg-slate-950 min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back Button */}
        <button
          onClick={() => navigateTo('products')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{getTranslation(language, 'products')}</span>
        </button>

        {/* Top Product Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-900 border border-slate-800">
              <img
                src={product.images[selectedImg] || product.images[0]}
                alt={product.nameEn}
                className="w-full h-full object-cover object-center"
              />
              {product.discount > 0 && (
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-rose-600 text-white font-black text-xs">
                  {product.discount}% OFF
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImg(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition shrink-0 cursor-pointer ${
                      selectedImg === idx ? 'border-emerald-400' : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Actions */}
          <div className="space-y-6">
            
            {/* Title & Category */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-emerald-400 bg-emerald-950 border border-emerald-500/30 px-3 py-1 rounded-full">
                {product.category.replace('-', ' ')}
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight">
                {language === 'hi' ? product.nameHi : product.nameEn}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="text-sm font-bold ml-1 text-white">{product.rating}</span>
                </div>
                <span className="text-slate-500 text-xs">|</span>
                <span className="text-xs text-slate-400 font-semibold">{product.reviewCount} Verified Buyer Reviews</span>
                <span className="text-slate-500 text-xs">|</span>
                <span className="text-xs text-emerald-400 font-bold">{getTranslation(language, 'inStock')} ({product.stock})</span>
              </div>
            </div>

            {/* Pricing */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-black text-emerald-400">₹{product.price}</span>
                  <span className="text-sm text-slate-500 line-through">₹{product.oldPrice}</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">Inclusive of all taxes & Free Express Shipping</p>
              </div>

              {/* SKU */}
              <div className="text-right text-[11px] text-slate-400">
                <span>SKU: {product.sku}</span>
              </div>
            </div>

            {/* Short Desc */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {language === 'hi' ? product.shortDescHi : product.shortDescEn}
            </p>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 pt-2">
              <span className="text-xs font-bold text-slate-300">{getTranslation(language, 'quantity')}:</span>
              <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-bold text-white w-6 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <button
                onClick={() => addToCart(product, quantity)}
                className="py-4 px-6 rounded-2xl bg-slate-900 border border-slate-700 hover:border-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-emerald-400" />
                <span>{getTranslation(language, 'addToCart')}</span>
              </button>

              <button
                onClick={() => setBuyNowProduct(product)}
                className="py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition cursor-pointer shadow-xl shadow-emerald-950/80"
              >
                {getTranslation(language, 'buyNow')}
              </button>
            </div>

            {/* Assurance Badges */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-900 text-[11px] text-slate-400 text-center">
              <div className="p-2 rounded-xl bg-slate-900/50 flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-emerald-400" />
                <span>Free Express Shipping</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/50 flex flex-col items-center gap-1">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>Discreet Packaging</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/50 flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Ayush Certified</span>
              </div>
            </div>

          </div>

        </div>

        {/* Tabbed Info Section */}
        <div className="space-y-6 pt-10 border-t border-slate-900">
          <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-2">
            {[
              { id: 'benefits', label: getTranslation(language, 'benefits') },
              { id: 'ingredients', label: getTranslation(language, 'ingredients') },
              { id: 'directions', label: getTranslation(language, 'directions') },
              { id: 'warnings', label: getTranslation(language, 'warnings') },
              { id: 'desc', label: 'Full Description' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed">
            {activeTab === 'benefits' && (
              <ul className="space-y-2">
                {(language === 'hi' ? product.benefitsHi : product.benefitsEn).map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {activeTab === 'ingredients' && (
              <div className="flex flex-wrap gap-2">
                {(language === 'hi' ? product.ingredientsHi : product.ingredientsEn).map((ing, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 font-mono text-emerald-300">
                    {ing}
                  </span>
                ))}
              </div>
            )}

            {activeTab === 'directions' && (
              <p>{language === 'hi' ? product.directionsHi : product.directionsEn}</p>
            )}

            {activeTab === 'warnings' && (
              <p className="text-rose-300">{language === 'hi' ? product.warningsHi : product.warningsEn}</p>
            )}

            {activeTab === 'desc' && (
              <p>{language === 'hi' ? product.fullDescHi : product.fullDescEn}</p>
            )}
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="space-y-8 pt-10 border-t border-slate-900">
          <h3 className="text-xl font-bold text-white">{getTranslation(language, 'reviewsCount')} ({productReviews.length})</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Existing Reviews */}
            <div className="space-y-4">
              {productReviews.map((rev) => (
                <div key={rev.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">{rev.customerName}</span>
                    <span className="text-slate-500">{rev.date}</span>
                  </div>
                  <div className="flex items-center text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 italic">"{language === 'hi' ? rev.reviewHi : rev.reviewEn}"</p>
                </div>
              ))}
            </div>

            {/* Add Review Form */}
            <form onSubmit={handleAddReview} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
              <h4 className="font-bold text-white text-sm">{getTranslation(language, 'writeReview')}</h4>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  placeholder="e.g. Vikram S."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Rating</label>
                <select
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none cursor-pointer"
                >
                  <option value={5}>5 Stars - Excellent</option>
                  <option value={4}>4 Stars - Good</option>
                  <option value={3}>3 Stars - Average</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Review</label>
                <textarea
                  required
                  rows={3}
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Share your experience with this supplement..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6 pt-10 border-t border-slate-900">
            <h3 className="text-xl font-bold text-white">{getTranslation(language, 'relatedProducts')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => navigateTo('product-detail', { id: rel.id })}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition cursor-pointer space-y-3"
                >
                  <img src={rel.images[0]} alt={rel.nameEn} className="w-full h-40 object-cover rounded-xl bg-slate-950" />
                  <h4 className="font-bold text-sm text-white line-clamp-1">{language === 'hi' ? rel.nameHi : rel.nameEn}</h4>
                  <p className="text-xs font-extrabold text-emerald-400">₹{rel.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
