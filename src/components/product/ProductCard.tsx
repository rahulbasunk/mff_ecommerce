import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { useWishlistStore } from '../../store/wishlistStore';
import { useCartStore } from '../../store/cartStore';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { isWishlisted, toggle } = useWishlistStore();
  const addItem = useCartStore(s => s.addItem);
  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes?.find(s => s.available)?.label || product.sizes?.[0]?.label || 'M';
    const defaultColor = product.colors?.[0] || { name: 'Black', hex: '#000000' };
    addItem(product, defaultSize, defaultColor, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product);
  };

  const displayImage = isHovered && product.images?.[1] ? product.images[1] : product.images?.[0];

  return (
    <div
      className={`group relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.slug}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden bg-off-white aspect-product flex items-center justify-center">
          {!imageError && displayImage ? (
            <img
              src={displayImage}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.03]"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-off-white text-mid-grey select-none border border-light-grey/40">
              <span className="font-display font-bold text-base tracking-widest text-black/70 mb-1">MFF</span>
              <span className="text-[10px] tracking-wider uppercase text-mid-grey text-center truncate max-w-full px-2">
                {product.name}
              </span>
              <span className="text-[8px] tracking-[0.25em] text-dark-grey/40 uppercase mt-1">Madras Roots</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.isNew && (
              <span className="bg-black text-white text-[9px] tracking-widest px-2 py-0.5 uppercase font-semibold">
                New
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-dark-grey text-white text-[9px] tracking-widest px-2 py-0.5 uppercase font-semibold">
                Best Seller
              </span>
            )}
            {product.discount >= 30 && !product.isNew && !product.isBestSeller && (
              <span className="bg-black text-white text-[9px] tracking-widest px-2 py-0.5 uppercase font-semibold">
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center z-10 transition-all duration-200 ${
              wishlisted ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              size={18}
              strokeWidth={1.5}
              className={wishlisted ? 'fill-black text-black' : 'fill-white/70 text-dark-grey'}
            />
          </button>

          {/* Quick Add */}
          <div className={`absolute bottom-0 left-0 right-0 z-10 transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}>
            <button
              onClick={handleQuickAdd}
              className="w-full bg-black text-white text-[10px] tracking-widest uppercase py-3 font-semibold hover:bg-dark-grey transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag size={12} />
              Quick Add
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-3 space-y-1.5">
          <h3 className="text-sm font-semibold text-black leading-tight group-hover:opacity-70 transition-opacity truncate">
            {product.name}
          </h3>

          {/* Colors */}
          <div className="flex gap-1.5 items-center">
            {product.colors && product.colors.slice(0, 4).map(color => (
              <span
                key={color.name}
                className="w-3.5 h-3.5 rounded-full border border-light-grey inline-block"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {product.colors && product.colors.length > 4 && (
              <span className="text-[10px] text-mid-grey">+{product.colors.length - 4}</span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold">₹{product.price.toLocaleString()}</span>
            <span className="text-xs text-mid-grey line-through">₹{product.originalPrice.toLocaleString()}</span>
            <span className="text-xs text-dark-grey font-medium">({product.discount}% off)</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
