import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { useProductStore } from '../store/productStore';
import { Product, SortOption } from '../types';

const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(query);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  const searchProductsStore = useProductStore((state) => state.searchProducts);
  const allProducts = useProductStore((state) => state.products);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchParams({ q: searchInput.trim() });
    }
  };

  const results = useMemo(() => {
    if (!query.trim()) return [];
    let list = searchProductsStore(query);

    switch (sortBy) {
      case 'new-arrivals':
        list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'best-sellers':
        list = [...list].sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
        break;
      case 'price-low':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
    }
    return list;
  }, [query, sortBy]);

  const popularSearches = ['Oversized Tee', 'Linen', 'Bomber', 'Baggy Jeans', 'Cargo', 'Polo', 'Black'];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-10">
        {/* Search Input Hero */}
        <div className="max-w-2xl mx-auto mb-12">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search shirts, tees, jeans, jackets..."
              className="w-full text-xl md:text-2xl font-light pb-4 border-b-2 border-black outline-none placeholder-mid-grey bg-transparent pr-12"
            />
            <button
              type="submit"
              className="absolute right-2 bottom-4 text-black hover:opacity-60 transition-opacity"
              aria-label="Submit search"
            >
              <SearchIcon size={26} strokeWidth={1.5} />
            </button>
          </form>

          {/* Popular search pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[11px] tracking-widest uppercase text-mid-grey font-medium mr-1">Trending:</span>
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => {
                  setSearchInput(term);
                  setSearchParams({ q: term });
                }}
                className={`text-xs px-3 py-1 border transition-all ${
                  query.toLowerCase() === term.toLowerCase()
                    ? 'border-black bg-black text-white'
                    : 'border-light-grey text-dark-grey hover:border-black'
                }`}
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Results Bar */}
        {query && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 mb-8 border-b border-light-grey gap-4">
            <div>
              <h1 className="text-xl md:text-2xl font-display font-semibold">
                Search Results for &ldquo;{query}&rdquo;
              </h1>
              <p className="text-xs text-mid-grey mt-1">
                Found {results.length} product{results.length === 1 ? '' : 's'}
              </p>
            </div>

            {results.length > 0 && (
              <div className="flex items-center gap-2 self-end sm:self-center">
                <span className="text-xs text-mid-grey">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="text-xs font-medium border border-light-grey px-3 py-2 outline-none focus:border-black bg-white cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="new-arrivals">New Arrivals</option>
                  <option value="best-sellers">Best Sellers</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            )}
          </div>
        )}

        {/* Results Grid or Empty State */}
        {query ? (
          results.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 max-w-md mx-auto">
              <SearchIcon size={44} strokeWidth={1} className="mx-auto text-light-grey mb-4" />
              <h2 className="text-xl font-semibold mb-2">No matching products found</h2>
              <p className="text-mid-grey text-sm mb-6 leading-relaxed">
                We couldn&apos;t find anything matching &ldquo;{query}&rdquo;. Try checking the spelling or browse our popular categories.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/category/oversized-tshirts" className="btn-secondary">
                  Oversized T-Shirts
                </Link>
                <Link to="/category/linen-shirts" className="btn-secondary">
                  Linen Shirts
                </Link>
                <Link to="/category/jeans" className="btn-secondary">
                  Denim
                </Link>
              </div>
            </div>
          )
        ) : (
          <div className="text-center py-16">
            <p className="text-mid-grey text-sm uppercase tracking-widest mb-6">Or explore curated edits</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {allProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
