import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <footer className="bg-bg-light border-t border-border-color">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-medium italic text-dark-brown">
              L'Artisan Boutique
            </h3>
            <p className="text-text-light text-sm leading-relaxed">
              Crafting artisanal moments since 1984. Every loaf tells a story of patience, quality, and heritage.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-cream w-10 h-10 rounded-full flex items-center justify-center hover:bg-tan hover:text-white transition-all">
                <span className="text-sm">f</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-cream w-10 h-10 rounded-full flex items-center justify-center hover:bg-tan hover:text-white transition-all">
                <span className="text-sm">in</span>
              </a>
            </div>
          </div>

          {/* The Bakery Links */}
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-text-dark mb-6">
              The Bakery
            </h4>
            <ul className="space-y-3">
              <li><a href="/" className="text-text-light hover:text-dark-brown transition-colors text-sm">Our Story</a></li>
              <li><a href="/" className="text-text-light hover:text-dark-brown transition-colors text-sm">Process</a></li>
              <li><a href="/menu" className="text-text-light hover:text-dark-brown transition-colors text-sm">Ingredients</a></li>
              <li><a href="/provenance" className="text-text-light hover:text-dark-brown transition-colors text-sm">Workshop</a></li>
            </ul>
          </div>

          {/* Information Links */}
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-text-dark mb-6">
              Information
            </h4>
            <ul className="space-y-3">
              <li><a href="/" className="text-text-light hover:text-dark-brown transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="/" className="text-text-light hover:text-dark-brown transition-colors text-sm">Terms of Service</a></li>
              <li><a href="/" className="text-text-light hover:text-dark-brown transition-colors text-sm">Shipping Information</a></li>
              <li><a href="/" className="text-text-light hover:text-dark-brown transition-colors text-sm">Wholesale</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-text-dark mb-6">
              Newsletter
            </h4>
            <p className="text-text-light text-sm mb-4">Subscribe to get seasonal recipes and updates.</p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-border-color bg-transparent py-2 px-0 text-sm italic placeholder-grey-brown focus:outline-none focus:border-dark-brown"
                required
              />
              <button
                type="submit"
                className="text-tan hover:text-dark-brown transition-colors"
              >
                →
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-border-color/10 pt-8">
          <p className="text-center text-text-light text-sm">
            © 2024 L'Artisan Boutique. Handcrafted with precision.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
