import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Shield, Truck, RotateCcw, HelpCircle } from 'lucide-react';

export const SizeGuidePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-14">
        <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-2">Size Guide</h1>
        <p className="text-mid-grey text-sm mb-8">Accurate measurements in inches for all MFF silhouettes.</p>

        <div className="space-y-10 text-xs">
          {/* T-Shirts & Shirts */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4 border-b border-light-grey pb-2">
              T-Shirts & Shirts (Inches)
            </h2>
            <div className="overflow-x-auto border border-light-grey">
              <table className="w-full text-left">
                <thead className="bg-off-white uppercase text-mid-grey">
                  <tr>
                    <th className="p-3">Size</th>
                    <th className="p-3">Chest</th>
                    <th className="p-3">Length</th>
                    <th className="p-3">Shoulder</th>
                    <th className="p-3">Sleeve</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-grey">
                  <tr><td className="p-3 font-bold">XS</td><td className="p-3">38</td><td className="p-3">27</td><td className="p-3">18.5</td><td className="p-3">8.5</td></tr>
                  <tr><td className="p-3 font-bold">S</td><td className="p-3">40</td><td className="p-3">28</td><td className="p-3">19.5</td><td className="p-3">9.0</td></tr>
                  <tr><td className="p-3 font-bold">M</td><td className="p-3">42</td><td className="p-3">29</td><td className="p-3">20.5</td><td className="p-3">9.5</td></tr>
                  <tr><td className="p-3 font-bold">L</td><td className="p-3">44</td><td className="p-3">30</td><td className="p-3">21.5</td><td className="p-3">10.0</td></tr>
                  <tr><td className="p-3 font-bold">XL</td><td className="p-3">46</td><td className="p-3">31</td><td className="p-3">22.5</td><td className="p-3">10.5</td></tr>
                  <tr><td className="p-3 font-bold">XXL</td><td className="p-3">48</td><td className="p-3">32</td><td className="p-3">23.5</td><td className="p-3">11.0</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-mid-grey mt-2">
              * Note: Oversized Fits are intentionally tailored +2 inches roomier around the chest with dropped shoulders.
            </p>
          </div>

          {/* Bottoms */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4 border-b border-light-grey pb-2">
              Jeans, Cargo & Trousers (Inches)
            </h2>
            <div className="overflow-x-auto border border-light-grey">
              <table className="w-full text-left">
                <thead className="bg-off-white uppercase text-mid-grey">
                  <tr>
                    <th className="p-3">Waist</th>
                    <th className="p-3">Hip</th>
                    <th className="p-3">Thigh</th>
                    <th className="p-3">Inseam</th>
                    <th className="p-3">Leg Opening</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-grey">
                  <tr><td className="p-3 font-bold">28</td><td className="p-3">36</td><td className="p-3">21</td><td className="p-3">30</td><td className="p-3">13</td></tr>
                  <tr><td className="p-3 font-bold">30</td><td className="p-3">38</td><td className="p-3">22</td><td className="p-3">31</td><td className="p-3">14</td></tr>
                  <tr><td className="p-3 font-bold">32</td><td className="p-3">40</td><td className="p-3">23</td><td className="p-3">32</td><td className="p-3">15</td></tr>
                  <tr><td className="p-3 font-bold">34</td><td className="p-3">42</td><td className="p-3">24</td><td className="p-3">32</td><td className="p-3">16</td></tr>
                  <tr><td className="p-3 font-bold">36</td><td className="p-3">44</td><td className="p-3">25</td><td className="p-3">32</td><td className="p-3">17</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ShippingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-14">
        <h1 className="text-3xl font-display font-bold mb-4">Shipping & Delivery</h1>
        <div className="space-y-6 text-sm text-dark-grey leading-relaxed">
          <p>
            At <strong>MFF – Madras Fashion Factory</strong>, every order is packaged in our recycled monochrome editorial boxes and shipped directly from our warehouse in Chennai, Tamil Nadu.
          </p>

          <div className="border border-light-grey p-5 space-y-3 bg-off-white">
            <h3 className="font-bold text-xs uppercase tracking-wider text-black">Delivery Timelines</h3>
            <ul className="list-disc pl-5 space-y-1 text-xs">
              <li><strong>Chennai & Metro Cities:</strong> 2–3 business days</li>
              <li><strong>Rest of India:</strong> 4–6 business days</li>
              <li><strong>Express Courier:</strong> 24–48 hours to select tier-1 cities</li>
            </ul>
          </div>

          <h3 className="text-base font-bold text-black mt-6">Shipping Charges</h3>
          <p>
            Orders above ₹999 receive complimentary free shipping across India. For orders below ₹999, a flat shipping fee of ₹99 applies.
          </p>
        </div>
      </div>
    </div>
  );
};

