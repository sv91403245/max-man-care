import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { ShieldCheck, Award, Truck, Lock, FlaskConical, Stethoscope } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const { language } = useApp();

  const benefits = [
    {
      icon: FlaskConical,
      titleEn: '100% Pure & Ayush Certified',
      titleHi: '100% शुद्ध और आयुष प्रमाणित',
      descEn: 'Formulated using ancient Shodhana purification and high-grade Himalayan herbs.',
      descHi: 'प्राचीन शोधन विधि और प्रामाणिक जड़ी-बूटियों से निर्मित।'
    },
    {
      icon: Stethoscope,
      titleEn: 'Doctor Approved Formulas',
      titleHi: 'डॉक्टरों द्वारा प्रमाणित फॉर्मूले',
      descEn: 'Co-developed with Ayurvedic physicians and wellness nutritionists.',
      descHi: 'आयुर्वेदिक डॉक्टरों और न्यूट्रिशन विशेषज्ञों द्वारा तैयार।'
    },
    {
      icon: Lock,
      titleEn: '100% Discreet Packaging',
      titleHi: '100% गुप्त और सुरक्षित पैकिंग',
      descEn: 'Delivered in unmarked, plain outer boxes with zero label leakage.',
      descHi: 'बिना किसी उत्पाद नाम के बिल्कुल सादे डिब्बे में सुरक्षित डिलीवरी।'
    },
    {
      icon: Truck,
      titleEn: 'Free Express Shipping Across India',
      titleHi: 'पूरे भारत में मुफ़्त एक्सप्रेस डिलीवरी',
      descEn: 'Cash on Delivery (COD) available on 25,000+ PIN codes.',
      descHi: '25,000 से अधिक पिन कोड्स पर कैश ऑन डिलीवरी उपलब्ध।'
    },
    {
      icon: ShieldCheck,
      titleEn: 'Third-Party Lab Tested',
      titleHi: 'स्वतंत्र प्रयोगशाला द्वारा टेस्टेड',
      descEn: 'Zero heavy metals, zero synthetic steroids, and zero artificial colors.',
      descHi: 'भारी धातुओं और कृत्रिम रसायनों से पूरी तरह मुक्त।'
    },
    {
      icon: Award,
      titleEn: 'Trusted by 50,000+ Men',
      titleHi: '50,000+ पुरुषों का विश्वास',
      descEn: 'High customer satisfaction rate across major Indian cities.',
      descHi: 'भारत के प्रमुख शहरों में अत्यधिक लोकप्रिय और भरोसेमंद।'
    }
  ];

  return (
    <section className="py-20 bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{getTranslation(language, 'whyChooseUs')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
            {getTranslation(language, 'benefitsTitle')}
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 hover:border-emerald-500/40 transition duration-300 space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  {language === 'hi' ? item.titleHi : item.titleEn}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {language === 'hi' ? item.descHi : item.descEn}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
