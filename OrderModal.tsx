import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { X, CheckCircle2, ShieldCheck, Truck, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from '../../types';

export const OrderModal: React.FC = () => {
  const { buyNowProduct, setBuyNowProduct, language, createOrder } = useApp();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [state, setState] = useState('Maharashtra');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI' | 'Prepaid Online'>('COD');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!buyNowProduct) return null;

  const totalPrice = buyNowProduct.price * quantity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !address || !city || !pincode) {
      alert(language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें।' : 'Please complete all required shipping fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      const newOrder = await createOrder({
        customerName: fullName,
        phone,
        address,
        state,
        city,
        pincode,
        orderNotes,
        quantity,
        paymentMethod,
        totalAmount: totalPrice,
        items: [
          {
            productId: buyNowProduct.id,
            productNameEn: buyNowProduct.nameEn,
            productNameHi: buyNowProduct.nameHi,
            productImage: buyNowProduct.images[0],
            price: buyNowProduct.price,
            quantity,
          },
        ],
      });

      setCompletedOrder(newOrder);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setBuyNowProduct(null);
    setCompletedOrder(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-100 my-8"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              {getTranslation(language, 'quickOrder')}
            </h3>
            <button onClick={closeModal} className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          {completedOrder ? (
            <div className="p-8 text-center space-y-6">
              <div className="w-16 h-16 bg-emerald-950/80 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">
                  {getTranslation(language, 'orderSuccess')}
                </h4>
                <p className="text-sm text-slate-400 mt-1">
                  {getTranslation(language, 'thankYouOrder')}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-left space-y-2 text-xs">
                <div className="flex justify-between text-slate-300 font-semibold">
                  <span>{getTranslation(language, 'orderIdLabel')}:</span>
                  <span className="text-emerald-400">{completedOrder.orderNumber}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>{language === 'hi' ? 'ग्राहक का नाम:' : 'Customer:'}</span>
                  <span>{completedOrder.customerName}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>{language === 'hi' ? 'कुल राशि:' : 'Amount Payable:'}</span>
                  <span className="text-white font-bold">₹{completedOrder.totalAmount} ({completedOrder.paymentMethod})</span>
                </div>
              </div>

              <button
                onClick={closeModal}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-white text-sm transition"
              >
                {language === 'hi' ? 'खरीदारी जारी रखें' : 'Continue Shopping'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
              {/* Product summary card */}
              <div className="flex gap-3 p-3 rounded-2xl bg-slate-800/50 border border-slate-700/60">
                <img
                  src={buyNowProduct.images[0]}
                  alt={buyNowProduct.nameEn}
                  className="w-16 h-16 rounded-xl object-cover bg-slate-950"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-white line-clamp-1">
                    {language === 'hi' ? buyNowProduct.nameHi : buyNowProduct.nameEn}
                  </h4>
                  <p className="text-xs text-emerald-400 font-bold mt-0.5">
                    ₹{buyNowProduct.price} x {quantity} = ₹{totalPrice}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11px] text-slate-400">{getTranslation(language, 'quantity')}:</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-2 py-0.5 rounded bg-slate-700 text-slate-200 text-xs font-bold hover:bg-slate-600"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-white">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-2 py-0.5 rounded bg-slate-700 text-slate-200 text-xs font-bold hover:bg-slate-600"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Form Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    {getTranslation(language, 'fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-emerald-500 outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    {getTranslation(language, 'phone')} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-emerald-500 outline-none text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {getTranslation(language, 'address')} *
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No, Colony, Street, Landmark"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-emerald-500 outline-none text-xs resize-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-slate-300 mb-1">
                    {getTranslation(language, 'city')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Mumbai"
                    className="w-full px-2.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-300 mb-1">
                    {getTranslation(language, 'state')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Maharashtra"
                    className="w-full px-2.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-300 mb-1">
                    {getTranslation(language, 'pincode')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="400001"
                    className="w-full px-2.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none text-xs"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  {getTranslation(language, 'paymentMethod')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('COD')}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-left transition ${
                      paymentMethod === 'COD'
                        ? 'border-emerald-500 bg-emerald-950/40 text-emerald-300'
                        : 'border-slate-700 bg-slate-800 text-slate-400'
                    }`}
                  >
                    <div className="font-bold">{getTranslation(language, 'cod')}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">Pay cash when package arrives</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`p-2.5 rounded-xl border text-xs font-medium text-left transition ${
                      paymentMethod === 'UPI'
                        ? 'border-emerald-500 bg-emerald-950/40 text-emerald-300'
                        : 'border-slate-700 bg-slate-800 text-slate-400'
                    }`}
                  >
                    <div className="font-bold">{getTranslation(language, 'upi')}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">GPay / PhonePe / Paytm</div>
                  </button>
                </div>
              </div>

              {/* Badges */}
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-900/40 flex items-center justify-between text-[11px] text-emerald-300">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-emerald-400" />
                  Free Express Shipping
                </span>
                <span className="flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                  100% Private Box
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>{getTranslation(language, 'orderProcessing')}</span>
                ) : (
                  <span>
                    {getTranslation(language, 'submitOrder')} • ₹{totalPrice}
                  </span>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
