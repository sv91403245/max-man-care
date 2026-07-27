import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Order, OrderStatus } from '../../types';
import { ShoppingCart, Eye, Clock, CheckCircle2, Truck, XCircle, ChevronRight } from 'lucide-react';

export const OrderManagement: React.FC = () => {
  const { orders, updateOrderStatus } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((o) => filterStatus === 'all' || o.status === filterStatus);

  return (
    <div className="space-y-6 text-slate-100">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Order Management</h1>
          <p className="text-xs text-slate-400">Track customer orders, delivery addresses, and update fulfillment status.</p>
        </div>

        {/* Status Filter */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-white outline-none cursor-pointer"
        >
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
            <tr>
              <th className="pb-3">Order ID</th>
              <th className="pb-3">Customer</th>
              <th className="pb-3">Phone</th>
              <th className="pb-3">City / Pincode</th>
              <th className="pb-3">Amount</th>
              <th className="pb-3">Payment</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filteredOrders.map((o) => (
              <tr key={o.id} className="hover:bg-slate-800/30 transition">
                <td className="py-3 font-mono font-bold text-emerald-400">{o.orderNumber}</td>
                <td className="py-3 font-semibold text-white">{o.customerName}</td>
                <td className="py-3 text-slate-300">{o.phone}</td>
                <td className="py-3 text-slate-400">{o.city}, {o.pincode}</td>
                <td className="py-3 font-bold text-white">₹{o.totalAmount}</td>
                <td className="py-3 text-slate-400">{o.paymentMethod}</td>
                <td className="py-3">
                  <select
                    value={o.status}
                    onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                    className="px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-bold text-emerald-300 outline-none cursor-pointer"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="py-3 text-right">
                  <button
                    onClick={() => setViewingOrder(o)}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Customer Order Detail Modal */}
      {viewingOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">Order #{viewingOrder.orderNumber}</h3>
              <button onClick={() => setViewingOrder(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-2 text-slate-300">
              <p><strong className="text-white">Customer:</strong> {viewingOrder.customerName}</p>
              <p><strong className="text-white">Phone:</strong> {viewingOrder.phone}</p>
              <p><strong className="text-white">Address:</strong> {viewingOrder.address}, {viewingOrder.city}, {viewingOrder.state} - {viewingOrder.pincode}</p>
              <p><strong className="text-white">Payment Method:</strong> {viewingOrder.paymentMethod}</p>
            </div>

            <div className="border-t border-slate-800 pt-3">
              <h4 className="font-bold text-white mb-2">Order Items:</h4>
              {viewingOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-1 text-slate-300">
                  <span>{item.productNameEn} x {item.quantity}</span>
                  <span className="font-bold text-emerald-400">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-800 pt-3">
              <h4 className="font-bold text-white mb-2">Fulfillment Timeline:</h4>
              <div className="space-y-1.5">
                {viewingOrder.timeline.map((t, idx) => (
                  <div key={idx} className="flex justify-between text-[11px] text-slate-400">
                    <span className="capitalize font-semibold text-emerald-300">{t.status}: {t.note}</span>
                    <span>{t.date}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setViewingOrder(null)}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl"
            >
              Close Details
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
