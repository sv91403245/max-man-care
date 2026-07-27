import React from 'react';
import { useApp } from '../../context/AppContext';
import { Languages } from 'lucide-react';

export const LanguageSwitch: React.FC = () => {
  const { language, setLanguage } = useApp();

  return (
    <button
      onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border border-emerald-500/30 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/60 hover:border-emerald-400 cursor-pointer"
      title="Switch Language / भाषा बदलें"
    >
      <Languages className="w-3.5 h-3.5 text-emerald-400" />
      <span>{language === 'en' ? 'हिंदी' : 'English'}</span>
    </button>
  );
};
