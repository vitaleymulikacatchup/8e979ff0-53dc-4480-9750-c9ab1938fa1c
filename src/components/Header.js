import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="relative z-50">
      <nav className="flex items-center justify-between px-6 py-4 lg:px-12">
        {/* Logo/CTA Button */}
        <div className="flex-shrink-0">
          <button className="btn-primary">
            Create a Free Worker
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          <a href="#partners" className="nav-link">
            Partners
          </a>
          <a href="#enterprise" className="nav-link">
            Enterprise
          </a>
          <a href="#prices" className="nav-link">
            Prices
          </a>
          <a href="#resources" className="nav-link">
            Resources
          </a>
          <a href="#community" className="nav-link">
            Community
          </a>
        </div>

        {/* Language Selector & Brand */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <img 
              src="/images/uk-flag.png" 
              alt="English" 
              className="w-5 h-3 object-cover rounded-sm"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <span className="text-sm font-medium text-gray-700">EN</span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>
          <div className="w-px h-6 bg-gray-300"></div>
          <span className="font-semibold text-gray-900">Link AI</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-white/20 transition-colors"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-light border-t border-white/20 shadow-lg">
          <div className="px-6 py-4 space-y-4">
            <a href="#partners" className="block nav-link py-2">
              Partners
            </a>
            <a href="#enterprise" className="block nav-link py-2">
              Enterprise
            </a>
            <a href="#prices" className="block nav-link py-2">
              Prices
            </a>
            <a href="#resources" className="block nav-link py-2">
              Resources
            </a>
            <a href="#community" className="block nav-link py-2">
              Community
            </a>
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <img 
                    src="/images/uk-flag.png" 
                    alt="English" 
                    className="w-5 h-3 object-cover rounded-sm"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <span className="text-sm font-medium text-gray-700">EN</span>
                </div>
                <span className="font-semibold text-gray-900">Link AI</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;