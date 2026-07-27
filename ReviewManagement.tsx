import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Review } from '../../types';
import { Plus, Edit2, Trash2, Star, X } from 'lucide-react';

export const ReviewManagement: React.FC = () => {
  const { reviews, saveReview, deleteReview } = useApp();
  const [editingRev, setEditingRev] = useState<Partial<Review> | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenAdd = () => {
    setEditingRev({
      customerName: '',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      reviewEn: '',
      reviewHi: '',
      verified: true
    });
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRev) return;
    saveReview(editingRev);
    setIsOpen(false);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Reviews Management</h1>
          <p className="text-xs text-slate-400">Moderate customer reviews and verified testimonials.</p>
        </div>
        <button onClick={handleOpenAdd} className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.id} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center gap-3">
              <img src={r.photo} alt={r.customerName} className="w-10 h-10 rounded-full object-cover bg-slate-950" />
              <div>
                <h4 className="font-bold text-white text-sm">{r.customerName}</h4>
                <div className="flex text-amber-400">
                  {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400" />)}
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-300 italic">"{r.reviewEn}"</p>
            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-500">
              <span>{r.date}</span>
              <div className="flex gap-1">
                <button onClick={() => { setEditingRev(r); setIsOpen(true); }} className="p-1 text-slate-400 hover:text-white"><Edit2 className="w-3.5 h-3.5" /></button>
                <button onClick={() => deleteReview(r.id)} className="p-1 text-slate-500 hover:text-rose-400"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isOpen && editingRev && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-3 text-xs">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="font-bold text-white">Review Form</h3>
              <button onClick={() => setIsOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Customer Name</label>
                <input type="text" required value={editingRev.customerName || ''} onChange={(e) => setEditingRev({ ...editingRev, customerName: e.target.value })} className="w-full p-2 bg-slate-950 border border-slate-800 text-white rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Review (English)</label>
                <textarea rows={2} required value={editingRev.reviewEn || ''} onChange={(e) => setEditingRev({ ...editingRev, reviewEn: e.target.value, reviewHi: e.target.value })} className="w-full p-2 bg-slate-950 border border-slate-800 text-white rounded-xl outline-none resize-none" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl">Save Review</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
