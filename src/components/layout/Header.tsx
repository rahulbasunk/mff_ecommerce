import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, User, Heart, ShoppingBag, Menu, X, ChevronDown
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useAuthStore } from '../../store/authStore';

const NAV_ITEMS = [
  {
    label: 'NEW ARRIVALS',
    href: '/new-arrivals',
    mega: false,
  },
  {
    label: 'T-SHIRTS',
    href: '/category/oversized-tshirts',
    mega: true,
    children: [
      { label: 'Oversized T-Shirts', href: '/category/oversized-tshirts' },
      { label: 'Regular T-Shirts', href: '/category/regular-tshirts' },
      { label: 'Polo T-Shirts', href: '/category/polo-tshirts' },
    ],
  },
  {
    label: 'SHIRTS',
    href: '/category/casual-shirts',
    mega: true,
    children: [
      { label: 'Casual Shirts', href: '/category/casual-shirts' },
      { label: 'Formal Shirts', href: '/category/formal-shirts' },
      { label: 'Linen Shirts', href: '/category/linen-shirts' },
    ],
  },
  {
    label: 'JEANS',
    href: '/category/jeans',
    mega: true,
    children: [
      { label: 'Slim Fit Jeans', href: '/category/jeans' },
      { label: 'Baggy Jeans', href: '/category/baggy-jeans' },
    ],
  },
  {
    label: 'TROUSERS',
    href: '/category/trousers',
    mega: true,
    children: [
      { label: 'Cargo Pants', href: '/category/cargo-pants' },
      { label: 'Trousers', href: '/category/trousers' },
    ],
  },
  {
    label: 'JACKETS',
    href: '/category/jackets',
    mega: false,
  },
  {
    label: 'COLLECTIONS',
    href: '/collections',
    mega: true,
    children: [
      { label: 'Hoodies', href: '/category/hoodies' },
      { label: 'Accessories', href: '/category/accessories' },
      { label: 'Best Sellers', href: '/best-sellers' },
      { label: 'Sale', href: '/sale' },
    ],
  },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const searchRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const cartCount = useCartStore(s => s.getItemCount());
  const wishlistCount = useWishlistStore(s => s.getCount());
  const { isAuthenticated } = useAuthStore();
  const toggleCart = useCartStore(s => s.toggleCart);

  const announcements = [
    'Free Shipping on orders above ₹999',
    'New Collection: MADRAS CHRONICLES — Shop Now',
    'Use code MFF10 for 10% off your first order',
  ];
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex(i => (i + 1) % announcements.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      {announcementVisible && (
        <div className="bg-black text-white text-center py-2.5 text-xs tracking-widest relative">
          <span className="animate-fade-in">{announcements[announcementIndex]}</span>
          <button
            onClick={() => setAnnouncementVisible(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 transition-opacity"
          >
            <X size={12} />
          </button>
        </div>
      )}

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-light-grey shadow-sm' : 'bg-white border-b border-light-grey'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-bold tracking-[0.15em] font-display">MFF</span>
                <span className="text-[8px] tracking-[0.4em] text-dark-grey uppercase font-medium hidden sm:block">
                  Madras Fashion Factory
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {NAV_ITEMS.map(item => (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => item.mega && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={item.href}
                    className="nav-link flex items-center gap-1 py-6"
                  >
                    {item.label}
                    {item.mega && <ChevronDown size={10} className="transition-transform duration-200 group-hover:rotate-180" />}
                  </Link>

                  {/* Dropdown */}
                  {item.mega && item.children && activeDropdown === item.label && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 bg-white border border-light-grey shadow-lg min-w-[180px] animate-fade-in z-50">
                      <div className="py-2">
                        {item.children.map(child => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="block px-5 py-2.5 text-xs tracking-wider text-dark-grey hover:text-black hover:bg-off-white transition-colors duration-150 uppercase font-medium"
                            onClick={() => setActiveDropdown(null)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-4 md:gap-5">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-1 hover:opacity-60 transition-opacity"
                aria-label="Search"
              >
                <Search size={20} strokeWidth={1.5} />
              </button>

              {/* Account */}
              <Link
                to={isAuthenticated ? '/account' : '/login'}
                className="p-1 hover:opacity-60 transition-opacity hidden sm:block"
                aria-label="Account"
              >
                <User size={20} strokeWidth={1.5} />
              </Link>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="p-1 hover:opacity-60 transition-opacity relative hidden sm:block"
                aria-label="Wishlist"
              >
                <Heart size={20} strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={toggleCart}
                className="p-1 hover:opacity-60 transition-opacity relative"
                aria-label="Shopping Bag"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-1 lg:hidden hover:opacity-60 transition-opacity"
                aria-label="Menu"
              >
                <Menu size={22} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 bg-white z-50 animate-fade-in">
          <div className="max-w-2xl mx-auto px-6 pt-20">
            <div className="flex items-center justify-between mb-10">
              <span className="text-xs tracking-widest uppercase text-mid-grey">Search</span>
              <button onClick={() => setSearchOpen(false)}>
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full text-3xl font-light pb-4 border-b-2 border-black outline-none placeholder-light-grey bg-transparent"
                />
                <button type="submit" className="absolute right-0 bottom-4">
                  <Search size={24} strokeWidth={1.5} />
                </button>
              </div>
            </form>
            <div className="mt-10">
              <p className="text-xs tracking-widest uppercase text-mid-grey mb-4">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {['Oversized Tee', 'Linen Shirt', 'Cargo Pants', 'Bomber Jacket', 'Slim Jeans'].map(term => (
                  <button
                    key={term}
                    onClick={() => { navigate(`/search?q=${encodeURIComponent(term)}`); setSearchOpen(false); }}
                    className="px-4 py-2 border border-light-grey text-xs tracking-wider hover:border-black hover:bg-black hover:text-white transition-all duration-200 uppercase font-medium"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <>
          <div className="overlay-dark lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed top-0 left-0 h-full w-80 bg-white z-50 animate-slide-in-left overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-light-grey">
              <div>
                <div className="text-xl font-bold tracking-[0.15em] font-display">MFF</div>
                <div className="text-[8px] tracking-[0.4em] text-dark-grey uppercase">Madras Fashion Factory</div>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="p-6">
              {NAV_ITEMS.map(item => (
                <div key={item.label} className="border-b border-off-white last:border-0">
                  <Link
                    to={item.href}
                    className="block py-4 text-xs tracking-widest uppercase font-semibold"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pb-2 pl-4">
                      {item.children.map(child => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className="block py-2 text-xs tracking-wider text-dark-grey uppercase font-medium"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="p-6 border-t border-light-grey flex gap-6">
              <Link to="/account" className="flex items-center gap-2 text-xs tracking-wider uppercase" onClick={() => setIsMobileMenuOpen(false)}>
                <User size={18} strokeWidth={1.5} />
                Account
              </Link>
              <Link to="/wishlist" className="flex items-center gap-2 text-xs tracking-wider uppercase relative" onClick={() => setIsMobileMenuOpen(false)}>
                <Heart size={18} strokeWidth={1.5} />
                Wishlist
                {wishlistCount > 0 && <span className="text-[10px] text-mid-grey">({wishlistCount})</span>}
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
