import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product, ProductStatus } from '../../types';
import { Plus, Edit2, Trash2, Copy, Eye, EyeOff, Search, Check, X, Tag } from 'lucide-react';

export const ProductManagement: React.FC = () => {
  const { products, categories, saveProduct, deleteProduct, language } = useApp();

  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filtered = products.filter((p) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return p.nameEn.toLowerCase().includes(q) || p.nameHi.includes(q) || p.sku.toLowerCase().includes(q);
  });

  const handleOpenAdd = () => {
    setEditingProduct({
      nameEn: '',
      nameHi: '',
      shortDescEn: '',
      shortDescHi: '',
      fullDescEn: '',
      fullDescHi: '',
      benefitsEn: ['Promotes daily energy & stamina', 'Supports healthy physical vigor'],
      benefitsHi: ['दैनिक शक्ति और सहनशक्ति बढ़ाता है'],
      ingredientsEn: ['Pure Himalayan Extract'],
      ingredientsHi: ['शुद्ध अर्क'],
      directionsEn: 'Take 1 capsule twice daily.',
      directionsHi: 'दिन में दो बार 1 कैप्सूल लें।',
      warningsEn: 'Keep out of reach of children.',
      warningsHi: 'बच्चों की पहुंच से दूर रखें।',
      price: 999,
      oldPrice: 1499,
      discount: 33,
      stock: 50,
      sku: `MM-PROD-${Math.floor(1000 + Math.random() * 9000)}`,
      category: categories[0]?.slug || 'vitality-stamina',
      tags: ['New', 'Wellness'],
      isFeatured: true,
      isTrending: false,
      isBestSeller: false,
      images: ['https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80'],
      seoTitle: '',
      seoDescription: '',
      status: 'published',
    });
    setIsModalOpen(true);
  };

  const handleDuplicate = (p: Product) => {
    const copyProduct: Partial<Product> = {
      ...p,
      id: undefined,
      nameEn: `${p.nameEn} (Copy)`,
      nameHi: `${p.nameHi} (प्रतिपि)`,
      sku: `${p.sku}-COPY`,
    };
    saveProduct(copyProduct);
  };

  const handleToggleStatus = (p: Product) => {
    const nextStatus: ProductStatus = p.status === 'published' ? 'hidden' : 'published';
    saveProduct({ ...p, status: nextStatus });
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) setSelectedIds(filtered.map((p) => p.id));
    else setSelectedIds([]);
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const handleBulkDelete = () => {
    if (!confirm(`Delete ${selectedIds.length} selected products?`)) return;
    selectedIds.forEach((id) => deleteProduct(id));
    setSelectedIds([]);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    saveProduct(editingProduct);
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6 text-slate-100">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Product Management</h1>
          <p className="text-xs text-slate-400">Manage catalog products, pricing, stock, and English/Hindi content.</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Controls */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or SKU..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-500"
          />
        </div>

        {selectedIds.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-bold">{selectedIds.length} selected</span>
            <button
              onClick={handleBulkDelete}
              className="px-3 py-1.5 rounded-xl bg-rose-950 border border-rose-700/50 text-rose-300 text-xs font-bold hover:bg-rose-900"
            >
              Bulk Delete
            </button>
          </div>
        )}
      </div>

      {/* Products Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
            <tr>
              <th className="pb-3 w-8">
                <input type="checkbox" onChange={handleSelectAll} checked={selectedIds.length === filtered.length && filtered.length > 0} />
              </th>
              <th className="pb-3">Product Name (EN / HI)</th>
              <th className="pb-3">Category</th>
              <th className="pb-3">Price</th>
              <th className="pb-3">Stock</th>
              <th className="pb-3">SKU</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-800/30 transition">
                <td className="py-3">
                  <input type="checkbox" checked={selectedIds.includes(p.id)} onChange={() => handleToggleSelect(p.id)} />
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt={p.nameEn} className="w-10 h-10 rounded-lg object-cover bg-slate-950" />
                    <div>
                      <div className="font-bold text-white line-clamp-1">{p.nameEn}</div>
                      <div className="text-[11px] text-slate-400 line-clamp-1">{p.nameHi}</div>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-slate-300 font-medium">{p.category}</td>
                <td className="py-3 font-bold text-emerald-400">₹{p.price}</td>
                <td className="py-3 text-slate-300">{p.stock}</td>
                <td className="py-3 font-mono text-[11px] text-slate-400">{p.sku}</td>
                <td className="py-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    p.status === 'published' ? 'bg-emerald-950 text-emerald-300' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {p.status}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button onClick={() => handleToggleStatus(p)} className="p-1.5 text-slate-400 hover:text-white" title="Toggle Show/Hide">
                      {p.status === 'published' ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
                    </button>
                    <button onClick={() => handleDuplicate(p)} className="p-1.5 text-slate-400 hover:text-white" title="Duplicate">
                      <Copy className="w-4 h-4" />
                    </button>
                    <button onClick={() => { setEditingProduct(p); setIsModalOpen(true); }} className="p-1.5 text-slate-400 hover:text-white" title="Edit">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-slate-500 hover:text-rose-400" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit/Add Modal */}
      {isModalOpen && editingProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-3xl w-full my-8 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">
                {editingProduct.id ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1.5 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Name (English)</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.nameEn || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, nameEn: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Name (Hindi)</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.nameHi || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, nameHi: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={editingProduct.price || 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Old Price (₹)</label>
                  <input
                    type="number"
                    value={editingProduct.oldPrice || 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, oldPrice: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Stock</label>
                  <input
                    type="number"
                    value={editingProduct.stock || 0}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={editingProduct.category || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>{c.nameEn}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">SKU</label>
                  <input
                    type="text"
                    value={editingProduct.sku || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Main Image URL</label>
                <input
                  type="text"
                  value={editingProduct.images?.[0] || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, images: [e.target.value] })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Short Desc (English)</label>
                  <textarea
                    rows={2}
                    value={editingProduct.shortDescEn || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, shortDescEn: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none resize-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Short Desc (Hindi)</label>
                  <textarea
                    rows={2}
                    value={editingProduct.shortDescHi || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, shortDescHi: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!editingProduct.isBestSeller}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isBestSeller: e.target.checked })}
                  />
                  <span>Best Seller Badge</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!editingProduct.isFeatured}
                    onChange={(e) => setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })}
                  />
                  <span>Featured</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
              >
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
