import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FAQ } from '../../types';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

export const FaqManagement: React.FC = () => {
  const { faqs, saveFAQ, deleteFAQ } = useApp();
  const [editingFaq, setEditingFaq] = useState<Partial<FAQ> | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenAdd = () => {
    setEditingFaq({ questionEn: '', questionHi: '', answerEn: '', answerHi: '', category: 'General' });
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFaq) return;
    saveFAQ(editingFaq);
    setIsOpen(false);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">FAQ Management</h1>
          <p className="text-xs text-slate-400">Add and edit English & Hindi questions and answers.</p>
        </div>
        <button onClick={handleOpenAdd} className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> Add FAQ
        </button>
      </div>

      <div className="space-y-3">
        {faqs.map((f) => (
          <div key={f.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex justify-between items-start gap-4">
            <div className="space-y-1">
              <h4 className="font-bold text-white text-sm">{f.questionEn}</h4>
              <p className="text-xs text-emerald-400">{f.questionHi}</p>
              <p className="text-xs text-slate-400 mt-1">{f.answerEn}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => { setEditingFaq(f); setIsOpen(true); }} className="p-1.5 text-slate-400 hover:text-white"><Edit2 className="w-4 h-4" /></button>
              <button onClick={() => deleteFAQ(f.id)} className="p-1.5 text-slate-500 hover:text-rose-400"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      {isOpen && editingFaq && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-3 text-xs">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="font-bold text-white">FAQ Form</h3>
              <button onClick={() => setIsOpen(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Question (English)</label>
                <input type="text" required value={editingFaq.questionEn || ''} onChange={(e) => setEditingFaq({ ...editingFaq, questionEn: e.target.value })} className="w-full p-2 bg-slate-950 border border-slate-800 text-white rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Question (Hindi)</label>
                <input type="text" required value={editingFaq.questionHi || ''} onChange={(e) => setEditingFaq({ ...editingFaq, questionHi: e.target.value })} className="w-full p-2 bg-slate-950 border border-slate-800 text-white rounded-xl outline-none" />
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Answer (English)</label>
                <textarea rows={2} required value={editingFaq.answerEn || ''} onChange={(e) => setEditingFaq({ ...editingFaq, answerEn: e.target.value })} className="w-full p-2 bg-slate-950 border border-slate-800 text-white rounded-xl outline-none resize-none" />
              </div>
              <div>
                <label className="block text-slate-300 font-medium mb-1">Answer (Hindi)</label>
                <textarea rows={2} required value={editingFaq.answerHi || ''} onChange={(e) => setEditingFaq({ ...editingFaq, answerHi: e.target.value })} className="w-full p-2 bg-slate-950 border border-slate-800 text-white rounded-xl outline-none resize-none" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl">Save FAQ</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
