import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { Search, X, Tag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products, language, navigateTo } = useApp();
  const [query, setQuery] = useState('');

  if (!isSearchOpen) return null;

  const filteredProducts = query.trim()
    ? products.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.nameEn.toLowerCase().includes(q) ||
          p.nameHi.includes(q) ||
          p.shortDescEn.toLowerCase().includes(q) ||
          p.shortDescHi.includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
    : [];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative z-10 w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-100"
        >
          {/* Input Bar */}
          <div className="p-4 border-b border-slate-800 flex items-center gap-3 bg-slate-950/50">
            <Search className="w-5 h-5 text-emerald-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={getTranslation(language, 'searchProductsPlaceholder')}
              className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm md:text-base outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setIsSearchOpen(false)}
              className="px-2.5 py-1 rounded-lg bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-700"
            >
              ESC
            </button>
          </div>

          {/* Results Container */}
          <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3">
            {!query.trim() ? (
              <div className="py-8 text-center text-slate-500 text-sm">
                <p className="mb-2 font-medium">
                  {language === 'hi' ? 'लोकप्रिय खोज सुझाव:' : 'Popular Search Tags:'}
                </p>
                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  {['Shilajit Gold', 'KSM-66 Ashwagandha', 'Hair Serum', 'Beard Oil', 'Stamina', 'Testosterone'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700/60 text-xs text-slate-300 hover:border-emerald-500 hover:text-emerald-400 transition"
                    >
                      <Tag className="w-3 h-3 inline mr-1" />
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-12 text-center text-slate-400">
                <p>{language === 'hi' ? 'कोई परिणाम नहीं मिला।' : 'No matching wellness products found.'}</p>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    setIsSearchOpen(false);
                    navigateTo('product-detail', { id: product.id });
                  }}
                  className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/40 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 transition cursor-pointer group"
                >
                  <img
                    src={product.images[0]}
                    alt={product.nameEn}
                    className="w-14 h-14 rounded-lg object-cover bg-slate-950 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-white group-hover:text-emerald-400 transition line-clamp-1">
                      {language === 'hi' ? product.nameHi : product.nameEn}
                    </h4>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                      {language === 'hi' ? product.shortDescHi : product.shortDescEn}
                    </p>
                    <p className="text-xs font-bold text-emerald-400 mt-1">₹{product.price}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition shrink-0" />
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
