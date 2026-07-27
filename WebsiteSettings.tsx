import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WebsiteSettings } from '../../types';
import { Save } from 'lucide-react';

export const WebsiteSettingsView: React.FC = () => {
  const { settings, updateSettings } = useApp();
  const [formData, setFormData] = useState<WebsiteSettings>(settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(formData);
  };

  return (
    <div className="space-y-6 text-slate-100 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Website Settings</h1>
        <p className="text-xs text-slate-400">Configure business contact details, phone, WhatsApp, and footer text.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 text-xs">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Business Name</label>
            <input
              type="text"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Phone Number</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">WhatsApp Helpline</label>
            <input
              type="text"
              value={formData.whatsapp}
              onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Support Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-300 mb-1">Corporate Address</label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Footer Text (English)</label>
            <textarea
              rows={2}
              value={formData.footerTextEn}
              onChange={(e) => setFormData({ ...formData, footerTextEn: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none resize-none"
            />
          </div>
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Footer Text (Hindi)</label>
            <textarea
              rows={2}
              value={formData.footerTextHi}
              onChange={(e) => setFormData({ ...formData, footerTextHi: e.target.value })}
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white outline-none resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="py-3 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Save Settings</span>
        </button>
      </form>
    </div>
  );
};
