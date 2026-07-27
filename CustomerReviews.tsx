import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { Star, CheckCircle, MessageSquareQuote } from 'lucide-react';

export const CustomerReviews: React.FC = () => {
  const { reviews, language } = useApp();

  return (
    <section className="py-20 bg-slate-900 border-y border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>{getTranslation(language, 'customerReviews')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
            {language === 'hi' ? 'हमारे असली ग्राहकों के अनुभव' : 'Real Men. Real Experiences.'}
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-8 rounded-3xl bg-slate-950 border border-slate-800/80 flex flex-col justify-between space-y-6 shadow-xl"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                  "{language === 'hi' ? rev.reviewHi : rev.reviewEn}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <img
                  src={rev.photo}
                  alt={rev.customerName}
                  className="w-11 h-11 rounded-full object-cover bg-slate-900 shrink-0 border border-slate-700"
                />
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-sm text-white">
                    <span>{rev.customerName}</span>
                    {rev.verified && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium">{rev.date} • Verified Buyer</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
