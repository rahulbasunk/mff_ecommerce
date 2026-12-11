import React from 'react';
import { Star } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: 'Arjun Krishnamurthy',
    location: 'Chennai',
    rating: 5,
    comment: 'The quality is insane for the price. The Madras Bomber is exactly what I wanted — premium nylon, clean interior. Gets compliments every time.',
    product: 'The Madras Bomber',
    date: 'Nov 2026',
    avatar: 'AK',
  },
  {
    id: 2,
    name: 'Vikram Suresh',
    location: 'Bangalore',
    rating: 5,
    comment: 'MFF has nailed the aesthetic I was looking for. Clean, minimal, premium. The Chennai Summer Linen shirt is a masterpiece — breathable and looks expensive.',
    product: 'Chennai Summer Linen',
    date: 'Oct 2026',
    avatar: 'VS',
  },
  {
    id: 3,
    name: 'Pradeep Rajan',
    location: 'Mumbai',
    rating: 5,
    comment: 'Finally a brand that understands premium menswear without the ridiculous pricing. The oversized tees are perfect weight — 220 GSM is exactly right.',
    product: 'Madras Black Oversized Tee',
    date: 'Nov 2026',
    avatar: 'PR',
  },
  {
    id: 4,
    name: 'Karthik Balaji',
    location: 'Hyderabad',
    rating: 4,
    comment: 'The tailored trousers fit like they were made for me. The wool blend is chef\'s kiss. Only wish there were more colour options. Will order more for sure.',
    product: 'The Tailored Trouser',
    date: 'Nov 2026',
    avatar: 'KB',
  },
];

const Reviews: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-off-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="mb-10 md:mb-14 text-center">
          <p className="section-subtitle mb-2">What they say</p>
          <h2 className="section-title">Customer Reviews</h2>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="black" className="text-black" />
              ))}
            </div>
            <span className="text-sm font-medium">4.7 / 5</span>
            <span className="text-sm text-mid-grey">· 1,200+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {REVIEWS.map(review => (
            <div key={review.id} className="bg-white p-6 md:p-8">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black text-white flex items-center justify-center text-sm font-bold shrink-0">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{review.name}</div>
                    <div className="text-xs text-mid-grey">{review.location} · {review.date}</div>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      fill={i < review.rating ? 'black' : 'none'}
                      className={i < review.rating ? 'text-black' : 'text-light-grey'}
                    />
                  ))}
                </div>
              </div>

              <p className="text-sm text-dark-grey leading-relaxed mb-3">
                "{review.comment}"
              </p>

              <div className="text-xs text-mid-grey border-t border-off-white pt-3">
                Verified purchase · {review.product}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
