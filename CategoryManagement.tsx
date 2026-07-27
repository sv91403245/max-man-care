import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Category } from '../../types';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

export const CategoryManagement: React.FC = () => {
  const { categories, saveCategory, deleteCategory } = useApp();
  const [editingCat, setEditingCat] = useState<Partial<Category> | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenAdd = () => {
    setEditingCat({
      nameEn: '',
      nameHi: '',
      slug: '',
      descEn: '',
      descHi: '',
      image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
    });
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCat) return;
    saveCategory(editingCat);
    setIsOpen(false);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Category Management</h1>
          <p className="text-xs text-slate-400">Organize wellness formulations into target categories.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((c) => (
          <div key={c.id} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            <img src={c.image} alt={c.nameEn} className="w-full h-36 object-cover rounded-2xl bg-slate-950" />
            <div>
              <h3 className="font-bold text-white text-base">{c.nameEn}</h3>
              <p className="text-xs text-emerald-400 font-semibold">{c.nameHi}</p>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{c.descEn}</p>
            </div>
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-mono">/{c.slug}</span>
              <div className="flex items-center gap-2">
                <button onClick={() => { setEditingCat(c); setIsOpen(true); }} className="p-1.5 text-slate-400 hover:text-white">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => deleteCategory(c.id)} className="p-1.5 text-slate-500 hover:text-rose-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isOpen && editingCat && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="font-bold text-white text-sm">Category Form</h3>
              <button onClick={() => setIsOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Name (English)</label>
                <input
                  type="text"
                  required
                  value={editingCat.nameEn || ''}
                  onChange={(e) => setEditingCat({ ...editingCat, nameEn: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Name (Hindi)</label>
                <input
                  type="text"
                  required
                  value={editingCat.nameHi || ''}
                  onChange={(e) => setEditingCat({ ...editingCat, nameHi: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Image URL</label>
                <input
                  type="text"
                  value={editingCat.image || ''}
                  onChange={(e) => setEditingCat({ ...editingCat, image: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                />
              </div>
              <button type="submit" className="w-full py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl">
                Save Category
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
