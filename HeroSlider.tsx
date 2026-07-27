import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { ChevronLeft, ChevronRight, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const HeroSlider: React.FC = () => {
  const { banners, language, navigateTo } = useApp();
  const [current, setCurrent] = useState(0);

  const activeBanners = (banners || []).filter((b) => b && b.status === 'active');

  useEffect(() => {
    if (!activeBanners.length) return;
    if (current >= activeBanners.length) {
      setCurrent(0);
    }
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeBanners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [activeBanners.length, current]);

  if (!activeBanners.length) return null;

  const banner = activeBanners[current] || activeBanners[0];
  if (!banner) return null;

  const desktopImg = banner.desktopImage || 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=1600&q=80';
  const titleText = language === 'hi' ? (banner.titleHi || banner.titleEn) : (banner.titleEn || banner.titleHi);
  const subtitleText = language === 'hi' ? (banner.subtitleHi || banner.subtitleEn) : (banner.subtitleEn || banner.subtitleHi);
  const buttonText = language === 'hi' ? (banner.buttonTextHi || banner.buttonTextEn) : (banner.buttonTextEn || banner.buttonTextHi);

  return (
    <div className="relative w-full min-h-[500px] lg:min-h-[620px] bg-slate-950 overflow-hidden flex items-center">
      {/* Background Image with Gradient Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={banner.id || 'banner-active'}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-0"
        >
          <img
            src={desktopImg}
            alt={titleText || 'Banner'}
            className="w-full h-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="max-w-2xl space-y-6">
          
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold tracking-wide shadow-xl backdrop-blur-md"
          >
            <Zap className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
            <span>{getTranslation(language, 'heroTag')}</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            key={`title-${banner.id || 'banner'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]"
          >
            {titleText}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            key={`sub-${banner.id || 'banner'}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed"
          >
            {subtitleText}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="pt-2 flex flex-wrap gap-4 items-center"
          >
            <button
              onClick={() => navigateTo('products')}
              className="px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm tracking-wide shadow-2xl shadow-emerald-950/80 flex items-center gap-2.5 transition cursor-pointer transform hover:-translate-y-0.5"
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigateTo('about')}
              className="px-6 py-4 rounded-2xl bg-slate-900/80 border border-slate-700/80 hover:border-emerald-500/50 text-slate-200 font-bold text-sm transition cursor-pointer backdrop-blur-md"
            >
              {getTranslation(language, 'about')}
            </button>
          </motion.div>

          {/* Trust Highlights */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-wrap gap-6 text-xs font-semibold text-slate-400">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              100% Ayush Certified
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Free COD Shipping
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              100% Discreet Packaging
            </span>
          </div>

        </div>
      </div>

      {/* Navigation Arrows */}
      {activeBanners.length > 1 && (
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
          <button
            onClick={() => setCurrent((prev) => (prev === 0 ? activeBanners.length - 1 : prev - 1))}
            className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrent((prev) => (prev + 1) % activeBanners.length)}
            className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
