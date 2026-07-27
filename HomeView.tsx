import React from 'react';
import { HeroSlider } from '../components/public/HeroSlider';
import { OfferBanner } from '../components/public/OfferBanner';
import { FeaturedProducts } from '../components/public/FeaturedProducts';
import { CategorySection } from '../components/public/CategorySection';
import { BenefitsSection } from '../components/public/BenefitsSection';
import { CustomerReviews } from '../components/public/CustomerReviews';
import { FaqSection } from '../components/public/FaqSection';
import { ContactSection } from '../components/public/ContactSection';
import { Newsletter } from '../components/public/Newsletter';

export const HomeView: React.FC = () => {
  return (
    <div className="space-y-0">
      <HeroSlider />
      <OfferBanner />
      <FeaturedProducts />
      <CategorySection />
      <BenefitsSection />
      <CustomerReviews />
      <FaqSection />
      <ContactSection />
      <Newsletter />
    </div>
  );
};
