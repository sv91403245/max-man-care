import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { LanguageSwitch } from './LanguageSwitch';
import {
  Search, ShoppingBag, Moon, Sun, ShieldCheck, Menu, X, UserCheck
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    language, darkMode, setDarkMode, cart, setIsCartOpen, setIsSearchOpen,
    currentView, navigateTo, isAdmin
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { key: 'home', label: getTranslation(language, 'home'), view: 'home' },
    { key: 'products', label: getTranslation(language, 'products'), view: 'products' },
    { key: 'categories', label: getTranslation(language, 'categories'), view: 'categories' },
    { key: 'about', label: getTranslation(language, 'about'), view: 'about' },
    { key: 'contact', label: getTranslation(language, 'contact'), view: 'contact' },
    { key: 'faq', label: getTranslation(language, 'faq'), view: 'faq' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/85 border-b border-slate-800/80 transition-all duration-300">
      {/* Top Micro Announcement Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border-b border-emerald-900/30 px-4 py-1.5 text-center text-xs font-medium text-emerald-300 flex items-center justify-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span>
          {language === 'hi'
            ? '100% आयुर्वेदिक • मुफ़्त एक्सप्रेस डिलीवरी • प्राइवेट पैकिंग'
            : '100% Ayush Certified • Free Express Delivery Across India • 100% Discreet Packaging'}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo */}
          <div
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-950/50 group-hover:scale-105 transition">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-black text-emerald-400 text-lg">
                M
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-extrabold tracking-tight text-white group-hover:text-emerald-400 transition">
                MaxMan <span className="text-emerald-400">Care</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold -mt-1">
                Men Wellness
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => navigateTo(link.view)}
                className={`text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  currentView === link.view
                    ? 'text-emerald-400 font-bold border-b-2 border-emerald-400 py-1'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Language Toggle */}
            <LanguageSwitch />

            {/* Live Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition cursor-pointer"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition cursor-pointer"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-400" />}
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition cursor-pointer"
              title="View Cart"
            >
              <ShoppingBag className="w-5 h-5 text-emerald-400" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 text-slate-950 font-black text-[10px] rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Entrance */}
            <button
              onClick={() => navigateTo('admin')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                currentView === 'admin'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                  : 'bg-slate-800/80 text-slate-200 border-slate-700 hover:border-emerald-500/50 hover:text-emerald-400'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{getTranslation(language, 'adminPanel')}</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950/95 p-5 space-y-3">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => {
                  navigateTo(link.view);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-xl text-xs font-semibold text-left transition ${
                  currentView === link.view
                    ? 'bg-emerald-950/80 text-emerald-400 font-bold border border-emerald-500/30'
                    : 'bg-slate-900 text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              navigateTo('admin');
              setMobileMenuOpen(false);
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2"
          >
            <UserCheck className="w-4 h-4" />
            <span>{getTranslation(language, 'adminPanel')}</span>
          </button>
        </div>
      )}
    </header>
  );
};
