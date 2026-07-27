import React from 'react';
import { useApp } from '../../context/AppContext';
import { Users, ShieldCheck } from 'lucide-react';

export const UserManagement: React.FC = () => {
  const { user } = useApp();

  const users = [
    { name: user?.displayName || 'MaxMan Care Admin', email: user?.email || 'admin@maxmancare.com', role: 'Super Admin', status: 'Active' },
    { name: 'Dr. Ramesh Kumar (Ayurvedic Expert)', email: 'ramesh@maxmancare.com', role: 'Editor', status: 'Active' },
    { name: 'Priya Sharma (Store Manager)', email: 'priya@maxmancare.com', role: 'Manager', status: 'Active' },
  ];

  return (
    <div className="space-y-6 text-slate-100">
      <div>
        <h1 className="text-2xl font-extrabold text-white">User & Role Management</h1>
        <p className="text-xs text-slate-400">Control administrator team members and permissions.</p>
      </div>

      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
            <tr>
              <th className="pb-3">Name</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">Role</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {users.map((u, i) => (
              <tr key={i}>
                <td className="py-3 font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>{u.name}</span>
                </td>
                <td className="py-3 text-slate-300">{u.email}</td>
                <td className="py-3 text-emerald-400 font-semibold">{u.role}</td>
                <td className="py-3"><span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-950 text-emerald-300 font-bold uppercase">{u.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
