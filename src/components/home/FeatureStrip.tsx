import React from 'react';
import { Truck, RotateCcw, Shield, Headphones } from 'lucide-react';

const FEATURES = [
  {
    icon: Truck,
    title: 'Free Shipping',
    desc: 'On orders above ₹999',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    desc: '15-day hassle-free returns',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    desc: '100% secure transactions',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    desc: 'Dedicated customer care',
  },
];

const FeatureStrip: React.FC = () => {
  return (
    <section className="border-y border-light-grey py-6 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x divide-light-grey">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3 md:justify-center px-4 md:px-6">
              <Icon size={20} strokeWidth={1.5} className="shrink-0" />
              <div>
                <div className="text-xs font-semibold tracking-wide">{title}</div>
                <div className="text-xs text-mid-grey">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureStrip;
