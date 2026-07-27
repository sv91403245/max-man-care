import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { Phone, Mail, MapPin, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, settings, navigateTo } = useApp();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-slate-950 text-base">
                M
              </div>
              <span className="text-xl font-extrabold text-white">
                MaxMan <span className="text-emerald-400">Care</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'hi' ? settings.footerTextHi : settings.footerTextEn}
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Ayush Certified • 100% Herbal • Doctor Approved</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {getTranslation(language, 'quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigateTo('home')} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'home')}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('products')} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'products')}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('categories')} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'categories')}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'about')}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'contact')}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('faq')} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'faq')}
                </button>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {getTranslation(language, 'policies')}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigateTo('policies', { tab: 'privacy' })} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'privacyPolicy')}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('policies', { tab: 'terms' })} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'termsConditions')}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('policies', { tab: 'shipping' })} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'shippingPolicy')}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('policies', { tab: 'returns' })} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'returnPolicy')}
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('policies', { tab: 'disclaimer' })} className="hover:text-emerald-400 transition">
                  {getTranslation(language, 'disclaimer')}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              {getTranslation(language, 'contactInfo')}
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-white transition">
                  {settings.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition">
                  {settings.email}
                </a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </p>
              <div className="pt-2">
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900 transition font-semibold"
                >
                  <span>WhatsApp Doctor Support</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>{getTranslation(language, 'copyright')}</p>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Crafted for Peak Male Performance with</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
          </div>
        </div>

      </div>
    </footer>
  );
};
