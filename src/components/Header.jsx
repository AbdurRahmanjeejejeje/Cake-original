import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/menu', label: 'OUR MENU' },
    { path: '/provenance', label: 'PROVENANCE' },
    { path: '/special-offers', label: 'SPECIAL OFFERS' },
    { path: '/reviews', label: 'REVIEWS' },
    { path: '/faq', label: 'FAQ' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-2xl font-serif font-medium italic text-dark-brown">
              L'Artisan Boutique
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-sans font-medium tracking-wide transition-colors ${
                  isActive(link.path)
                    ? 'text-dark-brown border-b-2 border-dark-brown pb-1'
                    : 'text-grey-brown hover:text-dark-brown'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Order Button */}
          <button className="hidden md:flex bg-dark-brown text-white px-8 py-3 rounded-lg text-sm font-medium tracking-wide uppercase hover:bg-opacity-90 transition-all">
            ORDER NOW
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className={`w-6 h-0.5 bg-dark-brown transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-dark-brown transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-dark-brown transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4 border-t border-border-color pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-sans font-medium tracking-wide ${
                  isActive(link.path) ? 'text-dark-brown' : 'text-grey-brown'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button className="bg-dark-brown text-white px-6 py-2 rounded-lg text-sm font-medium tracking-wide uppercase w-full mt-4">
              ORDER NOW
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
