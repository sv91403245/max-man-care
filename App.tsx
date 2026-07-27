import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ToastContainer } from './components/common/Toast';
import { CartDrawer } from './components/common/CartDrawer';
import { SearchModal } from './components/common/SearchModal';
import { OrderModal } from './components/common/OrderModal';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';

// Views
import { HomeView } from './views/HomeView';
import { ProductsView } from './views/ProductsView';
import { ProductDetailView } from './views/ProductDetailView';
import { CategoriesView } from './views/CategoriesView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { FaqView } from './views/FaqView';
import { PolicyView } from './views/PolicyView';
import { SearchView } from './views/SearchView';
import { AdminView } from './views/AdminView';

const MainRouter: React.FC = () => {
  const { currentView, navigateTo } = useApp();

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'products':
        return <ProductsView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'categories':
        return <CategoriesView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'faq':
        return <FaqView />;
      case 'privacy':
      case 'terms':
      case 'shipping':
      case 'returns':
      case 'disclaimer':
        return <PolicyView />;
      case 'search':
        return <SearchView />;
      case 'admin':
        return <AdminView />;
      default:
        return (
          <div className="py-24 bg-slate-950 text-center space-y-4">
            <h1 className="text-4xl font-black text-white">404 - Page Not Found</h1>
            <p className="text-xs text-slate-400">The page or formulation you are looking for does not exist.</p>
            <button
              onClick={() => navigateTo('home')}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
            >
              Back to Home
            </button>
          </div>
        );
    }
  };

  const isAdminPage = currentView === 'admin';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      <ToastContainer />
      <CartDrawer />
      <SearchModal />
      <OrderModal />

      {!isAdminPage && <Header />}
      
      <main className="flex-1">
        {renderContent()}
      </main>

      {!isAdminPage && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}
