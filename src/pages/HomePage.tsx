import React from 'react';
import HeroBanner from '../components/home/HeroBanner';
import ProductSection from '../components/home/ProductSection';
import CategoryGrid from '../components/home/CategoryGrid';
import FashionCampaign from '../components/home/FashionCampaign';
import Reviews from '../components/home/Reviews';
import Newsletter from '../components/home/Newsletter';
import FeatureStrip from '../components/home/FeatureStrip';
import { useProductStore } from '../store/productStore';

const HomePage: React.FC = () => {
  const getNewArrivals = useProductStore((state) => state.getNewArrivals);
  const getBestSellers = useProductStore((state) => state.getBestSellers);
  const getTrending = useProductStore((state) => state.getTrending);

  const newArrivals = getNewArrivals();
  const bestSellers = getBestSellers();
  const trending = getTrending();

  return (
    <div>
      {/* 1. Hero Banner */}
      <HeroBanner />

      {/* 2. Feature Strip */}
      <FeatureStrip />

      {/* 3. New Arrivals */}
      <ProductSection
        title="New Arrivals"
        subtitle="Just dropped"
        products={newArrivals}
        viewAllLink="/new-arrivals"
        viewAllText="View All New Arrivals"
      />

      {/* 4. Shop by Category */}
      <CategoryGrid />

      {/* 5. Trending Now */}
      <ProductSection
        title="Trending Now"
        subtitle="Most wanted"
        products={trending}
        viewAllLink="/category/oversized-tshirts"
        viewAllText="Explore Trending"
      />

      {/* 6. Fashion Campaign */}
      <FashionCampaign />

      {/* 7. Best Sellers */}
      <ProductSection
        title="Best Sellers"
        subtitle="Community favourites"
        products={bestSellers}
        viewAllLink="/best-sellers"
        viewAllText="View All Best Sellers"
      />

      {/* 8. Reviews */}
      <Reviews />

      {/* 9. Newsletter */}
      <Newsletter />
    </div>
  );
};

export default HomePage;
