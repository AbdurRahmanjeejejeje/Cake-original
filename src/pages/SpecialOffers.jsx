import React, { useState } from 'react';

const SpecialOffers = () => {
  const [selectedOffer, setSelectedOffer] = useState(null);

  const offers = [
    {
      id: 1,
      title: 'The Baker\'s Box Selection',
      subtitle: 'Monthly Subscription',
      discount: '20% OFF',
      description: 'Hand-picked favorites delivered to your door every Sunday.',
      details: [
        'Freshly baked artisan products',
        'Personalized monthly recommendations',
        'Early access to seasonal specials',
        'Free gift with first box',
      ],
      price: '$49/month',
      originalPrice: '$60/month',
      validUntil: '2024-12-31',
      cta: 'Subscribe Now',
    },
    {
      id: 2,
      title: 'Wedding Cake Package',
      subtitle: 'Special Events',
      discount: 'CUSTOM QUOTE',
      description: 'Design your perfect celebration cake with our pastry chef.',
      details: [
        'Custom design consultation',
        'Premium flavors and fillings',
        'Professional delivery & setup',
        'Tasting appointment included',
      ],
      price: 'Starting at $3/serving',
      validUntil: '2024-12-31',
      cta: 'Get Quote',
    },
    {
      id: 3,
      title: 'Bread Lover\'s Club',
      subtitle: 'Weekly Selection',
      discount: '15% OFF',
      description: 'Fresh loaves delivered weekly with exclusive sourdough varieties.',
      details: [
        'Weekly fresh bread delivery',
        'Exclusive heritage grain varieties',
        'Member-only special releases',
        'Free sourdough starter kit',
      ],
      price: '$28/week',
      originalPrice: '$33/week',
      validUntil: '2024-12-31',
      cta: 'Join Club',
    },
    {
      id: 4,
      title: 'Baking Workshops',
      subtitle: 'Learn From Masters',
      discount: 'GROUP DISCOUNT',
      description: 'Learn artisanal baking techniques from our expert bakers.',
      details: [
        '3-hour hands-on workshop',
        'Small groups (max 8 people)',
        'Take home your creations',
        'Includes sourdough starter',
      ],
      price: '$125/person',
      originalPrice: '$150/person',
      validUntil: '2024-12-31',
      cta: 'Book Workshop',
    },
  ];

  const promotions = [
    {
      title: 'Free Audit for 1 Rupee',
      description: 'Get a complete quality and freshness audit of our products',
      action: 'Start Audit',
      link: 'https://payments.cashfree.com/forms/getaudit',
    },
    {
      title: 'Birthday Special',
      description: 'Free pastry of your choice on your birthday month',
      action: 'Register',
      badge: 'Year-Round',
    },
    {
      title: 'Referral Rewards',
      description: 'Get $10 credit for every friend you refer',
      action: 'Share & Earn',
      badge: 'Active',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cream to-cream py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl md:text-heading-1 font-serif font-medium text-dark-brown mb-6">
            Special Offers
          </h1>
          <p className="text-lg text-text-light max-w-2xl">
            Exclusive deals, subscriptions, and special packages for our valued customers. Limited time offers available now.
          </p>
        </div>
      </section>

      {/* Promotion Cards */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <h2 className="text-3xl font-serif font-medium text-dark-brown mb-12">
          Quick Promotions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {promotions.map((promo, idx) => (
            <div key={idx} className="bg-light-brown rounded-2xl p-8 relative overflow-hidden group hover:shadow-lg transition-shadow">
              {promo.badge && (
                <span className="absolute top-4 right-4 bg-tan text-white text-xs font-bold px-3 py-1 rounded-full">
                  {promo.badge}
                </span>
              )}
              <h3 className="text-2xl font-serif font-medium text-dark-brown mb-3">
                {promo.title}
              </h3>
              <p className="text-text-light mb-6">
                {promo.description}
              </p>
              <a
                href={promo.link || '#'}
                className="inline-block bg-dark-brown text-white px-6 py-2 rounded-lg text-sm font-bold tracking-widest uppercase hover:bg-opacity-90 transition-all"
              >
                {promo.action}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Main Offers */}
      <section className="bg-bg-light py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-serif font-medium text-dark-brown mb-12">
            Featured Offers
          </h2>

          <div className="space-y-8">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="bg-cream rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all cursor-pointer"
                onClick={() => setSelectedOffer(selectedOffer === offer.id ? null : offer.id)}
              >
                <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-serif font-medium text-dark-brown">
                        {offer.title}
                      </h3>
                      <span className="bg-tan text-white text-xs font-bold px-3 py-1 rounded-full">
                        {offer.discount}
                      </span>
                    </div>
                    <p className="text-tan font-bold text-sm">
                      {offer.subtitle}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-3xl font-bold text-dark-brown">
                      {offer.price}
                    </p>
                    {offer.originalPrice && (
                      <p className="text-sm text-grey-brown line-through">
                        {offer.originalPrice}
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-text-light mb-4">
                  {offer.description}
                </p>

                {selectedOffer === offer.id && (
                  <div className="mt-6 pt-6 border-t border-border-color">
                    <h4 className="font-bold text-dark-brown mb-3">What's Included:</h4>
                    <ul className="space-y-2 mb-6">
                      {offer.details.map((detail, idx) => (
                        <li key={idx} className="flex gap-3 items-start">
                          <span className="text-tan">✓</span>
                          <span className="text-text-light">{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-grey-brown mb-4">
                      Valid until {new Date(offer.validUntil).toLocaleDateString()}
                    </p>
                    <button className="bg-dark-brown text-white px-8 py-3 rounded-lg font-bold text-sm tracking-widest uppercase hover:bg-opacity-90 transition-all w-full">
                      {offer.cta}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms Section */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="bg-bg-accent rounded-2xl p-12">
          <h2 className="text-2xl font-serif font-medium text-dark-brown mb-6">
            Terms & Conditions
          </h2>
          <ul className="space-y-3 text-text-light text-sm">
            <li>• Offers are valid through the dates listed. Limited time offers may expire without notice.</li>
            <li>• Subscription services can be canceled anytime. No hidden fees or long-term commitments.</li>
            <li>• Discounts cannot be combined with other promotions.</li>
            <li>• Delivery included within 15-mile radius. Additional fees for outside areas.</li>
            <li>• Custom orders require 48-hour advance notice.</li>
            <li>• All prices subject to change without notice.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default SpecialOffers;
