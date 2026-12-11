import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight, Globe, Share2, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white">
      {/* Newsletter Strip */}
      <div className="border-b border-dark-grey">
        <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-xs tracking-widest uppercase text-mid-grey mb-2">MFF Newsletter</p>
              <h3 className="text-3xl md:text-4xl font-display font-semibold">
                Stay in the loop.
              </h3>
              <p className="text-mid-grey text-sm mt-2">New drops, exclusive offers, and Madras stories.</p>
            </div>
            <form className="flex gap-0" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-dark-grey text-white px-5 py-4 text-sm outline-none placeholder-mid-grey"
              />
              <button
                type="submit"
                className="bg-white text-black px-6 py-4 hover:bg-off-white transition-colors font-medium text-xs tracking-widest uppercase flex items-center gap-2 whitespace-nowrap"
              >
                Subscribe <ArrowRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <div className="mb-6">
              <div className="text-3xl font-bold tracking-[0.15em] font-display">MFF</div>
              <div className="text-[9px] tracking-[0.5em] text-mid-grey uppercase mt-1">Madras Fashion Factory</div>
            </div>
            <p className="text-mid-grey text-sm leading-relaxed mb-6 max-w-xs">
              Modern fashion with Madras roots. We build for those who live at the intersection of heritage and contemporary culture.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Globe, label: 'Global' },
                { Icon: Share2, label: 'Social' },
                { Icon: MessageCircle, label: 'Community' },
              ].map(({ Icon, label }, i) => (
                <a
                  key={i}
                  href="#"
                  title={label}
                  className="w-9 h-9 border border-dark-grey flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs tracking-widest uppercase font-semibold mb-5">Shop</h4>
            <ul className="space-y-3">
              {[
                ['New Arrivals', '/new-arrivals'],
                ['Best Sellers', '/best-sellers'],
                ['T-Shirts', '/category/oversized-tshirts'],
                ['Shirts', '/category/casual-shirts'],
                ['Jeans', '/category/jeans'],
                ['Jackets', '/category/jackets'],
                ['Sale', '/sale'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link to={href} className="text-mid-grey text-sm hover:text-white transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs tracking-widest uppercase font-semibold mb-5">Help</h4>
            <ul className="space-y-3">
              {[
                ['Size Guide', '/size-guide'],
                ['Track Order', '/track-order'],
                ['Returns & Exchanges', '/returns'],
                ['Shipping Policy', '/shipping'],
                ['FAQs', '/faqs'],
                ['Contact Us', '/contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link to={href} className="text-mid-grey text-sm hover:text-white transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase font-semibold mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-mid-grey text-sm">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Nungambakkam,<br />Chennai — 600 034<br />Tamil Nadu, India</span>
              </li>
              <li>
                <a href="tel:+919876543210" className="flex items-center gap-2 text-mid-grey text-sm hover:text-white transition-colors">
                  <Phone size={14} />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="mailto:hello@mff.in" className="flex items-center gap-2 text-mid-grey text-sm hover:text-white transition-colors">
                  <Mail size={14} />
                  hello@mff.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-grey">
        <div className="max-w-[1440px] mx-auto px-4 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-mid-grey">
            © {new Date().getFullYear()} MFF — Madras Fashion Factory. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <Link key={item} to="#" className="text-xs text-mid-grey hover:text-white transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
