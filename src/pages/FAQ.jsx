import React, { useState } from 'react';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      category: 'Ordering & Delivery',
      questions: [
        {
          id: 1,
          q: 'Do you offer same-day delivery?',
          a: 'Yes, we offer same-day delivery for orders placed before 10 AM within a 15-mile radius of our boutique. Delivery fees apply outside our immediate area. For orders outside our delivery zone, we can arrange shipping via insulated boxes.',
        },
        {
          id: 2,
          q: 'What is your shipping policy?',
          a: 'We ship fresh products nationwide using expedited shipping to ensure quality. All items are packed in insulated boxes with ice packs. Shipping costs vary by location and item weight.',
        },
        {
          id: 3,
          q: 'Can I pre-order for a large event?',
          a: 'Absolutely! We specialize in large orders for events. For orders over $500, we offer a consultation with our pastry chef. Please contact us at least 2 weeks in advance.',
        },
        {
          id: 4,
          q: 'What is your return/refund policy?',
          a: 'We stand behind our products. If you receive anything that doesn\'t meet our quality standards, please contact us within 24 hours for a full refund or replacement.',
        },
      ]
    },
    {
      category: 'Products & Ingredients',
      questions: [
        {
          id: 5,
          q: 'Are there gluten-free options available?',
          a: 'We offer a selection of gluten-free products made with certified gluten-free flour. However, we process our gluten-free items in a shared kitchen, so there may be trace gluten. Those with celiac disease should be aware of this.',
        },
        {
          id: 6,
          q: 'Where do you source your ingredients?',
          a: 'All our ingredients are sourced from certified organic farms and ethical suppliers. We partner directly with local farms whenever possible. Visit our Provenance page for detailed sourcing information.',
        },
        {
          id: 7,
          q: 'Do you use artificial preservatives?',
          a: 'No. Our products contain no artificial preservatives, colorants, or flavorings. All ingredients are natural and the freshness comes from daily baking.',
        },
        {
          id: 8,
          q: 'Can you accommodate dietary restrictions?',
          a: 'Yes! We can make special orders for vegan, dairy-free, nut-free, and other dietary needs. Please provide at least 48 hours notice for custom orders.',
        },
      ]
    },
    {
      category: 'Storage & Freshness',
      questions: [
        {
          id: 9,
          q: 'How should I store my artisan bread?',
          a: 'Store bread in a paper bag at room temperature for 2-3 days. For longer storage, wrap in plastic and freeze for up to 3 months. Thaw at room temperature for 1-2 hours before serving.',
        },
        {
          id: 10,
          q: 'How long do pastries stay fresh?',
          a: 'Pastries are best enjoyed fresh on the day of purchase. You can store them in an airtight container for up to 2 days. Refresh in a 300°F oven for 5 minutes before serving.',
        },
        {
          id: 11,
          q: 'Can I freeze baked goods?',
          a: 'Yes! Most of our products freeze well. Store in airtight containers or freezer bags for up to 3 months. Thaw at room temperature for best results.',
        },
        {
          id: 12,
          q: 'Why is my bread moldy?',
          a: 'Our bread contains no preservatives, so it naturally develops mold if stored improperly or too long. Keep bread in a cool, dry place in a paper bag. Freezing is recommended if you won\'t eat it within 3 days.',
        },
      ]
    },
    {
      category: 'Services & Classes',
      questions: [
        {
          id: 13,
          q: 'Do you offer baking workshops?',
          a: 'Yes! We offer monthly baking workshops covering sourdough, pastry, and bread techniques. Classes are limited to 8 people and include hands-on instruction and take-home items. Registration is required.',
        },
        {
          id: 14,
          q: 'Can you cater my event?',
          a: 'Absolutely! We offer catering for weddings, corporate events, and private parties. Our catering team can create custom menus for any size event. Please contact us for a quote.',
        },
        {
          id: 15,
          q: 'Do you do custom cake designs?',
          a: 'Yes! We specialize in custom designed cakes. Schedule a consultation with our pastry chef to discuss your vision. A deposit is required to secure your order.',
        },
        {
          id: 16,
          q: 'What is your wholesale program?',
          a: 'We offer wholesale pricing for restaurants, cafes, and retail partners. Contact our wholesale team at wholesale@artisanboutique.com for information and pricing.',
        },
      ]
    },
    {
      category: 'Subscriptions',
      questions: [
        {
          id: 17,
          q: 'What\'s included in the Baker\'s Box?',
          a: 'The Baker\'s Box includes a curated selection of 4-6 items (bread, pastries, cookies, etc.) based on what\'s fresh that week. You\'ll receive monthly recommendations and early access to seasonal specials.',
        },
        {
          id: 18,
          q: 'Can I pause or cancel my subscription?',
          a: 'Yes! You can pause your subscription for up to 3 months or cancel anytime with no penalties. No long-term commitments required.',
        },
        {
          id: 19,
          q: 'How often do I receive deliveries?',
          a: 'Baker\'s Box is delivered weekly on Sundays. Bread Lover\'s Club is also weekly. You can adjust frequency or skip weeks as needed.',
        },
        {
          id: 20,
          q: 'Do you offer gift subscriptions?',
          a: 'Yes! Gift subscriptions make excellent presents. We offer 3, 6, and 12-month options with custom gift cards and personalized messages.',
        },
      ]
    },
  ];

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cream to-cream py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-5xl md:text-heading-1 font-serif font-medium text-dark-brown mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-text-light max-w-2xl">
            Find answers to common questions about our products, services, and policies.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="max-w-4xl mx-auto px-8 py-20">
        <div className="space-y-12">
          {faqs.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-3xl font-serif font-medium text-dark-brown mb-8 pb-4 border-b-2 border-tan">
                {section.category}
              </h2>

              <div className="space-y-4">
                {section.questions.map((faq) => (
                  <details
                    key={faq.id}
                    className="bg-cream rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden"
                    open={openFAQ === faq.id}
                  >
                    <summary
                      className="flex items-center justify-between p-6 select-none font-serif font-medium text-lg text-dark-brown hover:bg-light-brown transition-colors"
                      onClick={() => toggleFAQ(faq.id)}
                    >
                      <span>{faq.q}</span>
                      <span
                        className={`flex-shrink-0 ml-4 transition-transform duration-200 ${
                          openFAQ === faq.id ? 'rotate-180' : ''
                        }`}
                      >
                        ▼
                      </span>
                    </summary>

                    <div className="px-6 pb-6 border-t border-border-color pt-4 bg-white">
                      <p className="text-text-light leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-bg-light py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <h3 className="text-2xl font-serif font-medium text-dark-brown mb-4">
                📞 Call Us
              </h3>
              <p className="text-text-light mb-2">
                Monday - Sunday, 7am - 8pm
              </p>
              <p className="text-tan font-bold text-lg">
                (555) 123-4567
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-serif font-medium text-dark-brown mb-4">
                📧 Email Us
              </h3>
              <p className="text-text-light mb-2">
                We respond within 24 hours
              </p>
              <p className="text-tan font-bold">
                hello@artisanboutique.com
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-serif font-medium text-dark-brown mb-4">
                🏪 Visit Us
              </h3>
              <p className="text-text-light">
                123 Baker Street<br />
                Your City, ST 12345
              </p>
            </div>
          </div>

          <div className="mt-12 bg-cream rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-serif font-medium text-dark-brown mb-4">
              Didn't Find Your Answer?
            </h3>
            <p className="text-text-light mb-6">
              Can't find what you're looking for? We're here to help! Get in touch with our team.
            </p>
            <button className="bg-dark-brown text-white px-10 py-3 rounded-lg font-medium text-sm tracking-widest uppercase hover:bg-opacity-90 transition-all">
              CONTACT US
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
