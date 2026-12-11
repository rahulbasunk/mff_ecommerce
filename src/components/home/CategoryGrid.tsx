import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/products';

const CategoryGrid: React.FC = () => {
  const featured = CATEGORIES.slice(0, 6);

  return (
    <section className="py-14 md:py-20 bg-off-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="mb-8 md:mb-12">
          <p className="section-subtitle mb-2">Browse by</p>
          <h2 className="section-title">Shop by Category</h2>
        </div>

        {/* Category Grid — mixed layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {featured.map((cat, index) => {
            const isLarge = index === 0 || index === 5;
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className={`group relative overflow-hidden bg-light-grey ${
                  isLarge ? 'md:col-span-1' : ''
                }`}
                style={{ aspectRatio: isLarge ? '4/5' : '3/4' }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: 'grayscale(80%) contrast(1.05)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                  <h3 className="text-white font-semibold text-sm md:text-base tracking-wide">
                    {cat.name}
                  </h3>
                  <span className="text-white/60 text-xs tracking-widest uppercase group-hover:text-white transition-colors duration-200 mt-1 inline-block">
                    Shop Now →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View all categories */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.slice(6).map(cat => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="px-4 py-2 border border-dark-grey text-xs tracking-widest uppercase font-medium hover:bg-black hover:text-white hover:border-black transition-all duration-200"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
