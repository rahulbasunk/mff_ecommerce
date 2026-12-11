import React, { useState, useMemo } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown, X, Search } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { CATEGORIES } from '../data/products';
import { useProductStore } from '../store/productStore';
import { Product, SortOption } from '../types';

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'new-arrivals', label: 'New Arrivals' },
  { value: 'best-sellers', label: 'Best Sellers' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', 'One Size'];
const FITS = ['Slim Fit', 'Regular Fit', 'Relaxed Fit', 'Oversized Fit', 'Baggy Fit', 'Wide Leg', 'Tailored Fit'];

const ListingPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const location = useLocation();
  const allProducts = useProductStore((state) => state.products);

  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedFits, setSelectedFits] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  // Determine which products to show from persistent product store
  const baseProducts = useMemo((): Product[] => {
    const path = location.pathname;
    if (path === '/new-arrivals') return allProducts.filter(p => p.isNew);
    if (path === '/best-sellers') return allProducts.filter(p => p.isBestSeller);
    if (path === '/sale') return allProducts.filter(p => p.discount >= 35);
    if (categorySlug) return allProducts.filter(p => p.category === categorySlug);
    return allProducts;
  }, [categorySlug, location.pathname, allProducts]);

  const category = categorySlug ? CATEGORIES.find(c => c.slug === categorySlug) : null;

  const getPageTitle = () => {
    if (location.pathname === '/new-arrivals') return 'New Arrivals';
    if (location.pathname === '/best-sellers') return 'Best Sellers';
    if (location.pathname === '/sale') return 'Sale';
    return category?.name || 'All Products';
  };

  const filtered = useMemo(() => {
    let products = [...baseProducts];

    if (selectedSizes.length > 0) {
      products = products.filter(p =>
        p.sizes.some(s => selectedSizes.includes(s.label) && s.available)
      );
    }

    if (selectedFits.length > 0) {
      products = products.filter(p =>
        selectedFits.includes(p.fit || '')
      );
    }

    products = products.filter(p =>
      p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sortBy) {
      case 'new-arrivals':
        products = products.filter(p => p.isNew).concat(products.filter(p => !p.isNew));
        break;
      case 'best-sellers':
        products = products.filter(p => p.isBestSeller).concat(products.filter(p => !p.isBestSeller));
        break;
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
    }

    return products;
  }, [baseProducts, selectedSizes, selectedFits, priceRange, sortBy]);

  const paginated = filtered.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  const toggleSize = (s: string) =>
    setSelectedSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const toggleFit = (f: string) =>
    setSelectedFits(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedFits([]);
    setPriceRange([0, 10000]);
  };

  const hasFilters = selectedSizes.length > 0 || selectedFits.length > 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Category Header */}
      {category?.image && (
        <div className="relative h-48 md:h-64 overflow-hidden bg-off-white">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
            style={{ filter: 'grayscale(80%) brightness(0.7)' }}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight">{category?.name}</h1>
            <p className="text-white/60 text-sm mt-2">{filtered.length} products</p>
          </div>
        </div>
      )}

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-8">
        {!category?.image && (
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">{getPageTitle()}</h1>
            <p className="text-mid-grey text-sm mt-1">{filtered.length} products</p>
          </div>
        )}

        {/* Filter + Sort Bar */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-light-grey">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 text-xs tracking-widest uppercase font-semibold hover:opacity-70 transition-opacity"
            >
              <SlidersHorizontal size={16} />
              Filters {hasFilters && `(${selectedSizes.length + selectedFits.length})`}
            </button>
            {hasFilters && (
              <button onClick={clearFilters} className="text-xs text-mid-grey hover:text-black transition-colors flex items-center gap-1">
                <X size={12} /> Clear all
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-mid-grey hidden md:block">Sort by:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as SortOption)}
              className="text-xs font-medium border border-light-grey px-3 py-2 outline-none focus:border-black transition-colors bg-white cursor-pointer"
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filter Sidebar */}
          {filterOpen && (
            <div className="hidden md:block w-56 shrink-0">
              <div className="sticky top-24 space-y-6">
                {/* Sizes */}
                <div>
                  <h3 className="text-xs font-semibold tracking-widest uppercase mb-3">Size</h3>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map(s => (
                      <button
                        key={s}
                        onClick={() => toggleSize(s)}
                        className={`px-3 py-1.5 text-xs font-medium border transition-all duration-150 ${
                          selectedSizes.includes(s)
                            ? 'bg-black text-white border-black'
                            : 'border-light-grey hover:border-dark-grey'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fit */}
                <div>
                  <h3 className="text-xs font-semibold tracking-widest uppercase mb-3">Fit</h3>
                  <div className="space-y-2">
                    {FITS.map(f => (
                      <label key={f} className="flex items-center gap-2 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedFits.includes(f)}
                          onChange={() => toggleFit(f)}
                          className="w-3.5 h-3.5 accent-black"
                        />
                        <span className="text-xs font-medium group-hover:opacity-70 transition-opacity">{f}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="text-xs font-semibold tracking-widest uppercase mb-3">Price Range</h3>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min={0}
                      max={10000}
                      value={priceRange[1]}
                      onChange={e => setPriceRange([0, Number(e.target.value)])}
                      className="w-full accent-black"
                    />
                    <div className="flex justify-between text-xs text-mid-grey">
                      <span>₹0</span>
                      <span>₹{priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {/* Mobile Filters */}
            {filterOpen && (
              <div className="md:hidden mb-6 p-4 bg-off-white space-y-4">
                <div>
                  <h3 className="text-xs font-semibold tracking-widest uppercase mb-3">Size</h3>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map(s => (
                      <button
                        key={s}
                        onClick={() => toggleSize(s)}
                        className={`px-3 py-1.5 text-xs font-medium border transition-all ${
                          selectedSizes.includes(s)
                            ? 'bg-black text-white border-black'
                            : 'border-light-grey bg-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <Search size={40} className="mx-auto text-light-grey mb-4" />
                <h3 className="text-lg font-semibold mb-2">No products found</h3>
                <p className="text-mid-grey text-sm mb-6">Try adjusting your filters</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <>
                <div className={`grid gap-4 md:gap-5 ${
                  filterOpen
                    ? 'grid-cols-2 md:grid-cols-3'
                    : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                }`}>
                  {paginated.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-10 text-center">
                    <button
                      onClick={() => setPage(p => p + 1)}
                      className="btn-secondary"
                    >
                      Load More ({filtered.length - paginated.length} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingPage;
