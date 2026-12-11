import React, { useState, useRef } from 'react';
import {
  BarChart3,
  Package,
  ShoppingBag,
  Users,
  Tag,
  Star,
  Plus,
  Trash2,
  Edit2,
  Upload,
  Image as ImageIcon,
  RotateCcw,
  Search,
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { Product } from '../types';
import { useProductStore } from '../store/productStore';
import SafeImage from '../components/common/SafeImage';
import toast from 'react-hot-toast';

interface AdminOrder {
  id: string;
  customer: string;
  email: string;
  items: number;
  total: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  paymentMethod: string;
}

interface Coupon {
  id: string;
  code: string;
  discount: number;
  minSpend: number;
  status: 'Active' | 'Expired';
  usageCount: number;
}

const INITIAL_ORDERS: AdminOrder[] = [
  { id: 'MFF-849201', customer: 'Arjun Krishnamurthy', email: 'arjun.k@gmail.com', items: 2, total: 3998, status: 'Shipped', date: '17 Nov 2026', paymentMethod: 'UPI' },
  { id: 'MFF-849200', customer: 'Siddharth Raman', email: 'sid.raman@yahoo.com', items: 1, total: 1799, status: 'Delivered', date: '16 Nov 2026', paymentMethod: 'Card' },
  { id: 'MFF-849199', customer: 'Deepak Varma', email: 'deepak.v@outlook.com', items: 3, total: 5497, status: 'Pending', date: '17 Nov 2026', paymentMethod: 'COD' },
  { id: 'MFF-849198', customer: 'Rohan Narayanan', email: 'rohan.n@gmail.com', items: 2, total: 2798, status: 'Confirmed', date: '15 Nov 2026', paymentMethod: 'UPI' },
  { id: 'MFF-849197', customer: 'Vignesh Swaminathan', email: 'vignesh.s@gmail.com', items: 1, total: 2299, status: 'Delivered', date: '14 Nov 2026', paymentMethod: 'Netbanking' },
];

const INITIAL_COUPONS: Coupon[] = [
  { id: 'c1', code: 'MFF10', discount: 10, minSpend: 999, status: 'Active', usageCount: 421 },
  { id: 'c2', code: 'MADRAS20', discount: 20, minSpend: 1999, status: 'Active', usageCount: 289 },
  { id: 'c3', code: 'NEWMFF', discount: 15, minSpend: 1499, status: 'Active', usageCount: 164 },
  { id: 'c4', code: 'FLASHSALE', discount: 25, minSpend: 2999, status: 'Expired', usageCount: 520 },
];

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'orders' | 'coupons' | 'reviews'>('products');
  
  // Use persistent store for products so changes survive page refreshes!
  const { products: productList, addProduct, updateProduct, deleteProduct, resetToDefault } = useProductStore();

  const [orderList, setOrderList] = useState<AdminOrder[]>(INITIAL_ORDERS);
  const [couponList, setCouponList] = useState<Coupon[]>(INITIAL_COUPONS);
  const [productSearch, setProductSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Add Product Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const addFileInputRef = useRef<HTMLInputElement>(null);
  const [newProd, setNewProd] = useState({
    name: '',
    category: 'linen-shirts',
    price: '',
    originalPrice: '',
    description: '',
    fabric: '100% Linen',
    fit: 'Relaxed Fit',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=800&q=80',
    stock: 50,
  });

  // Edit Product Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const editFileInputRef = useRef<HTMLInputElement>(null);
  const [editProd, setEditProd] = useState({
    name: '',
    category: '',
    price: '',
    originalPrice: '',
    description: '',
    fabric: '',
    fit: '',
    image: '',
    stock: 0,
  });

  // Analytics Stats
  const totalRevenue = orderList.reduce((sum, o) => sum + (o.status !== 'Cancelled' ? o.total : 0), 0) + 248900;
  const totalOrdersCount = orderList.length + 142;
  const totalCustomers = 328;

  // Filtered Products
  const filteredProducts = productList.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase());
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  // Handle local file uploads (Base64 + optional backend static storage)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, isEdit = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file (PNG, JPG, WebP)');
      return;
    }

    // Convert file to Base64 data URL for instant 100% reliable local preview & persistence
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const dataUrl = uploadEvent.target?.result as string;
      if (isEdit) {
        setEditProd((prev) => ({ ...prev, image: dataUrl }));
      } else {
        setNewProd((prev) => ({ ...prev, image: dataUrl }));
      }
      toast.success('Image loaded from computer!');
    };
    reader.readAsDataURL(file);

    // Also attempt uploading to backend API
    const formData = new FormData();
    formData.append('image', file);
    fetch('http://localhost:5000/api/upload', {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.url) {
          if (isEdit) {
            setEditProd((prev) => ({ ...prev, image: data.url }));
          } else {
            setNewProd((prev) => ({ ...prev, image: data.url }));
          }
        }
      })
      .catch((_) => {
        // Base64 already set as reliable fallback
      });
  };

  // Handlers
  const handleDeleteProduct = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteProduct(id);
      
      // Also delete from backend API
      fetch(`http://localhost:5000/api/admin/products/${id}`, { method: 'DELETE' }).catch(() => {});
      toast.success('Product deleted successfully');
    }
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingId(p.id);
    setEditProd({
      name: p.name,
      category: p.category,
      price: String(p.price),
      originalPrice: String(p.originalPrice),
      description: p.description || '',
      fabric: p.fabric || '100% Cotton',
      fit: p.fit || 'Regular Fit',
      image: p.images?.[0] || '',
      stock: p.stock || 50,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId || !editProd.name || !editProd.price) {
      toast.error('Product title and price are required');
      return;
    }

    const price = Number(editProd.price);
    const originalPrice = Number(editProd.originalPrice) || Math.round(price * 1.5);

    const updatedData: Partial<Product> = {
      name: editProd.name,
      slug: editProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: editProd.category,
      price,
      originalPrice,
      description: editProd.description,
      fabric: editProd.fabric,
      fit: editProd.fit,
      images: [editProd.image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'],
      stock: Number(editProd.stock) || 50,
    };

    updateProduct(editingId, updatedData);

    // Sync to backend API
    fetch(`http://localhost:5000/api/admin/products/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData),
    }).catch(() => {});

    setIsEditModalOpen(false);
    toast.success('Product updated successfully!');
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) {
      toast.error('Product name and price are required');
      return;
    }

    const price = Number(newProd.price);
    const origPrice = Number(newProd.originalPrice) || Math.round(price * 1.5);
    const discount = Math.round(((origPrice - price) / origPrice) * 100);

    const created: Product = {
      id: `p${Date.now()}`,
      name: newProd.name,
      slug: newProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: newProd.category,
      price,
      originalPrice: origPrice,
      discount: isNaN(discount) ? 0 : discount,
      description: newProd.description || 'Premium Madras urban menswear staple.',
      fabric: newProd.fabric,
      fit: newProd.fit,
      images: [newProd.image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'],
      colors: [
        { name: 'Black', hex: '#000000' },
        { name: 'White', hex: '#FFFFFF' },
      ],
      sizes: [
        { label: 'S', available: true },
        { label: 'M', available: true },
        { label: 'L', available: true },
        { label: 'XL', available: true },
      ],
      tags: ['new'],
      isNew: true,
      stock: Number(newProd.stock) || 30,
      rating: 4.8,
      reviewCount: 1,
    };

    // Save to persistent product store (saves to localStorage automatically)
    addProduct(created);

    // Sync to backend API
    fetch('http://localhost:5000/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(created),
    }).catch(() => {});

    setIsAddModalOpen(false);
    setNewProd({
      name: '',
      category: 'linen-shirts',
      price: '',
      originalPrice: '',
      description: '',
      fabric: '100% Linen',
      fit: 'Relaxed Fit',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=800&q=80',
      stock: 50,
    });
    toast.success('New product published! Changes are saved.');
  };

  const handleUpdateOrderStatus = (orderId: string, newStatus: AdminOrder['status']) => {
    setOrderList(orderList.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
    toast.success(`Order ${orderId} updated to ${newStatus}`);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = prompt('Enter Coupon Code (e.g. SUMMER30):')?.toUpperCase();
    if (!code) return;
    const discountStr = prompt('Enter Discount % (e.g. 30):');
    const discount = Number(discountStr) || 10;

    const newCoupon: Coupon = {
      id: `c${Date.now()}`,
      code,
      discount,
      minSpend: 999,
      status: 'Active',
      usageCount: 0,
    };
    setCouponList([newCoupon, ...couponList]);
    toast.success(`Coupon ${code} activated!`);
  };

  return (
    <div className="min-h-screen bg-off-white text-black">
      {/* Top Bar */}
      <div className="bg-black text-white px-6 md:px-12 py-4 flex items-center justify-between border-b border-dark-grey">
        <div className="flex items-center gap-4">
          <span className="font-display font-bold tracking-widest text-xl">MFF / ADMIN</span>
          <span className="text-[10px] tracking-[0.3em] uppercase bg-dark-grey px-2 py-0.5 font-mono">
            Control Centre
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs tracking-wider uppercase font-medium">
          <span className="text-white/70">Administrator</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-grey pb-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: 'products', label: `Products (${productList.length})`, icon: Package },
              { key: 'analytics', label: 'Analytics & Sales', icon: BarChart3 },
              { key: 'orders', label: `Orders (${orderList.length})`, icon: ShoppingBag },
              { key: 'coupons', label: `Coupons (${couponList.length})`, icon: Tag },
              { key: 'reviews', label: 'Customer Reviews', icon: Star },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase font-semibold transition-all ${
                  activeTab === key
                    ? 'bg-black text-white'
                    : 'bg-white border border-light-grey text-dark-grey hover:border-black'
                }`}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              if (window.confirm('Reset catalog back to initial 40 products?')) {
                resetToDefault();
                toast.success('Catalog reset to default 40 products');
              }
            }}
            className="text-[11px] uppercase tracking-wider text-mid-grey hover:text-black flex items-center gap-1.5 px-3 py-1.5"
            title="Reset catalog back to initial products"
          >
            <RotateCcw size={13} /> Reset Catalog
          </button>
        </div>

        {/* TAB 1: PRODUCT MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-fade-in">
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 border border-light-grey">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <Search size={16} className="text-mid-grey" />
                <input
                  type="text"
                  placeholder="Search catalog by name or category..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full text-xs outline-none bg-transparent"
                />
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="text-xs border border-light-grey px-3 py-2 outline-none focus:border-black bg-white"
                >
                  <option value="all">All Categories ({productList.length})</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="btn-primary text-xs flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Plus size={14} /> Add Product
                </button>
              </div>
            </div>

            {/* Products Table */}
            <div className="bg-white border border-light-grey overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-off-white uppercase tracking-wider text-mid-grey border-b border-light-grey">
                  <tr>
                    <th className="py-3 px-4">Item</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4">Rating</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-grey">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-off-white/40 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <SafeImage
                            src={p.images[0]}
                            alt={p.name}
                            className="w-10 h-12 object-cover bg-off-white shrink-0 border border-light-grey"
                          />
                          <div>
                            <div className="font-medium text-black">{p.name}</div>
                            <div className="text-[10px] text-mid-grey font-mono">{p.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 capitalize text-dark-grey">{p.category.replace(/-/g, ' ')}</td>
                      <td className="py-3 px-4">
                        <span className="font-bold">₹{p.price.toLocaleString()}</span>
                        <span className="text-[10px] text-mid-grey line-through ml-1.5">
                          ₹{p.originalPrice.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`font-mono text-xs ${
                            p.stock < 30 ? 'text-amber-600 font-bold' : 'text-dark-grey'
                          }`}
                        >
                          {p.stock} units
                        </span>
                      </td>
                      <td className="py-3 px-4 text-mid-grey">★ {p.rating || 4.5}</td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <button
                          onClick={() => handleOpenEditModal(p)}
                          className="p-1.5 text-mid-grey hover:text-black transition-colors"
                          title="Edit product"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          className="p-1.5 text-mid-grey hover:text-red-600 transition-colors"
                          title="Delete product"
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ADD PRODUCT MODAL */}
            {isAddModalOpen && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                <div className="bg-white max-w-lg w-full p-6 md:p-8 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex items-center justify-between border-b border-light-grey pb-3">
                    <h3 className="font-display font-bold text-lg">Add New Product</h3>
                    <button onClick={() => setIsAddModalOpen(false)} className="text-mid-grey hover:text-black text-base">
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
                    <div>
                      <label className="font-semibold uppercase tracking-wider block mb-1">Product Title *</label>
                      <input
                        className="input-field"
                        placeholder="e.g. Grey Linen Relaxed Shirt"
                        value={newProd.name}
                        onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Category *</label>
                        <select
                          className="input-field"
                          value={newProd.category}
                          onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c.slug} value={c.slug}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Stock Quantity</label>
                        <input
                          type="number"
                          className="input-field"
                          value={newProd.stock}
                          onChange={(e) => setNewProd({ ...newProd, stock: Number(e.target.value) })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Selling Price (₹) *</label>
                        <input
                          type="number"
                          className="input-field"
                          placeholder="e.g. 799"
                          value={newProd.price}
                          onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Original Price (₹)</label>
                        <input
                          type="number"
                          className="input-field"
                          placeholder="e.g. 1299"
                          value={newProd.originalPrice}
                          onChange={(e) => setNewProd({ ...newProd, originalPrice: e.target.value })}
                        />
                      </div>
                    </div>

                    {/* Image Upload & URL Section */}
                    <div>
                      <label className="font-semibold uppercase tracking-wider block mb-1">Product Image</label>
                      
                      <div className="flex gap-2 mb-2">
                        <input
                          type="file"
                          ref={addFileInputRef}
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => handleFileChange(e, false)}
                        />
                        <button
                          type="button"
                          onClick={() => addFileInputRef.current?.click()}
                          className="px-4 py-2 bg-black text-white hover:bg-dark-grey text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors"
                        >
                          <Upload size={14} /> Upload from Computer
                        </button>
                      </div>

                      <div className="text-[11px] text-mid-grey mb-1">Or paste an Image URL:</div>
                      <input
                        className="input-field"
                        placeholder="https://... or data:image/..."
                        value={newProd.image}
                        onChange={(e) => setNewProd({ ...newProd, image: e.target.value })}
                      />

                      {/* Image Preview */}
                      {newProd.image && (
                        <div className="mt-2 p-2 border border-light-grey flex items-center gap-3 bg-off-white">
                          <img
                            src={newProd.image}
                            alt="Preview"
                            className="w-12 h-16 object-cover bg-white border border-light-grey"
                            referrerPolicy="no-referrer"
                          />
                          <div className="text-[10px] text-dark-grey truncate">
                            <span className="font-semibold block uppercase">Image Preview</span>
                            <span>Selected image will be displayed on product cards</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Fabric Composition</label>
                        <input
                          className="input-field"
                          placeholder="e.g. 100% Pure Linen"
                          value={newProd.fabric}
                          onChange={(e) => setNewProd({ ...newProd, fabric: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Fit Silhouette</label>
                        <input
                          className="input-field"
                          placeholder="e.g. Relaxed Fit"
                          value={newProd.fit}
                          onChange={(e) => setNewProd({ ...newProd, fit: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-semibold uppercase tracking-wider block mb-1">Description</label>
                      <textarea
                        className="input-field h-20 resize-none"
                        placeholder="Details about craftsmanship, fabric weight, and styling..."
                        value={newProd.description}
                        onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsAddModalOpen(false)}
                        className="btn-secondary flex-1"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn-primary flex-1">
                        Publish Product
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* EDIT PRODUCT MODAL */}
            {isEditModalOpen && (
              <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                <div className="bg-white max-w-lg w-full p-6 md:p-8 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
                  <div className="flex items-center justify-between border-b border-light-grey pb-3">
                    <div>
                      <h3 className="font-display font-bold text-lg">Edit Product</h3>
                      <p className="text-[10px] text-mid-grey">ID: {editingId}</p>
                    </div>
                    <button onClick={() => setIsEditModalOpen(false)} className="text-mid-grey hover:text-black text-base">
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleUpdateProduct} className="space-y-4 text-xs">
                    <div>
                      <label className="font-semibold uppercase tracking-wider block mb-1">Product Title *</label>
                      <input
                        className="input-field"
                        value={editProd.name}
                        onChange={(e) => setEditProd({ ...editProd, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Category *</label>
                        <select
                          className="input-field"
                          value={editProd.category}
                          onChange={(e) => setEditProd({ ...editProd, category: e.target.value })}
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c.slug} value={c.slug}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Stock Quantity</label>
                        <input
                          type="number"
                          className="input-field"
                          value={editProd.stock}
                          onChange={(e) => setEditProd({ ...editProd, stock: Number(e.target.value) })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Selling Price (₹) *</label>
                        <input
                          type="number"
                          className="input-field"
                          value={editProd.price}
                          onChange={(e) => setEditProd({ ...editProd, price: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Original Price (₹)</label>
                        <input
                          type="number"
                          className="input-field"
                          value={editProd.originalPrice}
                          onChange={(e) => setEditProd({ ...editProd, originalPrice: e.target.value })}
                        />
                      </div>
                    </div>

                    {/* Image Upload & URL Section */}
                    <div>
                      <label className="font-semibold uppercase tracking-wider block mb-1">Product Image</label>
                      
                      <div className="flex gap-2 mb-2">
                        <input
                          type="file"
                          ref={editFileInputRef}
                          className="hidden"
                          accept="image/*"
                          onChange={(e) => handleFileChange(e, true)}
                        />
                        <button
                          type="button"
                          onClick={() => editFileInputRef.current?.click()}
                          className="px-4 py-2 bg-black text-white hover:bg-dark-grey text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors"
                        >
                          <Upload size={14} /> Upload from Computer
                        </button>
                      </div>

                      <div className="text-[11px] text-mid-grey mb-1">Or edit Image URL:</div>
                      <input
                        className="input-field"
                        placeholder="https://... or data:image/..."
                        value={editProd.image}
                        onChange={(e) => setEditProd({ ...editProd, image: e.target.value })}
                      />

                      {/* Image Preview */}
                      {editProd.image && (
                        <div className="mt-2 p-2 border border-light-grey flex items-center gap-3 bg-off-white">
                          <img
                            src={editProd.image}
                            alt="Preview"
                            className="w-12 h-16 object-cover bg-white border border-light-grey"
                            referrerPolicy="no-referrer"
                          />
                          <div className="text-[10px] text-dark-grey truncate">
                            <span className="font-semibold block uppercase">Updated Image Preview</span>
                            <span>Live preview of current image</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Fabric Composition</label>
                        <input
                          className="input-field"
                          value={editProd.fabric}
                          onChange={(e) => setEditProd({ ...editProd, fabric: e.target.value })}
                        />
                      </div>

                      <div>
                        <label className="font-semibold uppercase tracking-wider block mb-1">Fit Silhouette</label>
                        <input
                          className="input-field"
                          value={editProd.fit}
                          onChange={(e) => setEditProd({ ...editProd, fit: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-semibold uppercase tracking-wider block mb-1">Description</label>
                      <textarea
                        className="input-field h-20 resize-none"
                        value={editProd.description}
                        onChange={(e) => setEditProd({ ...editProd, description: e.target.value })}
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setIsEditModalOpen(false)}
                        className="btn-secondary flex-1"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn-primary flex-1">
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ANALYTICS & OVERVIEW */}
        {activeTab === 'analytics' && (
          <div className="space-y-8 animate-fade-in">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, change: '+18.4% vs last mo', icon: BarChart3 },
                { title: 'Total Orders', value: totalOrdersCount, change: '+12.1% this week', icon: ShoppingBag },
                { title: 'Active Products', value: productList.length, change: '13 Categories live', icon: Package },
                { title: 'Total Customers', value: totalCustomers, change: '+34 new today', icon: Users },
              ].map((card, i) => (
                <div key={i} className="bg-white border border-light-grey p-6 space-y-2">
                  <div className="flex items-center justify-between text-mid-grey">
                    <span className="text-[11px] tracking-widest uppercase font-medium">{card.title}</span>
                    <card.icon size={16} />
                  </div>
                  <div className="text-2xl font-bold font-display">{card.value}</div>
                  <div className="text-[11px] text-emerald-600 font-medium">{card.change}</div>
                </div>
              ))}
            </div>

            {/* Recent Orders Overview */}
            <div className="bg-white border border-light-grey p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-semibold text-lg tracking-tight">Recent Orders</h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs uppercase tracking-widest font-semibold hover:opacity-60 underline"
                >
                  Manage All Orders →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-off-white uppercase tracking-wider text-mid-grey border-b border-light-grey">
                    <tr>
                      <th className="py-3 px-4">Order ID</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Payment</th>
                      <th className="py-3 px-4">Total</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-grey">
                    {orderList.slice(0, 5).map((o) => (
                      <tr key={o.id} className="hover:bg-off-white/50 transition-colors">
                        <td className="py-3 px-4 font-mono font-medium">{o.id}</td>
                        <td className="py-3 px-4 font-medium">{o.customer}</td>
                        <td className="py-3 px-4 text-mid-grey">{o.date}</td>
                        <td className="py-3 px-4">{o.paymentMethod}</td>
                        <td className="py-3 px-4 font-bold">₹{o.total.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-0.5 text-[10px] tracking-widest uppercase font-bold ${
                              o.status === 'Delivered'
                                ? 'bg-off-white text-dark-grey border border-light-grey'
                                : o.status === 'Shipped'
                                ? 'bg-black text-white'
                                : o.status === 'Cancelled'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-light-grey text-black'
                            }`}
                          >
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDER MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="bg-white border border-light-grey p-6 space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-lg">Orders Pipeline</h3>
              <span className="text-xs text-mid-grey">Total: {orderList.length} recent orders</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-off-white uppercase tracking-wider text-mid-grey border-b border-light-grey">
                  <tr>
                    <th className="py-3 px-4">Order Ref</th>
                    <th className="py-3 px-4">Customer Details</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Items / Total</th>
                    <th className="py-3 px-4">Current Status</th>
                    <th className="py-3 px-4 text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-grey">
                  {orderList.map((order) => (
                    <tr key={order.id} className="hover:bg-off-white/30">
                      <td className="py-3 px-4 font-mono font-medium">{order.id}</td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-black">{order.customer}</div>
                        <div className="text-[10px] text-mid-grey">{order.email}</div>
                      </td>
                      <td className="py-3 px-4 text-mid-grey">{order.date}</td>
                      <td className="py-3 px-4">
                        <div>{order.items} items</div>
                        <div className="font-bold">₹{order.total.toLocaleString()}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 text-[10px] tracking-widest uppercase font-bold ${
                            order.status === 'Delivered'
                              ? 'bg-off-white text-dark-grey border border-light-grey'
                              : order.status === 'Shipped'
                              ? 'bg-black text-white'
                              : order.status === 'Cancelled'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-light-grey text-black'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <select
                          value={order.status}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value as any)}
                          className="text-xs border border-light-grey px-2 py-1 outline-none focus:border-black bg-white"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: COUPONS */}
        {activeTab === 'coupons' && (
          <div className="bg-white border border-light-grey p-6 space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-semibold text-lg">Promotional Coupons</h3>
                <p className="text-xs text-mid-grey">Manage storewide discounts and exclusive codes</p>
              </div>
              <button onClick={handleCreateCoupon} className="btn-primary text-xs flex items-center gap-1.5">
                <Plus size={14} /> Create Coupon
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {couponList.map((c) => (
                <div key={c.id} className="border border-light-grey p-5 relative bg-off-white/40">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono font-bold tracking-widest text-sm bg-black text-white px-2 py-0.5">
                      {c.code}
                    </span>
                    <span
                      className={`text-[10px] uppercase tracking-wider font-semibold ${
                        c.status === 'Active' ? 'text-emerald-700' : 'text-mid-grey'
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                  <div className="text-xl font-bold font-display mb-1">{c.discount}% OFF</div>
                  <div className="text-xs text-mid-grey">Min spend: ₹{c.minSpend}</div>
                  <div className="text-[11px] text-dark-grey mt-3 pt-3 border-t border-light-grey">
                    Redeemed {c.usageCount} times
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: REVIEWS MODERATION */}
        {activeTab === 'reviews' && (
          <div className="bg-white border border-light-grey p-6 space-y-6 animate-fade-in">
            <h3 className="font-display font-semibold text-lg">Verified Customer Reviews</h3>
            <div className="space-y-4">
              {[
                { name: 'Arjun Krishnamurthy', product: 'The Madras Bomber', rating: 5, comment: 'Insane quality for the price. Nylon feels luxury.', status: 'Approved' },
                { name: 'Vikram Suresh', product: 'Chennai Summer Linen', rating: 5, comment: 'Linen drape is top notch for hot humid weather.', status: 'Approved' },
                { name: 'Pradeep Rajan', product: 'Madras Black Oversized Tee', rating: 5, comment: '220 GSM heavyweight cotton feels robust.', status: 'Approved' },
              ].map((rev, i) => (
                <div key={i} className="border border-light-grey p-4 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs">{rev.name}</span>
                      <span className="text-[10px] text-mid-grey">on {rev.product}</span>
                    </div>
                    <p className="text-xs text-dark-grey mt-1">&ldquo;{rev.comment}&rdquo;</p>
                  </div>
                  <span className="text-[10px] bg-off-white border border-light-grey text-dark-grey px-2 py-1 uppercase tracking-wider font-semibold">
                    {rev.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
