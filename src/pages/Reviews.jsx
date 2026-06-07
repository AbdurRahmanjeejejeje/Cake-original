import React, { useState } from 'react';

const Reviews = () => {
  const [filterRating, setFilterRating] = useState(null);

  const reviews = [
    {
      id: 1,
      rating: 5,
      title: 'Life-changing sourdough',
      text: 'The sourdough here is incredible. I drive 20 miles every weekend just for their morning loaves. The crust is perfectly crispy, the crumb is open and beautiful, and the flavor is complex and satisfying. Pure artisanal perfection.',
      author: 'Sarah Jenkins',
      role: 'Food Critic',
      publication: 'The Daily Bread',
      date: '2024-10-15',
      verified: true,
    },
    {
      id: 2,
      rating: 5,
      title: 'Wedding cake was perfect',
      text: 'They designed our wedding cake and it was absolutely beautiful. Not only was the presentation stunning, but the flavor was exquisite. The vanilla bean cake with champagne buttercream was light, moist, and delicious. Highly recommend for any special occasion.',
      author: 'Michael & Emily',
      role: 'Newlyweds',
      publication: 'Google Reviews',
      date: '2024-10-01',
      verified: true,
    },
    {
      id: 3,
      rating: 5,
      title: 'Attention to detail is remarkable',
      text: 'Every croissant I\'ve purchased here has exactly the right number of layers. The butter is perfectly laminated, the texture is flaky, and they don\'t fall apart. This is a true hidden gem. The owners clearly care deeply about their craft.',
      author: 'David Chen',
      role: 'Pastry Enthusiast',
      publication: 'Yelp',
      date: '2024-09-28',
      verified: true,
    },
    {
      id: 4,
      rating: 5,
      title: 'Best bread in the city',
      text: 'I\'ve been coming here for three years and have never been disappointed. The bread is always fresh, the staff is friendly, and the prices are fair. The rye and caraway is my favorite. This is what a real bakery should be.',
      author: 'Margaret Thompson',
      role: 'Regular Customer',
      publication: 'Google Reviews',
      date: '2024-09-20',
      verified: true,
    },
    {
      id: 5,
      rating: 5,
      title: 'Subscription box is fantastic',
      text: 'I\'ve been a Baker\'s Box subscriber for six months and it\'s the highlight of my week. The variety is amazing, everything is freshly baked, and I always discover new favorites. The customer service is also excellent.',
      author: 'Jennifer Lee',
      role: 'Subscriber',
      publication: 'Google Reviews',
      date: '2024-09-15',
      verified: true,
    },
    {
      id: 6,
      rating: 5,
      title: 'Baking workshop was incredible',
      text: 'Took the sourdough workshop last month and learned so much. The instructor was knowledgeable and patient, and I left with a healthy sourdough starter. I\'ve been making great bread at home ever since!',
      author: 'Robert Martinez',
      role: 'Workshop Attendee',
      publication: 'Google Reviews',
      date: '2024-09-10',
      verified: true,
    },
    {
      id: 7,
      rating: 5,
      title: 'Corporate catering was perfect',
      text: 'We ordered pastries and bread for our company meeting and everyone loved them. Fresh, delicious, and beautifully presented. The team was professional and delivered on time. Will definitely order again.',
      author: 'Lisa Wong',
      role: 'Event Planner',
      publication: 'Google Reviews',
      date: '2024-08-30',
      verified: true,
    },
    {
      id: 8,
      rating: 5,
      title: 'Organic and ethical sourcing',
      text: 'I appreciate that they only use organic ingredients and source ethically. The taste is incredible and I feel good about supporting a business that cares about quality and sustainability.',
      author: 'James Anderson',
      role: 'Conscious Consumer',
      publication: 'Google Reviews',
      date: '2024-08-25',
      verified: true,
    },
  ];

  const stats = {
    averageRating: 5.0,
    totalReviews: reviews.length,
    verified: reviews.filter(r => r.verified).length,
  };

  const filteredReviews = filterRating
    ? reviews.filter(r => r.rating === filterRating)
    : reviews;

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'text-tan' : 'text-grey-brown'}>
        ⭐
      </span>
    ));
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cream to-cream py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl md:text-heading-1 font-serif font-medium text-dark-brown mb-6">
            From Our Patrons
          </h1>
          <p className="text-lg text-text-light">
            Read what our customers say about our artisan bakery and products.
          </p>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="bg-light-brown rounded-2xl p-8 text-center">
            <div className="text-5xl font-bold text-tan mb-2">
              {stats.averageRating}
            </div>
            <div className="flex justify-center gap-1 mb-3">
              {renderStars(5)}
            </div>
            <p className="text-text-light text-sm">
              Based on {stats.totalReviews} reviews
            </p>
          </div>

          <div className="bg-cream rounded-2xl p-8 text-center">
            <div className="text-5xl font-bold text-dark-brown mb-2">
              {stats.verified}
            </div>
            <p className="text-text-light text-sm">
              Verified Purchases
            </p>
          </div>

          <div className="md:col-span-2 bg-bg-accent rounded-2xl p-8">
            <h3 className="font-bold text-dark-brown mb-4">Filter by Rating</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterRating(null)}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  filterRating === null
                    ? 'bg-tan text-white'
                    : 'bg-cream text-dark-brown hover:bg-grey-brown hover:text-white'
                }`}
              >
                All Reviews
              </button>
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setFilterRating(rating)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1 ${
                    filterRating === rating
                      ? 'bg-tan text-white'
                      : 'bg-cream text-dark-brown hover:bg-grey-brown hover:text-white'
                  }`}
                >
                  {rating} ⭐
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-6">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-cream rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border-l-4 border-tan"
            >
              <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                <div>
                  <div className="flex gap-2 items-center mb-2">
                    <div className="flex gap-1">
                      {renderStars(review.rating)}
                    </div>
                    {review.verified && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-bold">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-serif font-medium text-dark-brown">
                    {review.title}
                  </h3>
                </div>

                <div className="text-right">
                  <p className="font-bold text-dark-brown">
                    {review.author}
                  </p>
                  <p className="text-xs text-grey-brown">
                    {review.role} • {review.publication}
                  </p>
                </div>
              </div>

              <p className="text-text-light leading-relaxed mb-4">
                {review.text}
              </p>

              <p className="text-xs text-grey-brown">
                {new Date(review.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="text-center py-20">
            <p className="text-text-light text-lg">
              No reviews with that rating. Try another filter.
            </p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-dark-brown text-white py-20">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-serif font-medium mb-6">
            Share Your Experience
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Have you tried L'Artisan Boutique? We'd love to hear about your experience.
          </p>
          <button className="bg-white text-dark-brown px-10 py-4 rounded-lg font-medium text-sm tracking-widest uppercase hover:bg-opacity-90 transition-all">
            WRITE A REVIEW
          </button>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
