import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProductStore } from '../store/productStore';
import ProductCard from '../components/product/ProductCard';

const COLLECTIONS = [
  {
    id: 'madras-chronicles',
    title: 'THE MADRAS CHRONICLES',
    season: 'COLLECTION 01 / AUTUMN-WINTER',
    description: 'Heritage street architecture meets heavyweight streetwear. Boxy silhouettes, high GSM organic cotton, and monolithic typography.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1600&q=80&grayscale',
    category: 'oversized-tshirts',
    count: '12 Limited Pieces',
  },
  {
    id: 'monochrome-tailoring',
    title: 'ARCHITECTURAL MONOCHROME',
    season: 'PERMANENT CAPSULE',
    description: 'Crisp Italian wool blends, band-collar formal shirts, and tailored trousers structured for clean contemporary lines.',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1600&q=80&grayscale',
    category: 'formal-shirts',
    count: '8 Tailored Silhouettes',
  },
  {
    id: 'summer-linen-drop',
    title: 'BAY OF BENGAL LINEN',
    season: 'HOT CLIMATE EDIT',
    description: 'Stone-washed natural flax linen crafted specifically for Indian coastal humidity with effortless relaxed drapes.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=1600&q=80&grayscale',
    category: 'linen-shirts',
    count: '6 Breathable Fits',
  },
];

const CollectionsPage: React.FC = () => {
  const products = useProductStore((state) => state.products);

  return (
    <div className="min-h-screen bg-white">
      {/* Editorial Header */}
      <div className="border-b border-light-grey py-16 md:py-24 bg-off-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-12 text-center">
          <span className="text-[11px] tracking-[0.5em] uppercase text-mid-grey font-semibold mb-3 block">
            MFF Curated Capsules
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight mb-4">
            COLLECTIONS
          </h1>
          <p className="max-w-xl mx-auto text-sm md:text-base text-dark-grey leading-relaxed">
            Explorations in texture, structure, and Madras urban aesthetics. Each collection is developed with limited fabric runs.
          </p>
        </div>
      </div>

      {/* Collections Stack */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-16 space-y-24">
        {COLLECTIONS.map((col, idx) => {
          const featuredProducts = products.filter((p) => p.category === col.category).slice(0, 4);

          return (
            <div key={col.id} className="border-b border-light-grey pb-20 last:border-b-0">
              {/* Campaign Banner */}
              <div className="relative overflow-hidden aspect-[16/7] md:aspect-[21/9] bg-black mb-8 group">
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-125 brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 max-w-xl text-white">
                  <span className="text-[10px] tracking-[0.4em] uppercase text-white/70 block mb-2 font-mono">
                    {col.season}
                  </span>
                  <h2 className="text-2xl md:text-4xl font-display font-bold mb-3 tracking-wide">
                    {col.title}
                  </h2>
                  <p className="text-xs md:text-sm text-white/80 line-clamp-2 mb-4 leading-relaxed font-light">
                    {col.description}
                  </p>
                  <Link
                    to={`/category/${col.category}`}
                    className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-white border-b border-white pb-1 hover:text-light-grey hover:border-light-grey transition-colors"
                  >
                    Explore {col.count} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Product preview rail */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs tracking-widest uppercase font-semibold text-mid-grey">
                    Key Silhouettes
                  </span>
                  <Link
                    to={`/category/${col.category}`}
                    className="text-xs tracking-wider uppercase font-medium hover:opacity-60 transition-opacity"
                  >
                    View All in Category →
                  </Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {featuredProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CollectionsPage;
