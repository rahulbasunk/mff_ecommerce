import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="py-16 md:py-24 bg-black text-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 text-center">
        <p className="text-xs tracking-[0.4em] uppercase text-white/40 mb-4">Join the Community</p>
        <h2 className="text-4xl md:text-5xl font-display font-semibold mb-4 tracking-tight">
          Dress like Madras.<br />
          <em className="font-light">Think like the world.</em>
        </h2>
        <p className="text-white/50 text-sm mb-10 max-w-sm mx-auto">
          Subscribe for new drops, exclusive access, and stories from MFF.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 font-medium text-sm">
            <Check size={16} />
            You're on the list. Welcome to MFF.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 bg-dark-grey text-white px-5 py-4 text-sm outline-none placeholder-white/30 border border-dark-grey focus:border-white/30 transition-colors"
            />
            <button
              type="submit"
              className="bg-white text-black px-6 py-4 hover:bg-off-white transition-colors font-semibold text-xs tracking-widest uppercase flex items-center gap-2 whitespace-nowrap"
            >
              Subscribe <ArrowRight size={14} />
            </button>
          </form>
        )}

        <p className="text-white/25 text-xs mt-4">No spam, ever. Unsubscribe anytime.</p>
      </div>
    </section>
  );
};

export default Newsletter;
