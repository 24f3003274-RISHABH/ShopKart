import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Package,
  Plus,
  Trash2,
  Edit,
  TrendingUp,
  DollarSign,
  Users,
  Box,
  Truck,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';
import { Product, Order, AdminAnalytics } from '../types';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  analytics: AdminAnalytics | null;
  onAddProduct: (p: Partial<Product>) => void;
  onUpdateProduct: (id: string, updates: Partial<Product>) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: Order['orderStatus']) => void;
  onBackToShop: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  analytics,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onBackToShop
}) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders'>('analytics');
  const [showAddModal, setShowAddModal] = useState(false);

  // New product form
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('Mobiles & Tablets');
  const [price, setPrice] = useState('49999');
  const [originalPrice, setOriginalPrice] = useState('59999');
  const [modelType, setModelType] = useState<Product['modelType']>('smartphone');
  const [modelColor, setModelColor] = useState('#3B82F6');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80');

  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProduct({
      title,
      brand,
      category,
      price: Number(price),
      originalPrice: Number(originalPrice),
      modelType,
      modelColor,
      images: [imageUrl]
    });
    setShowAddModal(false);
    setTitle('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Top Admin Header */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={onBackToShop}
            className="text-xs font-bold text-blue-400 hover:underline flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Storefront
          </button>
          <h1 className="text-2xl font-black flex items-center gap-2">
            <SlidersHorizontal className="w-6 h-6 text-amber-400" /> ShopKart Admin Portal
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage catalog inventory, process order fulfillment, and analyze revenue.</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-slate-800 p-1.5 rounded-xl border border-slate-700">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'analytics' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'products' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'orders' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Orders ({orders.length})
          </button>
        </div>
      </div>

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Total Revenue</p>
                <p className="text-xl font-black text-slate-900">₹{analytics?.totalRevenue.toLocaleString() || '1,27,990'}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Total Orders</p>
                <p className="text-xl font-black text-slate-900">{orders.length}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center font-bold">
                <Box className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Active Catalog</p>
                <p className="text-xl font-black text-slate-900">{products.length} Items</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase">Active Shoppers</p>
                <p className="text-xl font-black text-slate-900">1,420</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Products CRUD Tab */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200">
            <h3 className="font-extrabold text-slate-900 text-sm">Product Inventory Catalog</h3>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-2 shadow-sm"
            >
              <Plus className="w-4 h-4" /> Add New Product
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                <div className="flex items-start gap-3">
                  <img src={p.images[0]} alt="" className="w-16 h-16 object-contain bg-slate-50 rounded-xl p-1 border" />
                  <div className="space-y-1 flex-1">
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{p.category}</span>
                    <h4 className="font-bold text-slate-800 text-xs line-clamp-1">{p.title}</h4>
                    <p className="text-sm font-black text-slate-900">₹{p.price.toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <span className="font-semibold text-slate-500">Stock: {p.stock}</span>
                  <button
                    onClick={() => onDeleteProduct(p.id)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg font-bold flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders Processing Tab */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <h3 className="font-extrabold text-slate-900 text-sm">Order Fulfillment & Delivery Status</h3>
          <div className="space-y-4">
            {orders.map(ord => (
              <div key={ord.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono font-bold text-slate-900">{ord.orderNumber}</p>
                  <p className="text-xs text-slate-500">{ord.shippingAddress.fullName} • ₹{ord.totalAmount.toLocaleString()}</p>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                    Payment: {ord.paymentStatus}
                  </span>
                </div>

                {/* Status Dropdown */}
                <div className="flex items-center gap-3">
                  <label className="text-xs font-bold text-slate-600">Status:</label>
                  <select
                    value={ord.orderStatus}
                    onChange={e => onUpdateOrderStatus(ord.id, e.target.value as any)}
                    className="border border-slate-300 rounded-lg text-xs font-bold p-2 bg-slate-50 text-slate-800"
                  >
                    <option value="PLACED">Placed</option>
                    <option value="PACKED">Packed</option>
                    <option value="SHIPPED">Shipped</option>
                    <option value="OUT_FOR_DELIVERY">Out For Delivery</option>
                    <option value="DELIVERED">Delivered</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <form onSubmit={handleCreateProductSubmit} className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-black text-slate-900">Add New Product to ShopKart</h3>

            <input
              type="text"
              placeholder="Product Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full border p-2.5 rounded-lg text-xs font-medium"
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Brand"
                value={brand}
                onChange={e => setBrand(e.target.value)}
                className="border p-2.5 rounded-lg text-xs font-medium"
                required
              />
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="border p-2.5 rounded-lg text-xs font-medium"
              >
                <option value="Mobiles & Tablets">Mobiles & Tablets</option>
                <option value="Laptops & Audio">Laptops & Audio</option>
                <option value="Fashion & Sneakers">Fashion & Sneakers</option>
                <option value="Home & Appliances">Home & Appliances</option>
                <option value="Smartwatches & Tech">Smartwatches & Tech</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Selling Price (INR)"
                value={price}
                onChange={e => setPrice(e.target.value)}
                className="border p-2.5 rounded-lg text-xs font-medium"
                required
              />
              <input
                type="number"
                placeholder="MRP Original Price"
                value={originalPrice}
                onChange={e => setOriginalPrice(e.target.value)}
                className="border p-2.5 rounded-lg text-xs font-medium"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 block mb-1">3D Model Mesh Type</label>
                <select
                  value={modelType}
                  onChange={e => setModelType(e.target.value as any)}
                  className="w-full border p-2.5 rounded-lg text-xs font-medium"
                >
                  <option value="smartphone">Smartphone</option>
                  <option value="laptop">Laptop</option>
                  <option value="headphones">Headphones</option>
                  <option value="smartwatch">Smartwatch</option>
                  <option value="tv">Television</option>
                  <option value="sneaker">Sneaker</option>
                  <option value="gadget">Gadget</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 block mb-1">Model Color</label>
                <input
                  type="color"
                  value={modelColor}
                  onChange={e => setModelColor(e.target.value)}
                  className="w-full h-10 border rounded-lg p-1 cursor-pointer"
                />
              </div>
            </div>

            <input
              type="url"
              placeholder="Image URL"
              value={imageUrl}
              onChange={e => setImageUrl(e.target.value)}
              className="w-full border p-2.5 rounded-lg text-xs font-medium"
              required
            />

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:underline"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white font-bold px-5 py-2 rounded-xl text-xs hover:bg-blue-700"
              >
                Create Product
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
