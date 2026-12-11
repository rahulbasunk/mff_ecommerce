import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Package, MapPin, Heart, LogOut, ChevronRight, Edit } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

const AccountPage: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses'>('profile');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const MOCK_ORDERS = [
    { id: 'MFF-2024-001', date: 'Nov 15, 2026', status: 'Delivered', items: 2, total: 2548 },
    { id: 'MFF-2024-002', date: 'Nov 10, 2026', status: 'Shipped', items: 1, total: 1799 },
    { id: 'MFF-2024-003', date: 'Nov 5, 2026', status: 'Processing', items: 3, total: 4299 },
  ];

  return (
    <div className="min-h-screen bg-off-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-display font-bold tracking-tight">My Account</h1>
            <p className="text-mid-grey text-sm mt-1">Welcome back, {user?.name}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs tracking-wider uppercase font-medium hover:opacity-70 transition-opacity text-mid-grey"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white p-6 space-y-1">
              {[
                { key: 'profile', icon: User, label: 'Profile' },
                { key: 'orders', icon: Package, label: 'Orders' },
                { key: 'addresses', icon: MapPin, label: 'Addresses' },
              ].map(({ key, icon: Icon, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all ${
                    activeTab === key ? 'bg-black text-white' : 'hover:bg-off-white'
                  }`}
                >
                  <Icon size={16} /> {label}
                </button>
              ))}
              <Link
                to="/wishlist"
                className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-off-white transition-all"
              >
                <Heart size={16} /> Wishlist
              </Link>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3 bg-white p-6 md:p-8">
            {activeTab === 'profile' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">Personal Information</h2>
                  <button className="flex items-center gap-1.5 text-xs tracking-wider uppercase font-medium hover:opacity-70">
                    <Edit size={14} /> Edit
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { label: 'Full Name', value: user?.name },
                    { label: 'Email Address', value: user?.email },
                    { label: 'Phone Number', value: user?.phone || 'Not added' },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div className="text-xs tracking-widest uppercase text-mid-grey mb-1.5">{label}</div>
                      <div className="text-sm font-medium">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="text-lg font-semibold mb-6">Order History</h2>
                {MOCK_ORDERS.length === 0 ? (
                  <div className="text-center py-12">
                    <Package size={48} className="mx-auto text-light-grey mb-4" />
                    <p className="text-mid-grey">No orders yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {MOCK_ORDERS.map(order => (
                      <div key={order.id} className="border border-light-grey p-5 flex items-center justify-between hover:border-dark-grey transition-colors">
                        <div>
                          <div className="text-sm font-semibold">{order.id}</div>
                          <div className="text-xs text-mid-grey mt-0.5">{order.date} · {order.items} item(s)</div>
                        </div>
                        <div className="text-right">
                          <div className={`text-xs font-semibold tracking-wide px-2.5 py-1 inline-block ${
                            order.status === 'Delivered' ? 'bg-off-white text-dark-grey' :
                            order.status === 'Shipped' ? 'bg-black text-white' :
                            'bg-light-grey text-dark-grey'
                          }`}>{order.status}</div>
                          <div className="text-sm font-bold mt-1">₹{order.total.toLocaleString()}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold">Saved Addresses</h2>
                  <button className="text-xs tracking-widest uppercase font-semibold border border-black px-4 py-2 hover:bg-black hover:text-white transition-all">
                    + Add New
                  </button>
                </div>
                <div className="border border-light-grey p-5 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-semibold tracking-wider uppercase">Home</span>
                      <span className="text-[9px] bg-black text-white px-2 py-0.5 tracking-widest uppercase">Default</span>
                    </div>
                    <p className="text-sm text-dark-grey">{user?.name}</p>
                    <p className="text-sm text-mid-grey">24, Anna Nagar, Chennai — 600 040</p>
                    <p className="text-sm text-mid-grey">Tamil Nadu</p>
                  </div>
                  <button className="text-xs text-mid-grey hover:text-black transition-colors">
                    <Edit size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
