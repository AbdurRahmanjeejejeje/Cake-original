import React from 'react';
import { Link } from 'react-router-dom';
import OrderForm from '../components/OrderForm';

// Image URLs from Figma (these will be properly sourced in a production app)
const IMAGES = {
  hero: 'https://www.figma.com/api/mcp/asset/54268f1c-81e1-46d6-8a97-8091af57edc2',
  cakes: 'https://www.figma.com/api/mcp/asset/02afa189-51f9-4f79-ba1f-99fbc036cecd',
  breads: 'https://www.figma.com/api/mcp/asset/9656b356-a7b7-4a24-9492-c47f62ae2501',
  pastries: 'https://www.figma.com/api/mcp/asset/2f6e58b7-5ca0-4853-ad38-10fcc94ea9ac',
  cookies: 'https://www.figma.com/api/mcp/asset/36991c33-80d1-4a34-8fb0-9c5f340f2528',
  offer: 'https://www.figma.com/api/mcp/asset/b146f194-56bb-414d-9170-4d37e1bba949',
};

const Home = () => {
  const stats = [
    { icon: '📦', number: '10,000+', label: 'ORDERS LOVED' },
    { icon: '✨', number: 'Trusted', label: 'FOR CELEBRATIONS' },
    { icon: '🌿', number: 'Premium', label: 'ORGANIC INGREDIENTS' },
    { icon: '🌅', number: 'Daily', label: 'BAKED FRESH EVERY MORNING' },
  ];

  const reviews = [
    {
      stars: 5,
      text: '"The sourdough here is life-changing. I drive 20 miles every weekend just for their morning loaves. Pure artisanal perfection."',
      author: 'Sarah Jenkins',
      title: 'Food Critic, The Daily Bread',
    },
    {
      stars: 5,
      text: '"They designed our wedding cake and it was the highlight of the night. Not only was it beautiful, but the flavor was exquisite."',
      author: 'Michael & Emily',
      title: 'Happy Newlyweds',
    },
    {
      stars: 5,
      text: '"The attention to detail is remarkable. Every croissant has exactly the right number of layers. A true hidden gem."',
      author: 'David Chen',
      title: 'Pastry Enthusiast',
    },
  ];

  const faqs = [
    {
      question: 'Do you offer same-day delivery?',
      answer: 'Yes, we offer same-day delivery for orders placed before 10 AM within a 15-mile radius of our boutique.',
    },
    {
      question: 'Are there gluten-free options available?',
      answer: 'We offer a selection of gluten-free products. Please contact us for more details.',
    },
    {
      question: 'Can I pre-order for a large event?',
      answer: 'Absolutely! We love working on special events. Please fill out our custom order form.',
    },
    {
      question: 'Where do you source your ingredients?',
      answer: 'We source our ingredients from local, certified organic farms and premium suppliers.',
    },
    {
      question: 'How should I store my artisan bread?',
      answer: 'Store bread in a paper bag at room temperature. For best flavor, consume within 2-3 days.',
    },
    {
      question: 'Do you offer baking workshops?',
      answer: 'Yes! We offer monthly baking workshops. Check our special offers page for details.',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden bg-gradient-to-r from-cream to-cream">
        <div className="absolute inset-0 opacity-10">
          <img
            src={IMAGES.hero}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-7xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div>
              <p className="text-tan text-xs font-bold tracking-widest uppercase mb-4">
                Since 1984
              </p>
              <h1 className="text-5xl md:text-heading-1 font-serif font-medium text-dark-brown leading-tight mb-6">
                Freshly Baked Happiness Delivered Daily
              </h1>
              <p className="text-lg text-text-light max-w-md leading-relaxed">
                More than just a bakery, we are a sanctuary for bread lovers. Every loaf is a labor of love, fermented for 24 hours to achieve the perfect crust.
              </p>
            </div>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-dark-brown text-white px-10 py-3 rounded-lg font-medium text-sm tracking-widest uppercase hover:bg-opacity-90 transition-all">
                ORDER NOW
              </button>
              <button className="bg-bg-accent text-dark-brown px-10 py-3 rounded-lg font-medium text-sm tracking-widest uppercase hover:bg-opacity-90 transition-all">
                EXPLORE OUR MENU
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Artisanal Masterpieces Section */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="flex items-end justify-between mb-16">
          <div className="max-w-md">
            <p className="text-tan text-xs font-bold tracking-widest uppercase mb-4">
              THE COLLECTION
            </p>
            <h2 className="text-5xl font-serif font-medium text-dark-brown">
              Artisanal Masterpieces
            </h2>
          </div>
          <Link
            to="/menu"
            className="border-b-2 border-dark-brown text-dark-brown text-xs font-bold tracking-widest uppercase pb-2 hover:text-tan hover:border-tan transition-colors"
          >
            VIEW FULL MENU
          </Link>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          {/* Large - Celebration Cakes */}
          <div className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
            <img
              src={IMAGES.cakes}
              alt="Celebration Cakes"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-serif font-medium mb-2">Celebration Cakes</h3>
              <p className="text-white/90 text-sm">Bespoke creations for life's golden moments.</p>
            </div>
          </div>

          {/* Small - Artisan Breads */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
            <img
              src={IMAGES.breads}
              alt="Artisan Breads"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-serif font-medium">Artisan Breads</h3>
            </div>
          </div>

          {/* Medium - Fresh Pastries */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
            <img
              src={IMAGES.pastries}
              alt="Fresh Pastries"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-serif font-medium">Fresh Pastries</h3>
            </div>
          </div>

          {/* Large - Cookies & Biscuits */}
          <div className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer">
            <img
              src={IMAGES.cookies}
              alt="Cookies & Biscuits"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-brown/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
              <h3 className="text-white text-2xl font-serif font-medium mb-2">Cookies & Biscuits</h3>
              <p className="text-white/90 text-sm">Hand-shaped, small-batch treats with premium chocolate.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer Section */}
      <section className="bg-bg-accent py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <p className="text-tan text-xs font-bold tracking-widest uppercase mb-4">
                  LIMITED TIME OFFER
                </p>
                <h2 className="text-5xl md:text-heading-1 font-serif font-medium text-dark-brown leading-tight">
                  The Baker's Box Selection
                </h2>
                <p className="text-text-light mt-4">
                  Enjoy 20% off your first subscription box. Hand-picked favorites delivered to your door every Sunday.
                </p>
              </div>

              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <span className="w-2 h-2 bg-dark-brown rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-text-dark">Freshly baked artisan products</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="w-2 h-2 bg-dark-brown rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-text-dark">Personalized monthly recommendations</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="w-2 h-2 bg-dark-brown rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-text-dark">Early access to seasonal specials</span>
                </li>
              </ul>

              <button className="bg-dark-brown text-white px-10 py-4 rounded-lg font-medium text-sm tracking-widest uppercase hover:bg-opacity-90 transition-all">
                CLAIM MY OFFER
              </button>
            </div>

            <div className="relative">
              <img
                src={IMAGES.offer}
                alt="Special Offer"
                className="w-full h-auto rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Order Form Section */}
      <section className="bg-bg-light py-20">
        <div className="max-w-2xl mx-auto px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-serif font-medium text-dark-brown mb-4">
              Let's Bake Something Special
            </h2>
            <p className="text-text-light">
              Planning a wedding or special event? Tell us your vision and we'll bring it to life with flour and sugar.
            </p>
          </div>

          <div className="bg-cream rounded-3xl shadow-lg p-12">
            <OrderForm />
          </div>
        </div>
      </section>

      {/* Achievement Stats */}
      <section className="bg-bg-light py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-cream rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{stat.icon}</div>
                <h3 className="text-3xl font-serif font-medium text-dark-brown mb-2">
                  {stat.number}
                </h3>
                <p className="text-xs font-bold tracking-widest uppercase text-grey-brown">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <p className="text-tan text-xs font-bold tracking-widest uppercase mb-4">
            KIND WORDS
          </p>
          <h2 className="text-5xl font-serif font-medium text-dark-brown">
            From Our Patrons
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-light-brown rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <span key={i} className="text-2xl">⭐</span>
                ))}
              </div>
              <p className="text-text-dark italic mb-6 leading-relaxed">
                {review.text}
              </p>
              <div>
                <p className="font-bold text-text-dark">{review.author}</p>
                <p className="text-xs text-grey-brown">{review.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-bg-light py-20">
        <div className="max-w-2xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-medium text-dark-brown mb-4">
              Frequently Asked
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details key={idx} className="bg-cream rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                <summary className="flex items-center justify-between font-medium text-text-dark cursor-pointer select-none">
                  <span>{faq.question}</span>
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-text-light text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
