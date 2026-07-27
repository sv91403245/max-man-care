import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Banner } from '../../types';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

export const BannerManagement: React.FC = () => {
  const { banners, saveBanner, deleteBanner } = useApp();
  const [editingBanner, setEditingBanner] = useState<Partial<Banner> | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenAdd = () => {
    setEditingBanner({
      titleEn: '',
      titleHi: '',
      subtitleEn: '',
      subtitleHi: '',
      desktopImage: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=1600&q=80',
      mobileImage: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
      buttonTextEn: 'Shop Now',
      buttonTextHi: 'अभी खरीदें',
      link: '/products',
      status: 'active'
    });
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBanner) return;
    saveBanner(editingBanner);
    setIsOpen(false);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Banner Management</h1>
          <p className="text-xs text-slate-400">Control homepage hero sliders and promotional banners.</p>
        </div>
        <button onClick={handleOpenAdd} className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add Banner
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {(banners || []).filter(Boolean).map((b) => (
          <div key={b.id || Math.random()} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <img
              src={b.desktopImage || 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=1600&q=80'}
              alt={b.titleEn || 'Banner'}
              className="w-full h-40 object-cover rounded-2xl bg-slate-950"
            />
            <div>
              <h4 className="font-bold text-white text-sm">{b.titleEn || 'Untitled Banner'}</h4>
              <p className="text-xs text-emerald-400">{b.titleHi || ''}</p>
            </div>
            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-xs">
              <span className="text-emerald-400 font-bold uppercase">{b.status || 'active'}</span>
              <div className="flex gap-2">
                <button onClick={() => { setEditingBanner(b); setIsOpen(true); }} className="p-1 text-slate-400 hover:text-white"><Edit2 className="w-4 h-4" /></button>
                <button onClick={() => b.id && deleteBanner(b.id)} className="p-1 text-slate-500 hover:text-rose-400"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isOpen && editingBanner && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-3 text-xs">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="font-bold text-white">Banner Form</h3>
              <button onClick={() => setIsOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Title (English)</label>
                <input type="text" required value={editingBanner.titleEn || ''} onChange={(e) => setEditingBanner({ ...editingBanner, titleEn: e.target.value })} className="w-full p-2 bg-slate-950 border border-slate-800 text-white rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Desktop Image URL</label>
                <input type="text" required value={editingBanner.desktopImage || ''} onChange={(e) => setEditingBanner({ ...editingBanner, desktopImage: e.target.value, mobileImage: e.target.value })} className="w-full p-2 bg-slate-950 border border-slate-800 text-white rounded-xl outline-none" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl">Save Banner</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
