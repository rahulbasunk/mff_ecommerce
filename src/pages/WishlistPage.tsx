import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';
import toast from 'react-hot-toast';

const WishlistPage: React.FC = () => {
  const { items, removeItem } = useWishlistStore();
  const addItem = useCartStore(s => s.addItem);

  const handleMoveToCart = (product: typeof items[0]) => {
    const defaultSize = product.sizes.find(s => s.available)?.label || product.sizes[0]?.label || 'M';
    addItem(product, defaultSize, product.colors[0], 1);
    removeItem(product.id);
    toast.success('Moved to bag!');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold tracking-tight">My Wishlist</h1>
          <p className="text-mid-grey text-sm mt-1">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={56} strokeWidth={1} className="mx-auto text-light-grey mb-5" />
            <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
            <p className="text-mid-grey text-sm mb-8">Save items you love for later</p>
            <Link to="/" className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {items.map(product => (
              <div key={product.id} className="group relative">
                <Link to={`/product/${product.slug}`}>
                  <div className="relative overflow-hidden bg-off-white aspect-product">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </Link>
                <div className="mt-3">
                  <Link to={`/product/${product.slug}`}>
                    <h3 className="text-sm font-semibold truncate hover:opacity-70 transition-opacity">{product.name}</h3>
                  </Link>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-bold">₹{product.price.toLocaleString()}</span>
                    <span className="text-xs text-mid-grey line-through">₹{product.originalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleMoveToCart(product)}
                      className="flex-1 bg-black text-white text-[10px] tracking-widest uppercase py-2.5 font-semibold hover:bg-dark-grey transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag size={12} /> Move to Bag
                    </button>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="w-10 border border-light-grey flex items-center justify-center hover:border-black transition-colors"
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
