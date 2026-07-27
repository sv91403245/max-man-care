import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { DashboardOverview } from '../components/admin/DashboardOverview';
import { ProductManagement } from '../components/admin/ProductManagement';
import { CategoryManagement } from '../components/admin/CategoryManagement';
import { OrderManagement } from '../components/admin/OrderManagement';
import { ReviewManagement } from '../components/admin/ReviewManagement';
import { FaqManagement } from '../components/admin/FaqManagement';
import { BannerManagement } from '../components/admin/BannerManagement';
import { MediaLibrary } from '../components/admin/MediaLibrary';
import { UserManagement } from '../components/admin/UserManagement';
import { WebsiteSettingsView } from '../components/admin/WebsiteSettings';
import { SeoSettingsView } from '../components/admin/SeoSettings';

export const AdminView: React.FC = () => {
  const { user, isAdmin } = useApp();
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  if (!user || !isAdmin) {
    return <AdminLogin />;
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl">
        {activeTab === 'dashboard' && <DashboardOverview />}
        {activeTab === 'products' && <ProductManagement />}
        {activeTab === 'categories' && <CategoryManagement />}
        {activeTab === 'orders' && <OrderManagement />}
        {activeTab === 'reviews' && <ReviewManagement />}
        {activeTab === 'faqs' && <FaqManagement />}
        {activeTab === 'banners' && <BannerManagement />}
        {activeTab === 'media' && <MediaLibrary />}
        {activeTab === 'users' && <UserManagement />}
        {activeTab === 'settings' && <WebsiteSettingsView />}
        {activeTab === 'seo' && <SeoSettingsView />}
      </main>
    </div>
  );
};
