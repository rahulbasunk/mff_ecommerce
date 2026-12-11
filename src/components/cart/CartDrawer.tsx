import React, { useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';

const CartDrawer: React.FC = () => {
  const { isOpen, items, closeCart, removeItem, updateQuantity, getSubtotal, getTotal, couponCode, couponDiscount } = useCartStore();

  const subtotal = getSubtotal();
  const total = getTotal();
  const delivery = subtotal >= 999 ? 0 : 99;
  const discountAmt = couponDiscount > 0 ? (subtotal * couponDiscount / 100) : 0;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div className="overlay-dark" onClick={closeCart} />
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 animate-slide-in-right flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-light-grey">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="text-sm font-semibold tracking-wider uppercase">
              Bag ({items.reduce((s, i) => s + i.quantity, 0)})
            </span>
          </div>
          <button onClick={closeCart} className="hover:opacity-60 transition-opacity">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <ShoppingBag size={48} strokeWidth={1} className="text-light-grey mb-4" />
              <h3 className="text-lg font-semibold mb-2">Your bag is empty</h3>
              <p className="text-mid-grey text-sm mb-6">Add items to get started</p>
              <button onClick={closeCart} className="btn-primary">Continue Shopping</button>
            </div>
          ) : (
            <div className="divide-y divide-off-white">
              {items.map(item => (
                <div key={item.id} className="flex gap-4 p-5">
                  <Link to={`/product/${item.product.slug}`} onClick={closeCart}>
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-20 h-28 object-cover bg-off-white shrink-0"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.slug}`}
                      onClick={closeCart}
                      className="text-sm font-semibold hover:opacity-70 transition-opacity line-clamp-2"
                    >
                      {item.product.name}
                    </Link>
                    <div className="flex items-center gap-3 mt-1 text-xs text-mid-grey">
                      <span>Size: {item.size}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <span
                          className="w-3 h-3 rounded-full border border-light-grey inline-block"
                          style={{ backgroundColor: item.color.hex }}
                        />
                        {item.color.name}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-light-grey">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-off-white transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-off-white transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold">₹{(item.product.price * item.quantity).toLocaleString()}</div>
                        {item.quantity > 1 && (
                          <div className="text-xs text-mid-grey">₹{item.product.price.toLocaleString()} each</div>
                        )}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-mid-grey hover:text-black transition-colors self-start mt-1"
                  >
                    <Trash2 size={15} strokeWidth={1.5} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-light-grey p-5 space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-dark-grey">Subtotal</span>
                <span className="font-medium">₹{subtotal.toLocaleString()}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount ({couponCode})</span>
                  <span>-₹{discountAmt.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-dark-grey">Delivery</span>
                <span className={delivery === 0 ? 'text-green-600 font-medium' : ''}>
                  {delivery === 0 ? 'FREE' : `₹${delivery}`}
                </span>
              </div>
              {subtotal < 999 && (
                <p className="text-xs text-mid-grey">Add ₹{(999 - subtotal).toLocaleString()} more for free delivery</p>
              )}
              <div className="flex justify-between font-bold text-base pt-2 border-t border-off-white">
                <span>Total</span>
                <span>₹{Math.round(total).toLocaleString()}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="btn-primary w-full text-center flex items-center justify-center gap-2"
            >
              Checkout <ArrowRight size={14} />
            </Link>
            <button
              onClick={closeCart}
              className="w-full text-center text-xs tracking-wider uppercase text-mid-grey hover:text-black transition-colors py-1"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
