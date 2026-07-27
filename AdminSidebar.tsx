import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import {
  LayoutDashboard, Package, FolderTree, ShoppingCart, Star, HelpCircle,
  Image, Folder, Users, Settings, Search, LogOut
} from 'lucide-react';

interface AdminSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, setActiveTab }) => {
  const { language, logout, navigateTo } = useApp();

  const menuItems = [
    { id: 'dashboard', label: getTranslation(language, 'adminDashboard'), icon: LayoutDashboard },
    { id: 'products', label: getTranslation(language, 'adminProducts'), icon: Package },
    { id: 'categories', label: getTranslation(language, 'adminCategories'), icon: FolderTree },
    { id: 'orders', label: getTranslation(language, 'adminOrders'), icon: ShoppingCart },
    { id: 'reviews', label: getTranslation(language, 'adminReviews'), icon: Star },
    { id: 'faqs', label: getTranslation(language, 'adminFaqs'), icon: HelpCircle },
    { id: 'banners', label: getTranslation(language, 'adminBanners'), icon: Image },
    { id: 'media', label: getTranslation(language, 'adminMedia'), icon: Folder },
    { id: 'users', label: getTranslation(language, 'adminUsers'), icon: Users },
    { id: 'settings', label: getTranslation(language, 'adminSettings'), icon: Settings },
    { id: 'seo', label: getTranslation(language, 'adminSeo'), icon: Search },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-200 flex flex-col justify-between p-4 shrink-0 min-h-screen">
      <div className="space-y-6">
        
        {/* Logo */}
        <div className="flex items-center gap-2 px-3 py-2 cursor-pointer" onClick={() => navigateTo('home')}>
          <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center font-black text-slate-950 text-base">
            M
          </div>
          <div>
            <h2 className="text-sm font-black text-white">MaxMan Admin</h2>
            <p className="text-[10px] text-emerald-400 font-semibold">Live CMS</p>
          </div>
        </div>

        {/* Menu Links */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-950/40'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <IconComponent className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-800 space-y-2">
        <button
          onClick={() => navigateTo('home')}
          className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white"
        >
          ← Back to Public Website
        </button>

        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-950/40 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{getTranslation(language, 'logout')}</span>
        </button>
      </div>
    </aside>
  );
};
