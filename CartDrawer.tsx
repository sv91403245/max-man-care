import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateCartQuantity, language, setBuyNowProduct, navigateTo } = useApp();

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  if (!isCartOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-slate-900 border-l border-slate-800 text-slate-100 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-emerald-400" />
                <h2 className="text-lg font-bold tracking-tight">
                  {getTranslation(language, 'cart')} ({cart.length})
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="bg-emerald-950/50 border-b border-emerald-900/30 px-5 py-3 flex items-center gap-2 text-xs text-emerald-300">
              <Truck className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>
                {language === 'hi'
                  ? 'मुफ़्त एक्सप्रेस डिलीवरी शामिल (कैश ऑन डिलीवरी उपलब्ध)'
                  : 'Free Express Delivery & Discreet Packing Included!'}
              </span>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-slate-400 space-y-4">
                  <ShoppingBag className="w-16 h-16 mx-auto opacity-30 text-emerald-400" />
                  <p className="text-base font-medium">
                    {language === 'hi' ? 'आपकी कार्ट खाली है' : 'Your wellness cart is currently empty'}
                  </p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      navigateTo('products');
                    }}
                    className="mt-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition"
                  >
                    {getTranslation(language, 'shopNow')}
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-3 rounded-2xl bg-slate-800/60 border border-slate-700/50 hover:border-emerald-500/30 transition"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={language === 'hi' ? item.product.nameHi : item.product.nameEn}
                      className="w-20 h-20 rounded-xl object-cover bg-slate-900 shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <h4 className="text-sm font-semibold text-white line-clamp-1">
                          {language === 'hi' ? item.product.nameHi : item.product.nameEn}
                        </h4>
                        <p className="text-xs text-emerald-400 font-bold mt-1">
                          ₹{item.product.price}{' '}
                          <span className="text-slate-500 line-through text-[11px] ml-1">
                            ₹{item.product.oldPrice}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1.5 bg-slate-900 px-2 py-1 rounded-lg border border-slate-700">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 text-slate-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 text-slate-400 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1 text-slate-500 hover:text-rose-400 transition"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-800 bg-slate-950/80 space-y-4">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-slate-400">
                    <span>{language === 'hi' ? 'उप-योग' : 'Subtotal'}</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>{language === 'hi' ? 'शिपिंग' : 'Express Delivery'}</span>
                    <span className="text-emerald-400 font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-slate-800">
                    <span>{language === 'hi' ? 'कुल राशि' : 'Total Amount'}</span>
                    <span className="text-emerald-400">₹{subtotal}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    // Open direct checkout modal with top item or all cart items
                    setBuyNowProduct(cart[0].product);
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <span>{getTranslation(language, 'buyNow')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 text-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% Ayurvedic Approved • 100% Discreet Packaging</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