export const ReturnsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-14">
        <h1 className="text-3xl font-display font-bold mb-4">Returns & Exchanges</h1>
        <div className="space-y-6 text-sm text-dark-grey leading-relaxed">
          <p>
            We offer a seamless <strong>15-day return and exchange policy</strong> from the date of package delivery.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div className="border border-light-grey p-4 text-center">
              <RotateCcw size={22} className="mx-auto mb-2 text-black" />
              <div className="font-bold text-xs uppercase tracking-wider">15 Days</div>
              <div className="text-xs text-mid-grey mt-1">Easy return window</div>
            </div>
            <div className="border border-light-grey p-4 text-center">
              <Truck size={22} className="mx-auto mb-2 text-black" />
              <div className="font-bold text-xs uppercase tracking-wider">Free Pickup</div>
              <div className="text-xs text-mid-grey mt-1">From your doorstep</div>
            </div>
            <div className="border border-light-grey p-4 text-center">
              <Shield size={22} className="mx-auto mb-2 text-black" />
              <div className="font-bold text-xs uppercase tracking-wider">Instant Refund</div>
              <div className="text-xs text-mid-grey mt-1">To original source</div>
            </div>
          </div>

          <h3 className="text-base font-bold text-black">Conditions</h3>
          <p>
            Items must be unworn, unwashed, and retained with all original tags attached. Socks and underwear are non-returnable due to hygiene standards.
          </p>
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-14">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs tracking-widest uppercase text-mid-grey font-semibold block mb-2">Get in touch</span>
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight">Contact MFF Studio</h1>
          <p className="text-sm text-dark-grey mt-2">Questions about sizes, wholesale inquiries, or order updates? We are here.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Details */}
          <div className="space-y-6 bg-off-white p-6 md:p-8">
            <h3 className="text-base font-display font-bold">Studio Headquarters</h3>
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0 text-black mt-0.5" />
                <div>
                  <div className="font-bold uppercase tracking-wider text-black">Madras Fashion Factory</div>
                  <div className="text-mid-grey mt-0.5">38/2 Kothari Road, Nungambakkam<br />Chennai — 600 034, Tamil Nadu, India</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-black" />
                <div>
                  <div className="font-bold uppercase tracking-wider text-black">Email</div>
                  <a href="mailto:hello@mff.in" className="text-mid-grey hover:text-black">hello@mff.in</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-black" />
                <div>
                  <div className="font-bold uppercase tracking-wider text-black">Concierge</div>
                  <a href="tel:+919876543210" className="text-mid-grey hover:text-black">+91 98765 43210 (10am–7pm IST)</a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-4 text-xs" onSubmit={(e) => { e.preventDefault(); alert('Message dispatched to MFF Studio!'); }}>
            <div>
              <label className="font-semibold uppercase tracking-wider block mb-1">Your Name</label>
              <input className="input-field" placeholder="Full name" required />
            </div>
            <div>
              <label className="font-semibold uppercase tracking-wider block mb-1">Email Address</label>
              <input type="email" className="input-field" placeholder="you@domain.com" required />
            </div>
            <div>
              <label className="font-semibold uppercase tracking-wider block mb-1">Subject</label>
              <input className="input-field" placeholder="Order support / sizing / styling" required />
            </div>
            <div>
              <label className="font-semibold uppercase tracking-wider block mb-1">Message</label>
              <textarea className="input-field h-24 resize-none" placeholder="How can we help?" required />
            </div>
            <button type="submit" className="btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};
