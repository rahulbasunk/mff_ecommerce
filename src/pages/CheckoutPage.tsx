import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { Check, ChevronRight, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

const STEPS = ['Delivery', 'Order Summary', 'Payment', 'Confirmation'];

const CheckoutPage: React.FC = () => {
  const { items, getSubtotal, getTotal, couponCode, couponDiscount, applyCoupon, removeCoupon, clearCart } = useCartStore();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: '', phone: '', line1: '', city: '', state: '', pincode: '' });
  const [coupon, setCoupon] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [ordered, setOrdered] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = getSubtotal();
  const discountAmt = couponDiscount > 0 ? subtotal * couponDiscount / 100 : 0;
  const delivery = subtotal >= 999 ? 0 : 99;
  const total = subtotal - discountAmt + delivery;

  const handleApplyCoupon = () => {
    if (applyCoupon(coupon)) {
      toast.success(`Coupon applied! ${couponDiscount}% off`);
    } else {
      toast.error('Invalid coupon code');
    }
  };

  const handlePlaceOrder = () => {
    const id = `MFF-${Date.now().toString().slice(-6)}`;
    setOrderId(id);
    setStep(3);
    setOrdered(true);
    clearCart();
  };

  if (items.length === 0 && !ordered) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4">Your bag is empty</h2>
          <Link to="/" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-off-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-10">
        {/* Progress */}
        <div className="flex items-center justify-center mb-10">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 flex items-center justify-center text-xs font-bold border-2 transition-all ${
                  i < step ? 'bg-black text-white border-black' :
                  i === step ? 'border-black text-black' :
                  'border-light-grey text-mid-grey'
                }`}>
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className="text-[10px] tracking-wider uppercase mt-1.5 font-medium hidden md:block text-mid-grey">{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`h-px w-16 md:w-24 mx-2 transition-colors ${i < step ? 'bg-black' : 'bg-light-grey'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step 0: Delivery Address */}
        {step === 0 && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold mb-6">Delivery Address</h2>
            <div className="bg-white p-6 md:p-8 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs tracking-widest uppercase font-medium text-mid-grey mb-1.5 block">Full Name *</label>
                  <input className="input-field" value={address.name} onChange={e => setAddress({...address, name: e.target.value})} placeholder="Your name" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase font-medium text-mid-grey mb-1.5 block">Phone *</label>
                  <input className="input-field" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} placeholder="10-digit number" />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase font-medium text-mid-grey mb-1.5 block">Address Line 1 *</label>
                <input className="input-field" value={address.line1} onChange={e => setAddress({...address, line1: e.target.value})} placeholder="House/Flat/Office No., Building, Area" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs tracking-widest uppercase font-medium text-mid-grey mb-1.5 block">City *</label>
                  <input className="input-field" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} placeholder="City" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase font-medium text-mid-grey mb-1.5 block">State *</label>
                  <input className="input-field" value={address.state} onChange={e => setAddress({...address, state: e.target.value})} placeholder="State" />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase font-medium text-mid-grey mb-1.5 block">Pincode *</label>
                  <input className="input-field" value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} placeholder="6 digits" maxLength={6} />
                </div>
              </div>
              <button
                onClick={() => {
                  if (!address.name || !address.phone || !address.line1 || !address.city || !address.pincode) {
                    toast.error('Please fill all required fields');
                    return;
                  }
                  setStep(1);
                }}
                className="btn-primary w-full text-center mt-4"
              >
                Continue to Order Summary
              </button>
            </div>
          </div>
        )}

        {/* Step 1: Order Summary */}
        {step === 1 && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
            <div className="bg-white p-6 md:p-8">
              <div className="divide-y divide-off-white mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4 py-4">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-20 object-cover bg-off-white" />
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{item.product.name}</div>
                      <div className="text-xs text-mid-grey mt-0.5">Size: {item.size} · Color: {item.color.name} · Qty: {item.quantity}</div>
                      <div className="text-sm font-bold mt-1">₹{(item.product.price * item.quantity).toLocaleString()}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              {!couponCode ? (
                <div className="flex gap-2 mb-6">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-mid-grey" />
                    <input
                      className="input-field pl-9"
                      placeholder="Coupon code (try MFF10)"
                      value={coupon}
                      onChange={e => setCoupon(e.target.value.toUpperCase())}
                    />
                  </div>
                  <button onClick={handleApplyCoupon} className="btn-secondary whitespace-nowrap">Apply</button>
                </div>
              ) : (
                <div className="flex items-center justify-between mb-6 bg-off-white px-4 py-3">
                  <span className="text-sm font-medium text-green-700">"{couponCode}" applied — {couponDiscount}% off</span>
                  <button onClick={removeCoupon} className="text-xs text-mid-grey hover:text-black">Remove</button>
                </div>
              )}

              {/* Totals */}
              <div className="space-y-2 border-t border-off-white pt-4">
                <div className="flex justify-between text-sm"><span className="text-dark-grey">Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
                {discountAmt > 0 && <div className="flex justify-between text-sm text-green-600"><span>Discount</span><span>-₹{Math.round(discountAmt).toLocaleString()}</span></div>}
                <div className="flex justify-between text-sm"><span className="text-dark-grey">Delivery</span><span className={delivery === 0 ? 'text-green-600' : ''}>{delivery === 0 ? 'FREE' : `₹${delivery}`}</span></div>
                <div className="flex justify-between font-bold text-base pt-2 border-t border-off-white"><span>Total</span><span>₹{Math.round(total).toLocaleString()}</span></div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(0)} className="btn-secondary flex-shrink-0">Back</button>
                <button onClick={() => setStep(2)} className="btn-primary flex-1 text-center">Proceed to Payment</button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold mb-6">Payment Method</h2>
            <div className="bg-white p-6 md:p-8 space-y-3">
              {[
                { value: 'upi', label: 'UPI', desc: 'Google Pay, PhonePe, Paytm' },
                { value: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
                { value: 'netbanking', label: 'Net Banking', desc: 'All major banks supported' },
                { value: 'cod', label: 'Cash on Delivery', desc: '₹50 COD charge applies' },
              ].map(opt => (
                <label key={opt.value} className={`flex items-start gap-4 p-4 border cursor-pointer transition-all ${paymentMethod === opt.value ? 'border-black bg-off-white' : 'border-light-grey hover:border-dark-grey'}`}>
                  <input type="radio" name="payment" value={opt.value} checked={paymentMethod === opt.value} onChange={e => setPaymentMethod(e.target.value)} className="mt-0.5 accent-black" />
                  <div>
                    <div className="text-sm font-semibold">{opt.label}</div>
                    <div className="text-xs text-mid-grey">{opt.desc}</div>
                  </div>
                </label>
              ))}

              {paymentMethod === 'upi' && (
                <input
                  className="input-field"
                  placeholder="Enter UPI ID (e.g., name@upi)"
                  value={upiId}
                  onChange={e => setUpiId(e.target.value)}
                />
              )}

              <div className="flex gap-3 pt-4">
                <button onClick={() => setStep(1)} className="btn-secondary flex-shrink-0">Back</button>
                <button
                  onClick={handlePlaceOrder}
                  className="btn-primary flex-1 text-center"
                >
                  Place Order — ₹{Math.round(total).toLocaleString()}
                </button>
              </div>

              <p className="text-xs text-mid-grey text-center pt-2">
                🔒 Payments secured by Razorpay. This is a demo — no real payment is processed.
              </p>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div className="max-w-lg mx-auto text-center py-12">
            <div className="w-16 h-16 bg-black text-white flex items-center justify-center mx-auto mb-6">
              <Check size={28} />
            </div>
            <h2 className="text-3xl font-display font-bold mb-2">Order Placed!</h2>
            <p className="text-mid-grey mb-2">Thank you for shopping with MFF</p>
            <p className="text-sm font-medium mb-8">Order ID: <span className="font-bold">{orderId}</span></p>
            <p className="text-sm text-mid-grey mb-10 max-w-sm mx-auto">
              You'll receive a confirmation email shortly. Your order will be delivered in 3–5 business days.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/account" className="btn-secondary">Track Order</Link>
              <Link to="/" className="btn-primary">Continue Shopping</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;
