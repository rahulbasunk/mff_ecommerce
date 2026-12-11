import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../product/ProductCard';
import { Product } from '../../types';

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllLink?: string;
  viewAllText?: string;
}

const ProductSection: React.FC<ProductSectionProps> = ({
  title,
  subtitle,
  products,
  viewAllLink = '/new-arrivals',
  viewAllText = 'View All',
}) => {
  return (
    <section className="py-14 md:py-20 max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
      {/* Header */}
      <div className="flex items-end justify-between mb-8 md:mb-10">
        <div>
          {subtitle && (
            <p className="section-subtitle mb-2">{subtitle}</p>
          )}
          <h2 className="section-title">{title}</h2>
        </div>
        {viewAllLink && (
          <Link
            to={viewAllLink}
            className="btn-ghost hidden md:flex"
          >
            {viewAllText} <ArrowRight size={14} />
          </Link>
        )}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Mobile View All */}
      <div className="mt-8 text-center md:hidden">
        <Link to={viewAllLink} className="btn-secondary">
          {viewAllText}
        </Link>
      </div>
    </section>
  );
};

export default ProductSection;
