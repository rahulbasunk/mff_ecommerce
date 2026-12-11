import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HERO_SLIDES = [
  {
    title: 'BORN IN MADRAS.',
    subtitle: 'BUILT FOR EVERYWHERE.',
    description: 'Discover the new era of men\'s fashion.',
    cta: 'SHOP NOW',
    ctaLink: '/new-arrivals',
    image: 'https://images.unsplash.com/photo-1536766820879-059fec98ec0a?w=1600&q=80&grayscale',
    align: 'left',
  },
  {
    title: 'THE MADRAS',
    subtitle: 'CHRONICLES.',
    description: 'New collection. Available now.',
    cta: 'EXPLORE COLLECTION',
    ctaLink: '/collections',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1600&q=80&grayscale',
    align: 'right',
  },
  {
    title: 'MINIMAL.',
    subtitle: 'PREMIUM. REAL.',
    description: 'Fashion that speaks without noise.',
    cta: 'SHOP T-SHIRTS',
    ctaLink: '/category/oversized-tshirts',
    image: 'https://images.unsplash.com/photo-1529720317453-c8da503f2051?w=1600&q=80&grayscale',
    align: 'center',
  },
];

const HeroBanner: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrent(c => (c + 1) % HERO_SLIDES.length);
        setIsTransitioning(false);
      }, 300);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];

  const textAlign = slide.align === 'left'
    ? 'items-start text-left'
    : slide.align === 'right'
    ? 'items-end text-right'
    : 'items-center text-center';

  return (
    <section className="relative w-full overflow-hidden" style={{ height: 'clamp(500px, 90vh, 900px)' }}>
      {/* Background Image */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
      >
        <img
          src={slide.image}
          alt="Hero"
          className="w-full h-full object-cover"
          style={{ filter: 'grayscale(100%) contrast(1.1) brightness(0.6)' }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className={`absolute inset-0 flex flex-col justify-end pb-16 md:pb-20 px-6 md:px-16 lg:px-24 ${textAlign}`}>
        <div className={`max-w-2xl ${slide.align === 'right' ? 'ml-auto' : slide.align === 'center' ? 'mx-auto' : ''}`}>
          <div
            className={`transition-all duration-700 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
          >
            {/* Category tag */}
            <span className="text-white/60 text-xs tracking-[0.4em] uppercase font-medium mb-4 block">
              MFF — Madras Fashion Factory
            </span>

            {/* Title */}
            <h1 className="text-white leading-none mb-2">
              <span className="block text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight">
                {slide.title}
              </span>
              <span className="block text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-white/80">
                {slide.subtitle}
              </span>
            </h1>

            <p className="text-white/70 text-sm md:text-base font-light mt-4 mb-8 tracking-wide">
              {slide.description}
            </p>

            <div className="flex items-center gap-4 flex-wrap">
              <Link
                to={slide.ctaLink}
                className="bg-white text-black px-8 md:px-10 py-3.5 text-xs tracking-widest uppercase font-bold hover:bg-off-white transition-colors duration-200 inline-flex items-center gap-2"
              >
                {slide.cta} <ArrowRight size={14} />
              </Link>
              <Link
                to="/collections"
                className="text-white text-xs tracking-widest uppercase font-medium border-b border-white/40 hover:border-white transition-colors duration-200 pb-0.5"
              >
                All Collections
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-none ${
              i === current ? 'w-8 h-0.5 bg-white' : 'w-2 h-0.5 bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-1/2 right-6 md:right-10 -translate-y-1/2 writing-vertical text-white/40 text-xs tracking-widest hidden md:block">
        {String(current + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
      </div>
    </section>
  );
};

export default HeroBanner;
