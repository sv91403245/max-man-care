import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { Mail, CheckCircle2 } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const { language, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    showToast(language === 'hi' ? 'सब्सक्राइब करने के लिए धन्यवाद! कूपन कोड: MAX20' : 'Thank you for subscribing! Discount code: MAX20');
    setEmail('');
  };

  return (
    <section className="py-16 bg-gradient-to-br from-slate-950 via-emerald-950/40 to-slate-950 border-t border-slate-800 text-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
          <Mail className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {getTranslation(language, 'newsletterTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            {getTranslation(language, 'newsletterSub')}
          </p>
        </div>

        {subscribed ? (
          <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-sm font-semibold max-w-md mx-auto flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>You are subscribed! Check code: <strong className="text-white">MAX20</strong></span>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={getTranslation(language, 'enterEmail')}
              className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs outline-none focus:border-emerald-500 transition"
            />
            <button
              type="submit"
              className="py-3 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 transition cursor-pointer"
            >
              {getTranslation(language, 'subscribe')}
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
