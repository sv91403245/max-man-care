import React from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../lib/translations';
import { ShieldCheck, Award, Heart, CheckCircle2, FlaskConical, Stethoscope } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { language } = useApp();

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{getTranslation(language, 'about')}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {language === 'hi'
              ? 'पुरुषों के स्वास्थ्य और जीवन शक्ति में नई क्रांति'
              : 'Empowering Modern Men With Science-Backed Ayurvedic Science'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            MaxMan Care was founded with a singular purpose: to replace unsafe chemical shortcuts with pure, high-grade Ayurvedic formulations co-developed by medical physicians and Ayurvedic masters.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-900 border border-slate-800 p-8 rounded-3xl">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Our High-Altitude Sourcing Standards</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              From 18,000+ feet high Himalayan peaks for pure Shilajit resin to root-only KSM-66 Ashwagandha extracts, we never compromise on potency or raw ingredient grade. Every batch undergoes ancient Shodhana purification and rigorous ISO-certified lab verification.
            </p>
            <ul className="space-y-2 text-xs text-slate-300 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero Heavy Metals or Synthetic Additives</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Ayush & GMP Certified Manufacturing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Doctor Recommended Dosages</span>
              </li>
            </ul>
          </div>

          <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-950">
            <img
              src="https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80"
              alt="Himalayan Sourcing"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <FlaskConical className="w-8 h-8 text-emerald-400" />
            <h3 className="font-bold text-white text-base">Pure Extraction</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Cold-pressed and traditional decoction techniques ensure all active Fulvic acids, Withanolides, and essential bio-compounds remain 100% intact.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <Stethoscope className="w-8 h-8 text-emerald-400" />
            <h3 className="font-bold text-white text-base">Medical R&D</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every formula is clinically researched to maximize bio-availability, ensuring quick absorption and zero stomach upset.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <Award className="w-8 h-8 text-emerald-400" />
            <h3 className="font-bold text-white text-base">Customer Trust</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Over 50,000 satisfied Indian men trust MaxMan Care daily for stamina, hair growth, gym power, and stress relief.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
