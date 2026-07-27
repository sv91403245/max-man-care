import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { Tag, Sparkles } from 'lucide-react';

export const OfferBanner: React.FC = () => {
  const { language, navigateTo } = useApp();

  return (
    <div className="w-full bg-gradient-to-r from-emerald-900 via-teal-950 to-slate-900 text-slate-100 border-y border-emerald-800/40 py-3.5 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0 animate-bounce" />
          <p className="text-xs sm:text-sm font-semibold tracking-wide">
            {getTranslation(language, 'offerBannerTitle')}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-bold tracking-wider">
            <Tag className="w-3.5 h-3.5" />
            <span>{getTranslation(language, 'offerCode')}</span>
          </div>

          <button
            onClick={() => navigateTo('products')}
            className="text-xs font-bold text-white underline underline-offset-4 hover:text-emerald-300 transition"
          >
            {getTranslation(language, 'shopNow')} →
          </button>
        </div>
      </div>
    </div>
  );
};
