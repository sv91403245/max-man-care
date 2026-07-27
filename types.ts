export type Language = 'en' | 'hi';

export type ProductStatus = 'published' | 'draft' | 'archived' | 'hidden';

export interface Product {
  id: string;
  nameEn: string;
  nameHi: string;
  slug: string;
  shortDescEn: string;
  shortDescHi: string;
  fullDescEn: string;
  fullDescHi: string;
  benefitsEn: string[];
  benefitsHi: string[];
  ingredientsEn: string[];
  ingredientsHi: string[];
  directionsEn: string;
  directionsHi: string;
  warningsEn: string;
  warningsHi: string;
  price: number;
  oldPrice: number;
  discount: number;
  stock: number;
  sku: string;
  category: string; // Category slug or ID
  tags: string[];
  isFeatured: boolean;
  isTrending: boolean;
  isBestSeller: boolean;
  images: string[];
  seoTitle: string;
  seoDescription: string;
  status: ProductStatus;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  nameEn: string;
  nameHi: string;
  slug: string;
  descEn: string;
  descHi: string;
  image: string;
  productCount?: number;
}

export interface OrderItem {
  productId: string;
  productNameEn: string;
  productNameHi: string;
  productImage: string;
  price: number;
  quantity: number;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'COD' | 'UPI' | 'Prepaid Online';

export interface OrderTimeline {
  status: OrderStatus;
  date: string;
  note: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  state: string;
  city: string;
  pincode: string;
  orderNotes?: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  createdAt: string;
  timeline: OrderTimeline[];
}

export interface FAQ {
  id: string;
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
  category: string; // e.g. "General", "Usage", "Shipping", "Ingredients"
}

export interface Review {
  id: string;
  customerName: string;
  photo: string;
  rating: number;
  reviewEn: string;
  reviewHi: string;
  verified: boolean;
  date: string;
  productId?: string;
}

export interface Banner {
  id: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  desktopImage: string;
  mobileImage: string;
  buttonTextEn: string;
  buttonTextHi: string;
  link: string;
  status: 'active' | 'inactive';
}

export interface WebsiteSettings {
  businessName: string;
  logoUrl: string;
  faviconUrl: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  googleMapsEmbed: string;
  facebook: string;
  instagram: string;
  youtube: string;
  twitter: string;
  businessHours: string;
  footerTextEn: string;
  footerTextHi: string;
  themeColor: string;
}

export interface SeoSettings {
  homepageTitle: string;
  homepageDescription: string;
  keywords: string;
  robots: string;
  ogImage: string;
  twitterCard: string;
  jsonLdSchemaEnabled: boolean;
}

export type UserRole = 'admin' | 'editor' | 'manager';

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  lastLogin: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
