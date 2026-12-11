import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FashionCampaign: React.FC = () => {
  return (
    <section className="relative overflow-hidden" style={{ height: 'clamp(400px, 70vh, 700px)' }}>
      <img
        src="https://images.unsplash.com/photo-1529720317453-c8da503f2051?w=1600&q=80"
        alt="MFF Campaign"
        className="w-full h-full object-cover"
        style={{ filter: 'grayscale(100%) contrast(1.15) brightness(0.5)' }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <span className="text-white/50 text-xs tracking-[0.5em] uppercase mb-5">MFF Exclusive</span>
        <h2 className="text-white text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-none mb-4 tracking-tight">
          MADRAS<br />
          <em className="font-light not-italic">CHRONICLES</em>
        </h2>
        <p className="text-white/60 text-sm md:text-base max-w-md mb-8 font-light">
          A collection inspired by the streets, architecture, and spirit of Madras. Limited pieces. No restocks.
        </p>
        <Link
          to="/collections"
          className="bg-white text-black px-10 py-3.5 text-xs tracking-[0.3em] uppercase font-bold hover:bg-off-white transition-colors duration-200 inline-flex items-center gap-3"
        >
          Discover the Collection <ArrowRight size={14} />
        </Link>
      </div>

      {/* Decorative text */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 writing-vertical text-white/10 text-9xl font-display font-bold tracking-widest select-none hidden lg:block">
        MFF
      </div>
    </section>
  );
};

export default FashionCampaign;
