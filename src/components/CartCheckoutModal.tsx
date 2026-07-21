import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShieldCheck,
  CreditCard,
  Building,
  Smartphone,
  Truck,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Lock,
  Zap,
  MapPin
} from 'lucide-react';
import { CartItem, User, Order } from '../types';

interface CartCheckoutModalProps {
  cartItems: CartItem[];
  user: User;
  onClose: () => void;
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onOrderSuccess: (order: Order) => void;
}

export const CartCheckoutModal: React.FC<CartCheckoutModalProps> = ({
  cartItems,
  user,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderSuccess
}) => {
  const [step, setStep] = useState<'cart' | 'address' | 'payment'>('cart');
  const [selectedAddress, setSelectedAddress] = useState(user.savedAddresses[0] || {
    id: 'addr-default',
    fullName: user.name,
    phone: user.phone,
    pincode: '400001',
    addressLine: 'Flat 402, Sunshine Heights, Marine Drive',
    city: 'Mumbai',
    state: 'Maharashtra',
    isDefault: true
  });

  const [paymentMethod, setPaymentMethod] = useState<'RAZORPAY' | 'UPI' | 'CARD' | 'COD'>('RAZORPAY');

  // Razorpay Simulation State
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Price calculations
  const totalMRP = cartItems.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
  const totalSellingPrice = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalDiscount = totalMRP - totalSellingPrice;
  const superCoinDiscount = Math.min(user.superCoins, 100); // 1 coin = 1 rupee up to 100
  const finalAmount = Math.max(0, totalSellingPrice - superCoinDiscount);

  // Handle Order Placement
  const handlePlaceOrder = async () => {
    if (paymentMethod === 'RAZORPAY') {
      setShowRazorpayModal(true);
      return;
    }

    await finalizeOrder(paymentMethod, 'PAID');
  };

  const finalizeOrder = async (method: string, status: 'PAID' | 'PENDING') => {
    try {
      const orderItems = cartItems.map(item => ({
        productId: item.product.id,
        productTitle: item.product.title,
        productImage: item.product.images[0],
        price: item.product.price,
        quantity: item.quantity
      }));

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: orderItems,
          totalAmount: finalAmount,
          discountAmount: totalDiscount,
          shippingAddress: selectedAddress,
          paymentMethod: method
        })
      });

      const newOrder: Order = await response.json();
      onClearCart();
      onOrderSuccess(newOrder);
    } catch (err) {
      console.error('Error placing order:', err);
    }
  };

  const handleSimulateRazorpayPay = () => {
    setPaymentProcessing(true);
    setTimeout(() => {
      setPaymentProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        setShowRazorpayModal(false);
        finalizeOrder('RAZORPAY', 'PAID');
      }, 1200);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 max-h-[92vh] flex flex-col">
        {/* Header bar */}
        <div className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <span className="text-xl font-black italic">ShopKart</span>
            <span className="text-xs bg-blue-800 text-blue-100 font-bold px-2 py-0.5 rounded">
              Secure Checkout
            </span>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-blue-700 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Checkout Steps Progress Bar */}
        <div className="bg-slate-100 px-6 py-3 border-b border-slate-200 flex items-center justify-around text-xs font-bold text-slate-500">
          <span className={`flex items-center gap-1.5 ${step === 'cart' ? 'text-blue-600 font-extrabold' : 'text-emerald-600'}`}>
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">1</span> Cart Items
          </span>
          <span>→</span>
          <span className={`flex items-center gap-1.5 ${step === 'address' ? 'text-blue-600 font-extrabold' : step === 'payment' ? 'text-emerald-600' : ''}`}>
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">2</span> Delivery Address
          </span>
          <span>→</span>
          <span className={`flex items-center gap-1.5 ${step === 'payment' ? 'text-blue-600 font-extrabold' : ''}`}>
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">3</span> Payment
          </span>
        </div>

        {/* Modal Body */}
        {cartItems.length === 0 ? (
          <div className="p-12 text-center space-y-4 my-auto">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto text-blue-600">
              <Truck className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-black text-slate-800">Your ShopKart Cart is Empty!</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Explore thousands of products with unbeatable Big Billion Days discounts and 3D interactive previews.
            </p>
            <button
              onClick={onClose}
              className="bg-blue-600 text-white font-extrabold px-6 py-2.5 rounded-lg text-xs uppercase tracking-wider hover:bg-blue-700"
            >
              Start Shopping Now
            </button>
          </div>
        ) : (
          <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content Area (Steps) */}
            <div className="lg:col-span-2 space-y-4">
              {step === 'cart' && (
                <div className="space-y-3">
                  <h3 className="font-extrabold text-slate-800 text-sm">Shopping Cart ({cartItems.length} items)</h3>
                  {cartItems.map(item => (
                    <div key={item.product.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-4">
                      <img src={item.product.images[0]} alt="" className="w-16 h-16 object-contain bg-white rounded-lg p-1 border" />
                      <div className="flex-1 space-y-1">
                        <h4 className="font-bold text-slate-800 text-xs line-clamp-1">{item.product.title}</h4>
                        <p className="text-[11px] text-slate-500 font-semibold">{item.product.brand}</p>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-slate-900 text-sm">₹{item.product.price.toLocaleString()}</span>
                          <span className="text-[11px] text-slate-400 line-through">₹{item.product.originalPrice.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 hover:bg-slate-100 text-slate-600"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 font-extrabold text-xs text-slate-800">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:bg-slate-100 text-slate-600"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Remove Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => setStep('address')}
                      className="bg-orange-600 hover:bg-orange-500 text-white font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-md"
                    >
                      <span>Proceed to Delivery</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 'address' && (
                <div className="space-y-4">
                  <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600" /> Select Delivery Address
                  </h3>

                  <div className="p-4 bg-blue-50/60 rounded-xl border-2 border-blue-600 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-slate-900 text-sm">{selectedAddress.fullName}</span>
                      <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        HOME
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">{selectedAddress.addressLine}, {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.pincode}</p>
                    <p className="text-xs text-slate-500 font-bold">Mobile: {selectedAddress.phone}</p>
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <button
                      onClick={() => setStep('cart')}
                      className="text-xs font-bold text-slate-600 hover:underline"
                    >
                      ← Back to Cart
                    </button>
                    <button
                      onClick={() => setStep('payment')}
                      className="bg-orange-600 hover:bg-orange-500 text-white font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-md"
                    >
                      <span>Continue to Payment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 'payment' && (
                <div className="space-y-4">
                  <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                    <Lock className="w-4 h-4 text-emerald-600" /> Payment Options
                  </h3>

                  <div className="space-y-2">
                    {[
                      { id: 'RAZORPAY', name: 'Razorpay Instant Gateway (UPI, Cards, NetBanking)', desc: 'Fast, secure & encrypted checkout with instant verification', icon: ShieldCheck, badge: 'RECOMMENDED' },
                      { id: 'UPI', name: 'Flipkart UPI / GPay / PhonePe', desc: 'Scan & Pay instantly using any UPI app', icon: Smartphone },
                      { id: 'CARD', name: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay, Maestro', icon: CreditCard },
                      { id: 'COD', name: 'Cash on Delivery', desc: 'Pay with cash or UPI upon package arrival', icon: Truck }
                    ].map(opt => (
                      <div
                        key={opt.id}
                        onClick={() => setPaymentMethod(opt.id as any)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                          paymentMethod === opt.id
                            ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === opt.id}
                          onChange={() => setPaymentMethod(opt.id as any)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <opt.icon className="w-4 h-4 text-blue-600" />
                            <span className="font-bold text-slate-900 text-xs">{opt.name}</span>
                            {opt.badge && (
                              <span className="bg-emerald-600 text-white text-[9px] font-black px-1.5 py-0.2 rounded">
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <button
                      onClick={() => setStep('address')}
                      className="text-xs font-bold text-slate-600 hover:underline"
                    >
                      ← Back to Address
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider shadow-lg flex items-center gap-2"
                    >
                      <Zap className="w-4 h-4 fill-slate-900" /> Pay & Place Order (₹{finalAmount.toLocaleString()})
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Price Details Sidebar */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 h-fit space-y-4">
              <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-200 pb-2">
                Price Details
              </h4>

              <div className="space-y-2.5 text-xs text-slate-700">
                <div className="flex justify-between">
                  <span>Price ({cartItems.length} items)</span>
                  <span>₹{totalMRP.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount</span>
                  <span>- ₹{totalDiscount.toLocaleString()}</span>
                </div>
                {superCoinDiscount > 0 && (
                  <div className="flex justify-between text-amber-700 font-bold">
                    <span>SuperCoins Offer Applied</span>
                    <span>- ₹{superCoinDiscount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="text-emerald-600 font-bold">FREE</span>
                </div>

                <div className="border-t border-slate-200 pt-3 flex justify-between font-black text-sm text-slate-900">
                  <span>Total Amount</span>
                  <span>₹{finalAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-emerald-50 text-emerald-700 text-[11px] font-bold p-2.5 rounded-lg border border-emerald-200 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>You saved ₹{(totalDiscount + superCoinDiscount).toLocaleString()} on this order!</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Razorpay Gateway Simulated Modal */}
      {showRazorpayModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white w-full max-w-md rounded-2xl border border-slate-700 p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center font-black text-xs">
                  RZP
                </div>
                <span className="font-black text-sm tracking-wide">Razorpay Gateway</span>
              </div>
              <span className="text-xs text-emerald-400 font-semibold bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                Test Mode Encrypted
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-xs text-slate-400 font-medium">Merchant: <strong className="text-white">ShopKart India Ltd</strong></p>
              <div className="text-2xl font-black text-amber-400">₹{finalAmount.toLocaleString()}</div>
            </div>

            {paymentProcessing ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs font-bold text-slate-300">Processing secure transaction via Razorpay...</p>
              </div>
            ) : paymentSuccess ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <p className="text-sm font-black text-emerald-400">Payment Successful!</p>
                <p className="text-[11px] text-slate-400">Transaction ID: rzp_pay_{Date.now()}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2 text-xs">
                  <label className="font-semibold text-slate-300">Simulated Card Details</label>
                  <input
                    type="text"
                    value="4111 •••• •••• 1111"
                    readOnly
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-slate-200 text-xs font-mono"
                  />
                </div>
                <button
                  onClick={handleSimulateRazorpayPay}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold py-3 rounded-xl text-xs uppercase tracking-wider shadow-lg transition-colors"
                >
                  Pay ₹{finalAmount.toLocaleString()} Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
