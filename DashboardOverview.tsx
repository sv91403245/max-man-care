import React from 'react';
import { useApp } from '../../context/AppContext';
import { getTranslation } from '../../lib/translations';
import { Package, ShoppingCart, Clock, CheckCircle, IndianRupee, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const DashboardOverview: React.FC = () => {
  const { products, orders, language } = useApp();

  const totalProducts = products.length;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const completedOrders = orders.filter((o) => o.status === 'delivered' || o.status === 'shipped').length;
  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);

  // Mock monthly sales chart data
  const chartData = [
    { month: 'Feb', revenue: 14200, orders: 12 },
    { month: 'Mar', revenue: 21800, orders: 18 },
    { month: 'Apr', revenue: 34500, orders: 28 },
    { month: 'May', revenue: 42000, orders: 36 },
    { month: 'Jun', revenue: 58900, orders: 49 },
    { month: 'Jul', revenue: totalRevenue + 12000, orders: totalOrders + 10 },
  ];

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-white">{getTranslation(language, 'adminDashboard')}</h1>
        <p className="text-xs text-slate-400">Overview of store sales, catalog performance, and recent activity.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-emerald-400">
            <span className="text-xs font-bold text-slate-400">{getTranslation(language, 'totalProducts')}</span>
            <Package className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-white">{totalProducts}</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-indigo-400">
            <span className="text-xs font-bold text-slate-400">{getTranslation(language, 'totalOrders')}</span>
            <ShoppingCart className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-white">{totalOrders}</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-amber-400">
            <span className="text-xs font-bold text-slate-400">{getTranslation(language, 'pendingOrders')}</span>
            <Clock className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-white">{pendingOrders}</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-teal-400">
            <span className="text-xs font-bold text-slate-400">{getTranslation(language, 'completedOrders')}</span>
            <CheckCircle className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-white">{completedOrders}</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-emerald-400">
            <span className="text-xs font-bold text-slate-400">{getTranslation(language, 'totalRevenue')}</span>
            <IndianRupee className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-emerald-400">₹{totalRevenue}</div>
        </div>

      </div>

      {/* Chart Section */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            Revenue Growth Trend
          </h3>
          <span className="text-xs text-slate-400">2026 Analytics</span>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
              />
              <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Orders */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-base">{getTranslation(language, 'recentOrders')}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                <tr>
                  <th className="pb-3">Order #</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="py-3 font-mono font-bold text-emerald-400">{order.orderNumber}</td>
                    <td className="py-3 font-medium text-white">{order.customerName}</td>
                    <td className="py-3 font-bold text-white">₹{order.totalAmount}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                        order.status === 'delivered' ? 'bg-emerald-950 text-emerald-300' : 'bg-amber-950 text-amber-300'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Products */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-base">{getTranslation(language, 'recentProducts')}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                <tr>
                  <th className="pb-3">Product</th>
                  <th className="pb-3">Price</th>
                  <th className="pb-3">Stock</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {products.slice(0, 5).map((product) => (
                  <tr key={product.id}>
                    <td className="py-3 font-medium text-white line-clamp-1">{language === 'hi' ? product.nameHi : product.nameEn}</td>
                    <td className="py-3 font-bold text-emerald-400">₹{product.price}</td>
                    <td className="py-3 text-slate-300">{product.stock}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 uppercase">
                        {product.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
