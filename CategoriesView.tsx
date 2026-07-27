import React from 'react';
import { useApp } from '../context/AppContext';
import { getTranslation } from '../lib/translations';
import { CategorySection } from '../components/public/CategorySection';

export const CategoriesView: React.FC = () => {
  return (
    <div className="py-12 bg-slate-950 min-h-screen text-slate-100">
      <CategorySection />
    </div>
  );
};
