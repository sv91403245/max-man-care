import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../lib/translations';

export const PolicyView: React.FC = () => {
  const { language, viewParams } = useApp();
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'shipping' | 'returns' | 'disclaimer'>(
    (viewParams.tab as any) || 'privacy'
  );

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          {[
            { id: 'privacy', label: getTranslation(language, 'privacyPolicy') },
            { id: 'terms', label: getTranslation(language, 'termsConditions') },
            { id: 'shipping', label: getTranslation(language, 'shippingPolicy') },
            { id: 'returns', label: getTranslation(language, 'returnPolicy') },
            { id: 'disclaimer', label: getTranslation(language, 'disclaimer') },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === t.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Policy Content */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed space-y-4">
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Privacy Policy</h2>
              <p>At MaxMan Care, protecting your personal and health privacy is our highest priority. We strictly guarantee that all order packages are 100% discreetly wrapped with no product or category information visible externally.</p>
              <p>We do not sell, rent, or trade customer contact details, phone numbers, or mailing addresses to third-party data brokers.</p>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Terms & Conditions</h2>
              <p>By accessing or placing an order on MaxMan Care, you agree to comply with our online retail terms and conditions. All products offered on this platform are dietary supplements and wellness products intended for adult men aged 18+.</p>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Shipping & Delivery Policy</h2>
              <p>We provide Free Express Delivery on all orders across India. Orders are dispatched within 24 hours of confirmation and delivered in 3-5 business days via premium logistics partners (Bluedart, Delhivery, Expressbees).</p>
              <p>Cash on Delivery (COD) is available on 25,000+ PIN codes with zero additional handling charges.</p>
            </div>
          )}

          {activeTab === 'returns' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Refund & Return Policy</h2>
              <p>We offer a hassle-free 7-day replacement guarantee if your product arrives damaged, unsealed, or defective. Please contact support@maxmancare.com with your order tracking number and unboxing video.</p>
            </div>
          )}

          {activeTab === 'disclaimer' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">Medical Disclaimer</h2>
              <p>The statements and products on this website have not been evaluated by the Food and Drug Administration to diagnose, treat, cure, or prevent any disease. Results may vary from individual to individual based on metabolic factors and lifestyle habits. Always consult a qualified healthcare practitioner before starting any supplement regime.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
