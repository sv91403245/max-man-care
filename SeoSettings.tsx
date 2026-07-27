import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Save, Search } from 'lucide-react';

export const SeoSettingsView: React.FC = () => {
  const { showToast } = useApp();

  const [title, setTitle] = useState('MaxMan Care - Premium Ayurvedic Men Wellness & Performance Formulations');
  const [description, setDescription] = useState('Doctor-formulated Shilajit, KSM-66 Ashwagandha, Redensyl Hair Serums, and testosterone boosters.');
  const [keywords, setKeywords] = useState('shilajit gold, ashwagandha ksm-66, beard growth oil, redensyl hair serum, men stamina, ayurvedic wellness');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('SEO Metadata & JSON-LD Schema updated successfully');
  };

  return (
    <div className="space-y-6 text-slate-100 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <Search className="w-6 h-6 text-emerald-400" />
          SEO & Meta Tags
        </h1>
        <p className="text-xs text-slate-400">Optimize search engine ranking, Open Graph cards, and structured schema.</p>
      </div>

      <form onSubmit={handleSave} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 text-xs">
        <div>
          <label className="block font-semibold text-slate-300 mb-1">Meta Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-300 mb-1">Meta Description</label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none resize-none"
          />
        </div>

        <div>
          <label className="block font-semibold text-slate-300 mb-1">Focus Keywords (Comma separated)</label>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
          />
        </div>

        <button
          type="submit"
          className="py-3 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Save SEO Configuration</span>
        </button>
      </form>
    </div>
  );
};
