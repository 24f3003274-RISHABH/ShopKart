import React from 'react';
import { Package, Truck, CheckCircle2, Clock, XCircle, FileText, ArrowLeft, MapPin } from 'lucide-react';
import { Order } from '../types';

interface OrdersViewProps {
  orders: Order[];
  onBackToShop: () => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({ orders, onBackToShop }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <button
            onClick={onBackToShop}
            className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Shopping
          </button>
          <h1 className="text-2xl font-black text-slate-900">My Orders & Live Tracking</h1>
        </div>
        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
          {orders.length} Total Orders
        </span>
      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
          <Package className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">No Orders Found</h3>
          <p className="text-xs text-slate-500">You haven't placed any orders yet on ShopKart.</p>
          <button
            onClick={onBackToShop}
            className="bg-blue-600 text-white font-bold px-5 py-2 rounded-lg text-xs"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm space-y-4">
              {/* Order Header */}
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-700">
                <div>
                  <span className="text-slate-400 font-bold block">ORDER PLACED</span>
                  <span className="text-slate-900 font-bold">{order.date}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">TOTAL AMOUNT</span>
                  <span className="text-slate-900 font-extrabold">₹{order.totalAmount.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">SHIP TO</span>
                  <span className="text-slate-900 font-bold">{order.shippingAddress.fullName}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">ORDER ID</span>
                  <span className="font-mono text-slate-800 font-bold">{order.orderNumber}</span>
                </div>
                <button
                  onClick={() => alert(`Downloading Invoice for ${order.orderNumber}...`)}
                  className="bg-white border border-slate-300 hover:bg-slate-100 px-3 py-1.5 rounded-lg text-slate-800 font-bold flex items-center gap-1.5 shadow-xs"
                >
                  <FileText className="w-3.5 h-3.5 text-blue-600" /> Invoice
                </button>
              </div>

              {/* Live Tracking Progress Bar */}
              <div className="px-6 pt-2">
                <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Truck className="w-4 h-4 text-blue-600" /> Live Delivery Status:
                  <span className="text-blue-600 font-black">{order.orderStatus.replace(/_/g, ' ')}</span>
                </h4>

                <div className="relative flex items-center justify-between max-w-2xl mx-auto my-4">
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0" />
                  {order.trackingSteps.map((step, idx) => (
                    <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                          step.completed
                            ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {step.completed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>
                      <span className="text-[11px] font-bold text-slate-800 mt-2 max-w-[80px]">{step.title}</span>
                      {step.timestamp && <span className="text-[9px] text-slate-400">{step.timestamp}</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Items List */}
              <div className="px-6 pb-6 space-y-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-4">
                    <img src={item.productImage} alt="" className="w-14 h-14 object-contain bg-white rounded-lg p-1 border" />
                    <div className="flex-1">
                      <h5 className="font-bold text-slate-800 text-xs">{item.productTitle}</h5>
                      <p className="text-[11px] text-slate-500 font-semibold">Qty: {item.quantity} • Price: ₹{item.price.toLocaleString()}</p>
                    </div>
                    <span className="font-extrabold text-slate-900 text-sm">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
