import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const services = [
    'Software Development Services',
    'Custom WordPress Development Services',
    'Custom Shopify Development Services',
    'Mobile Apps Development Services',
    'UI/UX Design Service',
    'Graphic Design Services',
    'Search Engine Optimization Services'
  ];

  const products = [
    'SaaS Products',
    'Mobile Applications',
    'Web Applications',
    'E-commerce Solutions'
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <div className="w-4 h-4 bg-white transform rotate-45"></div>
            </div>
            <span className="text-2xl font-bold text-gray-900">nexiby</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Home
            </Link>
            
            <Link 
              to="/about" 
              className={`text-sm font-medium transition-colors ${
                isActive('/about') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <Link 
                to="/services"
                className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                  isActive('/services') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <span>Services</span>
                <ChevronDown size={16} className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </Link>
              
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border py-4 z-50">
                  {services.map((service, index) => (
                    <Link
                      key={index}
                      to="/services"
                      className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      {service}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsProductsOpen(true)}
              onMouseLeave={() => setIsProductsOpen(false)}
            >
              <Link 
                to="/products"
                className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                  isActive('/products') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <span>Products</span>
                <ChevronDown size={16} className={`transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} />
              </Link>
              
              {isProductsOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border py-4 z-50">
                  {products.map((product, index) => (
                    <Link
                      key={index}
                      to="/products"
                      className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      {product}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              to="/portfolio" 
              className={`text-sm font-medium transition-colors ${
                isActive('/portfolio') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Portfolio
            </Link>
            
            <Link 
              to="/testimonials" 
              className={`text-sm font-medium transition-colors ${
                isActive('/testimonials') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Testimonials
            </Link>
            
            <Link 
              to="/blog" 
              className={`text-sm font-medium transition-colors ${
                isActive('/blog') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Blog
            </Link>
            
            <Link 
              to="/contact" 
              className={`text-sm font-medium transition-colors ${
                isActive('/contact') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* CTA Button */}
          <Button className="hidden lg:block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full">
            Free Consultation
          </Button>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-600 hover:text-blue-600">Home</Link>
              <Link to="/about" className="text-gray-600 hover:text-blue-600">About Us</Link>
              <Link to="/services" className="text-gray-600 hover:text-blue-600">Services</Link>
              <Link to="/products" className="text-gray-600 hover:text-blue-600">Products</Link>
              <Link to="/portfolio" className="text-gray-600 hover:text-blue-600">Portfolio</Link>
              <Link to="/testimonials" className="text-gray-600 hover:text-blue-600">Testimonials</Link>
              <Link to="/blog" className="text-gray-600 hover:text-blue-600">Blog</Link>
              <Link to="/contact" className="text-gray-600 hover:text-blue-600">Contact Us</Link>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full w-fit">
                Free Consultation
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;