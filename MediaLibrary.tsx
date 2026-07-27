import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Copy, Check, Search, Image as ImageIcon } from 'lucide-react';

export const MediaLibrary: React.FC = () => {
  const { showToast } = useApp();
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const stockImages = [
    { title: 'Shilajit Gold Resin', url: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80' },
    { title: 'Ashwagandha Capsules', url: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=800&q=80' },
    { title: 'Redensyl Hair Serum', url: 'https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=800&q=80' },
    { title: 'Beard Growth Oil', url: 'https://images.unsplash.com/photo-1608248597261-84de2597058f?auto=format&fit=crop&w=800&q=80' },
    { title: 'Workout Fitness Banner', url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80' },
    { title: 'Yoga & Meditation', url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80' },
  ];

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    showToast('Image URL copied to clipboard');
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  return (
    <div className="space-y-6 text-slate-100">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Media Library</h1>
        <p className="text-xs text-slate-400">High resolution stock imagery for men's wellness formulations and hero banners.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stockImages.map((img, idx) => (
          <div key={idx} className="p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
            <img src={img.url} alt={img.title} className="w-full h-48 object-cover rounded-2xl bg-slate-950" />
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-white line-clamp-1">{img.title}</span>
              <button
                onClick={() => handleCopy(img.url)}
                className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold flex items-center gap-1 cursor-pointer"
              >
                {copiedUrl === img.url ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl === img.url ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
