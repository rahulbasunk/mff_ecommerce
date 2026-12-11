import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Heart, ShoppingBag, Share2, Star, ChevronLeft, ChevronRight,
  Truck, RotateCcw, Shield, ChevronDown, ZoomIn, MapPin
} from 'lucide-react';
import { useProductStore } from '../store/productStore';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import ProductCard from '../components/product/ProductCard';
import toast from 'react-hot-toast';

const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const allProducts = useProductStore((state) => state.products);
  const product = allProducts.find((p) => p.slug === slug || p.id === slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [deliveryInfo, setDeliveryInfo] = useState('');
  const [expandedSection, setExpandedSection] = useState<string | null>('description');
  const [sizeError, setSizeError] = useState(false);

  const addItem = useCartStore(s => s.addItem);
  const { isWishlisted, toggle } = useWishlistStore();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link to="/" className="btn-primary">Go Home</Link>
        </div>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const similarProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      toast.error('Please select a size');
      return;
    }
    setSizeError(false);
    addItem(product, selectedSize, selectedColor!, quantity);
    toast.success('Added to bag!');
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError(true);
      toast.error('Please select a size');
      return;
    }
    setSizeError(false);
    addItem(product, selectedSize, selectedColor!, quantity);
    window.location.href = '/checkout';
  };

  const checkDelivery = () => {
    if (pincode.length === 6) {
      setDeliveryInfo('Estimated delivery: 3-5 business days');
    } else {
      toast.error('Enter a valid 6-digit pincode');
    }
  };

  const toggleSection = (s: string) => setExpandedSection(expandedSection === s ? null : s);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-4">
        <nav className="text-xs text-mid-grey flex items-center gap-2">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-black transition-colors capitalize">
            {product.category.replace(/-/g, ' ')}
          </Link>
          <span>/</span>
          <span className="text-black truncate max-w-[200px]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* LEFT: Image Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-3">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
              {product.images?.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`shrink-0 w-16 md:w-20 aspect-product bg-off-white overflow-hidden border-2 transition-all ${
                    selectedImage === i ? 'border-black' : 'border-transparent'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${i + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 relative group">
              <div className="relative overflow-hidden bg-off-white aspect-product flex items-center justify-center">
                {product.images?.[selectedImage] ? (
                  <img
                    src={product.images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-off-white text-mid-grey">
                    <span className="font-display font-bold text-xl text-black/60 mb-2">MFF</span>
                    <span className="text-xs uppercase tracking-widest">{product.name}</span>
                  </div>
                )}
                <button className="absolute top-4 right-4 w-9 h-9 bg-white/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn size={16} />
                </button>
              </div>

              {/* Image Nav */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImage(i => Math.max(0, i - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                    disabled={selectedImage === 0}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setSelectedImage(i => Math.min(product.images.length - 1, i + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
                    disabled={selectedImage === product.images.length - 1}
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* RIGHT: Product Info */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            {/* Badges */}
            <div className="flex gap-2 mb-3">
              {product.isNew && (
                <span className="bg-black text-white text-[9px] tracking-widest px-2.5 py-1 uppercase font-semibold">New</span>
              )}
              {product.isBestSeller && (
                <span className="border border-black text-black text-[9px] tracking-widest px-2.5 py-1 uppercase font-semibold">Best Seller</span>
              )}
            </div>

            <h1 className="text-2xl md:text-3xl font-display font-semibold tracking-tight mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill={i < Math.floor(product.rating!) ? 'black' : 'none'} className="text-black" />
                  ))}
                </div>
                <span className="text-xs text-mid-grey">{product.rating} ({product.reviewCount} reviews)</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold">₹{product.price.toLocaleString()}</span>
              <span className="text-mid-grey text-base line-through">₹{product.originalPrice.toLocaleString()}</span>
              <span className="bg-off-white text-dark-grey text-xs font-bold px-2.5 py-1">{product.discount}% OFF</span>
            </div>

            {/* Color Selection */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold tracking-widest uppercase">Colour: <span className="font-normal text-dark-grey">{selectedColor?.name}</span></span>
              </div>
              <div className="flex gap-2">
                {product.colors.map(color => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all duration-150 ${
                      selectedColor?.name === color.name ? 'border-black scale-110' : 'border-transparent hover:border-dark-grey'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-semibold tracking-widest uppercase ${sizeError ? 'text-red-500' : ''}`}>
                  {sizeError ? 'Please select a size' : 'Size'}
                </span>
                <button className="text-xs text-mid-grey underline underline-offset-2 hover:text-black transition-colors">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size.label}
                    onClick={() => { if (size.available) { setSelectedSize(size.label); setSizeError(false); }}}
                    disabled={!size.available}
                    className={`min-w-[52px] px-3 py-2.5 text-xs font-medium border transition-all duration-150 ${
                      selectedSize === size.label
                        ? 'bg-black text-white border-black'
                        : size.available
                        ? 'border-light-grey hover:border-black'
                        : 'border-light-grey text-light-grey cursor-not-allowed line-through'
                    } ${sizeError && !selectedSize ? 'border-red-300' : ''}`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <span className="text-xs font-semibold tracking-widest uppercase mb-3 block">Quantity</span>
              <div className="flex items-center border border-light-grey w-fit">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-off-white transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-off-white transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                className="flex-1 btn-primary text-center flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} /> Add to Bag
              </button>
              <button
                onClick={() => toggle(product)}
                className={`w-12 h-12 border flex items-center justify-center transition-all duration-200 ${
                  wishlisted ? 'bg-black text-white border-black' : 'border-light-grey hover:border-black'
                }`}
              >
                <Heart size={18} strokeWidth={1.5} fill={wishlisted ? 'white' : 'none'} />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              className="btn-secondary w-full text-center mb-8"
            >
              Buy Now
            </button>

            {/* Delivery Check */}
            <div className="border border-light-grey p-4 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={15} strokeWidth={1.5} />
                <span className="text-xs font-semibold tracking-wider uppercase">Check Delivery</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter Pincode"
                  value={pincode}
                  onChange={e => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="flex-1 border border-light-grey px-3 py-2 text-sm outline-none focus:border-black transition-colors"
                />
                <button
                  onClick={checkDelivery}
                  className="px-4 text-xs font-semibold tracking-wider uppercase border border-black hover:bg-black hover:text-white transition-all"
                >
                  Check
                </button>
              </div>
              {deliveryInfo && (
                <div className="mt-2 flex items-center gap-2 text-xs text-dark-grey">
                  <Truck size={12} />
                  {deliveryInfo} · Free shipping above ₹999
                </div>
              )}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 mb-6 text-center">
              {[
                { icon: Truck, label: 'Free Delivery\nabove ₹999' },
                { icon: RotateCcw, label: 'Easy\nReturns' },
                { icon: Shield, label: 'Secure\nPayment' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="border border-light-grey p-3">
                  <Icon size={18} strokeWidth={1.5} className="mx-auto mb-1.5" />
                  <p className="text-[10px] text-mid-grey leading-tight whitespace-pre-line">{label}</p>
                </div>
              ))}
            </div>

            {/* Accordion Details */}
            {[
              {
                key: 'description',
                label: 'Product Description',
                content: (
                  <div className="text-sm text-dark-grey leading-relaxed space-y-2">
                    <p>{product.description}</p>
                    {product.fit && <p><strong>Fit:</strong> {product.fit}</p>}
                    {product.fabric && <p><strong>Fabric:</strong> {product.fabric}</p>}
                  </div>
                ),
              },
              {
                key: 'sizing',
                label: 'Size & Fit',
                content: (
                  <div className="text-sm text-dark-grey leading-relaxed">
                    <p className="mb-2">Model is 6'1" and wears size M. {product.fit} — fits true to size.</p>
                    <p>XS: Chest 34-36" | S: 36-38" | M: 38-40" | L: 40-42" | XL: 42-44" | XXL: 44-46"</p>
                  </div>
                ),
              },
              {
                key: 'delivery',
                label: 'Delivery & Returns',
                content: (
                  <div className="text-sm text-dark-grey leading-relaxed space-y-1.5">
                    <p>• Standard delivery: 3-5 business days</p>
                    <p>• Express delivery: 1-2 business days (₹99)</p>
                    <p>• Free delivery on orders above ₹999</p>
                    <p>• Easy 15-day returns</p>
                  </div>
                ),
              },
            ].map(({ key, label, content }) => (
              <div key={key} className="border-t border-light-grey">
                <button
                  onClick={() => toggleSection(key)}
                  className="w-full flex items-center justify-between py-4 text-xs font-semibold tracking-widest uppercase hover:opacity-70 transition-opacity"
                >
                  {label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${expandedSection === key ? 'rotate-180' : ''}`}
                  />
                </button>
                {expandedSection === key && (
                  <div className="pb-5">{content}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-display font-semibold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {similarProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
