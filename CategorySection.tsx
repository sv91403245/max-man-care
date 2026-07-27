import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { Grid, ArrowRight } from 'lucide-react';

export const CategorySection: React.FC = () => {
  const { categories, language, navigateTo } = useApp();

  return (
    <section className="py-20 bg-slate-900 border-y border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Grid className="w-3.5 h-3.5" />
            <span>{getTranslation(language, 'categories')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
            {language === 'hi' ? 'स्वास्थ्य और जीवन शक्ति की श्रेणियां' : 'Targeted Men Wellness Solutions'}
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => navigateTo('products', { category: category.slug })}
              className="group relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-emerald-500/50 shadow-2xl transition-all duration-300 cursor-pointer h-80 flex flex-col justify-end p-6"
            >
              {/* Image background */}
              <img
                src={category.image}
                alt={language === 'hi' ? category.nameHi : category.nameEn}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

              {/* Text overlay */}
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase bg-emerald-950/80 border border-emerald-500/30 px-2.5 py-1 rounded-full inline-block">
                  {category.productCount || 3} PRODUCTS
                </span>

                <h3 className="text-xl font-extrabold text-white group-hover:text-emerald-400 transition">
                  {language === 'hi' ? category.nameHi : category.nameEn}
                </h3>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {language === 'hi' ? category.descHi : category.descEn}
                </p>

                <div className="pt-2 flex items-center text-xs font-bold text-emerald-400 gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore Category</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
