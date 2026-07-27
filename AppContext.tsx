import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product, Category, Order, FAQ, Review, Banner, WebsiteSettings, SeoSettings,
  Language, CartItem, OrderStatus, AppUser
} from '../types';
import { initialProducts, initialCategories, initialOrders, initialFaqs, initialReviews, initialBanners, initialSettings, initialSeo } from '../lib/seedData';
import { db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, onSnapshot, doc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { onAuthStateChanged, signOut, signInWithEmailAndPassword } from 'firebase/auth';

interface ToastNotice {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  
  // Data State
  products: Product[];
  categories: Category[];
  orders: Order[];
  reviews: Review[];
  faqs: FAQ[];
  banners: Banner[];
  settings: WebsiteSettings;
  seoSettings: SeoSettings;
  
  // Cart & Modals
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (val: boolean) => void;
  
  // Direct Buy / Order Modal
  buyNowProduct: Product | null;
  setBuyNowProduct: (product: Product | null) => void;
  
  // Search Overlay
  isSearchOpen: boolean;
  setIsSearchOpen: (val: boolean) => void;
  
  // Auth
  user: AppUser | null;
  isAdmin: boolean;
  logout: () => Promise<void>;
  loginAsDemoAdmin: () => void;
  
  // Toast
  toasts: ToastNotice[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  
  // Admin Operations
  saveProduct: (product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  saveCategory: (category: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  saveFAQ: (faq: Partial<FAQ>) => Promise<void>;
  deleteFAQ: (id: string) => Promise<void>;
  saveReview: (review: Partial<Review>) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
  saveBanner: (banner: Partial<Banner>) => Promise<void>;
  deleteBanner: (id: string) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => Promise<void>;
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'timeline'>) => Promise<Order>;
  updateSettings: (newSettings: WebsiteSettings) => Promise<void>;
  updateSeoSettings: (newSeo: SeoSettings) => Promise<void>;
  
  // Routing / View state
  currentView: string; // 'home' | 'products' | 'product-detail' | 'categories' | 'about' | 'contact' | 'faq' | 'policies' | 'search' | 'admin'
  viewParams: Record<string, string>;
  navigateTo: (view: string, params?: Record<string, string>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  
  // Firestore collections synced state
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [faqs, setFaqs] = useState<FAQ[]>(initialFaqs);
  const [banners, setBanners] = useState<Banner[]>(initialBanners);
  const [settings, setSettings] = useState<WebsiteSettings>(initialSettings);
  const [seoSettings, setSeoSettings] = useState<SeoSettings>(initialSeo);
  
  // Cart & UI State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [buyNowProduct, setBuyNowProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  // Toasts
  const [toasts, setToasts] = useState<ToastNotice[]>([]);
  
  // Auth
  const [user, setUser] = useState<AppUser | null>({
    uid: 'demo-admin-123',
    email: 'admin@maxmancare.com',
    displayName: 'MaxMan Care Admin',
    role: 'admin',
    lastLogin: new Date().toISOString()
  });
  
  // Navigation
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParams, setViewParams] = useState<Record<string, string>>({});

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const navigateTo = (view: string, params: Record<string, string> = {}) => {
    setCurrentView(view);
    setViewParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        setUser({
          uid: fbUser.uid,
          email: fbUser.email || 'admin@maxmancare.com',
          displayName: fbUser.displayName || 'Admin User',
          role: 'admin',
          lastLogin: new Date().toISOString(),
        });
      }
    });
    return () => unsubscribe();
  }, []);

  // Sync Firestore Collections
  useEffect(() => {
    const unsubs: (() => void)[] = [];

    try {
      // Products
      const prodSub = onSnapshot(collection(db, 'products'), (snapshot) => {
        if (!snapshot.empty) {
          const list: Product[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            if (data) {
              list.push({
                id: docSnap.id,
                nameEn: data.nameEn || 'Product',
                nameHi: data.nameHi || '',
                slug: data.slug || docSnap.id,
                shortDescEn: data.shortDescEn || '',
                shortDescHi: data.shortDescHi || '',
                fullDescEn: data.fullDescEn || '',
                fullDescHi: data.fullDescHi || '',
                benefitsEn: data.benefitsEn || [],
                benefitsHi: data.benefitsHi || [],
                ingredientsEn: data.ingredientsEn || [],
                ingredientsHi: data.ingredientsHi || [],
                directionsEn: data.directionsEn || '',
                directionsHi: data.directionsHi || '',
                warningsEn: data.warningsEn || '',
                warningsHi: data.warningsHi || '',
                price: data.price || 999,
                oldPrice: data.oldPrice || 1499,
                discount: data.discount || 30,
                stock: data.stock ?? 50,
                sku: data.sku || `SKU-${docSnap.id}`,
                category: data.category || 'vitality-stamina',
                tags: data.tags || [],
                isFeatured: !!data.isFeatured,
                isTrending: !!data.isTrending,
                isBestSeller: !!data.isBestSeller,
                images: data.images && data.images.length ? data.images : ['https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80'],
                seoTitle: data.seoTitle || '',
                seoDescription: data.seoDescription || '',
                status: data.status || 'published',
                rating: data.rating || 4.8,
                reviewCount: data.reviewCount || 10,
                createdAt: data.createdAt || new Date().toISOString(),
                updatedAt: data.updatedAt || new Date().toISOString(),
              });
            }
          });
          setProducts(list);
        } else {
          initialProducts.forEach((p) => {
            setDoc(doc(db, 'products', p.id), p).catch((e) => handleFirestoreError(e, OperationType.WRITE, 'products'));
          });
        }
      }, (err) => handleFirestoreError(err, OperationType.LIST, 'products'));
      unsubs.push(prodSub);

      // Categories
      const catSub = onSnapshot(collection(db, 'categories'), (snapshot) => {
        if (!snapshot.empty) {
          const list: Category[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            if (data) {
              list.push({
                id: docSnap.id,
                slug: data.slug || docSnap.id,
                nameEn: data.nameEn || 'Category',
                nameHi: data.nameHi || '',
                descEn: data.descEn || '',
                descHi: data.descHi || '',
                image: data.image || 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
                productCount: data.productCount || 0,
              });
            }
          });
          setCategories(list);
        } else {
          initialCategories.forEach((c) => setDoc(doc(db, 'categories', c.id), c).catch((e) => handleFirestoreError(e, OperationType.WRITE, 'categories')));
        }
      }, (err) => handleFirestoreError(err, OperationType.LIST, 'categories'));
      unsubs.push(catSub);

      // Orders
      const ordSub = onSnapshot(collection(db, 'orders'), (snapshot) => {
        if (!snapshot.empty) {
          const list: Order[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            if (data) {
              list.push({
                id: docSnap.id,
                orderNumber: data.orderNumber || docSnap.id,
                customerName: data.customerName || 'Customer',
                phone: data.phone || '',
                address: data.address || '',
                state: data.state || '',
                city: data.city || '',
                pincode: data.pincode || '',
                orderNotes: data.orderNotes || '',
                items: data.items || [],
                totalAmount: data.totalAmount || 0,
                status: data.status || 'pending',
                paymentMethod: data.paymentMethod || 'COD',
                createdAt: data.createdAt || new Date().toISOString(),
                timeline: data.timeline || [],
              });
            }
          });
          setOrders(list);
        } else {
          initialOrders.forEach((o) => setDoc(doc(db, 'orders', o.id), o).catch((e) => handleFirestoreError(e, OperationType.WRITE, 'orders')));
        }
      }, (err) => handleFirestoreError(err, OperationType.LIST, 'orders'));
      unsubs.push(ordSub);

      // Reviews
      const revSub = onSnapshot(collection(db, 'reviews'), (snapshot) => {
        if (!snapshot.empty) {
          const list: Review[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            if (data) {
              list.push({
                id: docSnap.id,
                customerName: data.customerName || 'Anonymous',
                photo: data.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
                rating: data.rating || 5,
                reviewEn: data.reviewEn || '',
                reviewHi: data.reviewHi || '',
                verified: data.verified ?? true,
                date: data.date || new Date().toISOString().split('T')[0],
                productId: data.productId,
              });
            }
          });
          setReviews(list);
        } else {
          initialReviews.forEach((r) => setDoc(doc(db, 'reviews', r.id), r).catch((e) => handleFirestoreError(e, OperationType.WRITE, 'reviews')));
        }
      }, (err) => handleFirestoreError(err, OperationType.LIST, 'reviews'));
      unsubs.push(revSub);

      // FAQs
      const faqSub = onSnapshot(collection(db, 'faqs'), (snapshot) => {
        if (!snapshot.empty) {
          const list: FAQ[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            if (data) {
              list.push({
                id: docSnap.id,
                questionEn: data.questionEn || '',
                questionHi: data.questionHi || '',
                answerEn: data.answerEn || '',
                answerHi: data.answerHi || '',
                category: data.category || 'General',
              });
            }
          });
          setFaqs(list);
        } else {
          initialFaqs.forEach((f) => setDoc(doc(db, 'faqs', f.id), f).catch((e) => handleFirestoreError(e, OperationType.WRITE, 'faqs')));
        }
      }, (err) => handleFirestoreError(err, OperationType.LIST, 'faqs'));
      unsubs.push(faqSub);

      // Banners
      const banSub = onSnapshot(collection(db, 'banners'), (snapshot) => {
        if (!snapshot.empty) {
          const list: Banner[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            if (data) {
              list.push({
                id: docSnap.id,
                titleEn: data.titleEn || '',
                titleHi: data.titleHi || '',
                subtitleEn: data.subtitleEn || '',
                subtitleHi: data.subtitleHi || '',
                desktopImage: data.desktopImage || 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=1600&q=80',
                mobileImage: data.mobileImage || 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
                buttonTextEn: data.buttonTextEn || 'Shop Now',
                buttonTextHi: data.buttonTextHi || 'अभी खरीदें',
                link: data.link || '/products',
                status: data.status || 'active',
              });
            }
          });
          setBanners(list);
        } else {
          initialBanners.forEach((b) => setDoc(doc(db, 'banners', b.id), b).catch((e) => handleFirestoreError(e, OperationType.WRITE, 'banners')));
        }
      }, (err) => handleFirestoreError(err, OperationType.LIST, 'banners'));
      unsubs.push(banSub);

      // Settings
      const setSub = onSnapshot(collection(db, 'settings'), (snapshot) => {
        if (!snapshot.empty) {
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            if (docSnap.id === 'general' && data) setSettings(data as WebsiteSettings);
            if (docSnap.id === 'seo' && data) setSeoSettings(data as SeoSettings);
          });
        } else {
          setDoc(doc(db, 'settings', 'general'), initialSettings).catch((e) => handleFirestoreError(e, OperationType.WRITE, 'settings/general'));
          setDoc(doc(db, 'settings', 'seo'), initialSeo).catch((e) => handleFirestoreError(e, OperationType.WRITE, 'settings/seo'));
        }
      }, (err) => handleFirestoreError(err, OperationType.LIST, 'settings'));
      unsubs.push(setSub);

    } catch (error) {
      console.warn('Firestore connection warning, using local seed state:', error);
    }

    return () => unsubs.forEach((fn) => fn());
  }, []);

  // Cart operations
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(language === 'hi' ? `${product.nameHi} कार्ट में जोड़ा गया` : `${product.nameEn} added to cart!`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast(language === 'hi' ? 'कार्ट से हटाया गया' : 'Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  // Auth Operations
  const logout = async () => {
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
    setUser(null);
    showToast('Logged out of Admin Panel', 'info');
  };

  const loginAsDemoAdmin = () => {
    setUser({
      uid: 'demo-admin-123',
      email: 'admin@maxmancare.com',
      displayName: 'MaxMan Admin',
      role: 'admin',
      lastLogin: new Date().toISOString()
    });
    showToast('Logged in as Demo Admin');
  };

  // CRUD Methods Syncing Firestore & Local State
  const saveProduct = async (productData: Partial<Product>) => {
    const id = productData.id || `prod-${Date.now()}`;
    const fullProduct: Product = {
      id,
      nameEn: productData.nameEn || 'New Product',
      nameHi: productData.nameHi || 'नया उत्पाद',
      slug: productData.slug || id,
      shortDescEn: productData.shortDescEn || '',
      shortDescHi: productData.shortDescHi || '',
      fullDescEn: productData.fullDescEn || '',
      fullDescHi: productData.fullDescHi || '',
      benefitsEn: productData.benefitsEn || [],
      benefitsHi: productData.benefitsHi || [],
      ingredientsEn: productData.ingredientsEn || [],
      ingredientsHi: productData.ingredientsHi || [],
      directionsEn: productData.directionsEn || '',
      directionsHi: productData.directionsHi || '',
      warningsEn: productData.warningsEn || '',
      warningsHi: productData.warningsHi || '',
      price: productData.price || 999,
      oldPrice: productData.oldPrice || 1499,
      discount: productData.discount || 30,
      stock: productData.stock ?? 50,
      sku: productData.sku || `SKU-${Date.now().toString().slice(-6)}`,
      category: productData.category || 'vitality-stamina',
      tags: productData.tags || [],
      isFeatured: !!productData.isFeatured,
      isTrending: !!productData.isTrending,
      isBestSeller: !!productData.isBestSeller,
      images: productData.images && productData.images.length ? productData.images : ['https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80'],
      seoTitle: productData.seoTitle || productData.nameEn || '',
      seoDescription: productData.seoDescription || productData.shortDescEn || '',
      status: productData.status || 'published',
      rating: productData.rating || 4.8,
      reviewCount: productData.reviewCount || 10,
      createdAt: productData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await setDoc(doc(db, 'products', id), fullProduct);
    } catch {
      // Local fallback update
      setProducts((prev) => {
        const idx = prev.findIndex((p) => p.id === id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = fullProduct;
          return updated;
        }
        return [fullProduct, ...prev];
      });
    }
    showToast('Product saved successfully');
  };

  const deleteProduct = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
    showToast('Product deleted', 'info');
  };

  const saveCategory = async (catData: Partial<Category>) => {
    const id = catData.id || `cat-${Date.now()}`;
    const fullCat: Category = {
      id,
      slug: catData.slug || id,
      nameEn: catData.nameEn || 'New Category',
      nameHi: catData.nameHi || 'नई श्रेणी',
      descEn: catData.descEn || '',
      descHi: catData.descHi || '',
      image: catData.image || 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
      productCount: catData.productCount || 0
    };

    try {
      await setDoc(doc(db, 'categories', id), fullCat);
    } catch {
      setCategories((prev) => {
        const idx = prev.findIndex((c) => c.id === id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = fullCat;
          return updated;
        }
        return [fullCat, ...prev];
      });
    }
    showToast('Category saved');
  };

  const deleteCategory = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'categories', id));
    } catch {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
    showToast('Category deleted', 'info');
  };

  const saveFAQ = async (faqData: Partial<FAQ>) => {
    const id = faqData.id || `faq-${Date.now()}`;
    const fullFaq: FAQ = {
      id,
      questionEn: faqData.questionEn || '',
      questionHi: faqData.questionHi || '',
      answerEn: faqData.answerEn || '',
      answerHi: faqData.answerHi || '',
      category: faqData.category || 'General'
    };
    try {
      await setDoc(doc(db, 'faqs', id), fullFaq);
    } catch {
      setFaqs((prev) => [...prev.filter((f) => f.id !== id), fullFaq]);
    }
    showToast('FAQ saved');
  };

  const deleteFAQ = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'faqs', id));
    } catch {
      setFaqs((prev) => prev.filter((f) => f.id !== id));
    }
    showToast('FAQ removed', 'info');
  };

  const saveReview = async (revData: Partial<Review>) => {
    const id = revData.id || `rev-${Date.now()}`;
    const fullRev: Review = {
      id,
      customerName: revData.customerName || 'Anonymous Customer',
      photo: revData.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      rating: revData.rating || 5,
      reviewEn: revData.reviewEn || '',
      reviewHi: revData.reviewHi || '',
      verified: revData.verified ?? true,
      date: revData.date || new Date().toISOString().split('T')[0],
      productId: revData.productId
    };
    try {
      await setDoc(doc(db, 'reviews', id), fullRev);
    } catch {
      setReviews((prev) => [...prev.filter((r) => r.id !== id), fullRev]);
    }
    showToast('Review saved');
  };

  const deleteReview = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'reviews', id));
    } catch {
      setReviews((prev) => prev.filter((r) => r.id !== id));
    }
    showToast('Review deleted', 'info');
  };

  const saveBanner = async (banData: Partial<Banner>) => {
    const id = banData.id || `banner-${Date.now()}`;
    const fullBan: Banner = {
      id,
      titleEn: banData.titleEn || '',
      titleHi: banData.titleHi || '',
      subtitleEn: banData.subtitleEn || '',
      subtitleHi: banData.subtitleHi || '',
      desktopImage: banData.desktopImage || 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=1600&q=80',
      mobileImage: banData.mobileImage || 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
      buttonTextEn: banData.buttonTextEn || 'Shop Now',
      buttonTextHi: banData.buttonTextHi || 'अभी खरीदें',
      link: banData.link || '/products',
      status: banData.status || 'active'
    };
    try {
      await setDoc(doc(db, 'banners', id), fullBan);
    } catch {
      setBanners((prev) => [...prev.filter((b) => b.id !== id), fullBan]);
    }
    showToast('Banner saved');
  };

  const deleteBanner = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'banners', id));
    } catch {
      setBanners((prev) => prev.filter((b) => b.id !== id));
    }
    showToast('Banner deleted', 'info');
  };

  const createOrder = async (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'timeline'>): Promise<Order> => {
    const orderId = `ord-${Date.now()}`;
    const orderNumber = `MMC-${Math.floor(10000 + Math.random() * 90000)}`;
    const now = new Date().toISOString();
    
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      orderNumber,
      createdAt: now,
      status: 'pending',
      timeline: [
        { status: 'pending', date: now.replace('T', ' ').slice(0, 16), note: 'Order placed by customer' }
      ]
    };

    try {
      await setDoc(doc(db, 'orders', orderId), newOrder);
    } catch {
      setOrders((prev) => [newOrder, ...prev]);
    }

    clearCart();
    setBuyNowProduct(null);
    showToast(language === 'hi' ? 'आपका ऑर्डर सफलतापूर्वक दर्ज हो गया है!' : 'Order placed successfully!');
    return newOrder;
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus, note?: string) => {
    const existing = orders.find((o) => o.id === orderId);
    if (!existing) return;

    const newTimeline = [
      ...existing.timeline,
      {
        status,
        date: new Date().toISOString().replace('T', ' ').slice(0, 16),
        note: note || `Order marked as ${status}`
      }
    ];

    try {
      await updateDoc(doc(db, 'orders', orderId), { status, timeline: newTimeline });
    } catch {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status, timeline: newTimeline } : o))
      );
    }
    showToast(`Order #${existing.orderNumber} updated to ${status}`);
  };

  const updateSettings = async (newSettings: WebsiteSettings) => {
    setSettings(newSettings);
    try {
      await setDoc(doc(db, 'settings', 'general'), newSettings);
    } catch {
      // local updated
    }
    showToast('Website settings updated');
  };

  const updateSeoSettings = async (newSeo: SeoSettings) => {
    setSeoSettings(newSeo);
    try {
      await setDoc(doc(db, 'settings', 'seo'), newSeo);
    } catch {
      // local updated
    }
    showToast('SEO settings updated');
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        darkMode,
        setDarkMode,
        products,
        categories,
        orders,
        reviews,
        faqs,
        banners,
        settings,
        seoSettings,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        buyNowProduct,
        setBuyNowProduct,
        isSearchOpen,
        setIsSearchOpen,
        user,
        isAdmin: !!user,
        logout,
        loginAsDemoAdmin,
        toasts,
        showToast,
        saveProduct,
        deleteProduct,
        saveCategory,
        deleteCategory,
        saveFAQ,
        deleteFAQ,
        saveReview,
        deleteReview,
        saveBanner,
        deleteBanner,
        createOrder,
        updateOrderStatus,
        updateSettings,
        updateSeoSettings,
        currentView,
        viewParams,
        navigateTo,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
