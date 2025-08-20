import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Dribbble, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-purple-900 to-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <div className="w-4 h-4 bg-blue-600 transform rotate-45"></div>
              </div>
              <span className="text-2xl font-bold">nexiby</span>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed">
              At Nexiby LLC, we specialize in custom software, mobile apps, WordPress websites, Shopify eCommerce stores, and UI/UX design. Whether you're launching a startup or scaling an enterprise, we design and build digital solutions that deliver measurable value.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="bg-blue-600 hover:bg-blue-700 transition-colors p-2 rounded">
                <Facebook size={16} />
              </a>
              <a href="#" className="bg-gray-700 hover:bg-gray-600 transition-colors p-2 rounded">
                <Twitter size={16} />
              </a>
              <a href="#" className="bg-blue-700 hover:bg-blue-800 transition-colors p-2 rounded">
                <Linkedin size={16} />
              </a>
              <a href="#" className="bg-pink-600 hover:bg-pink-700 transition-colors p-2 rounded">
                <Dribbble size={16} />
              </a>
              <a href="#" className="bg-pink-500 hover:bg-pink-600 transition-colors p-2 rounded">
                <Instagram size={16} />
              </a>
              <a href="#" className="bg-red-600 hover:bg-red-700 transition-colors p-2 rounded">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/career" className="text-gray-300 hover:text-white transition-colors">Career</Link></li>
              <li><Link to="/portfolio" className="text-gray-300 hover:text-white transition-colors">Portfolio</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/terms" className="text-gray-300 hover:text-white transition-colors">Terms Of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/refund" className="text-gray-300 hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Software Development Services</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Custom WordPress Development Services</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Custom Shopify Development Services</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Mobile Apps Development Services</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">UI/UX Design Service</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Graphic Design Services</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Search Engine Optimization Services</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Us</h3>
            
            <div className="mb-6">
              <h4 className="font-semibold mb-3 flex items-center">
                <MapPin size={16} className="mr-2" />
                USA Branch
              </h4>
              <p className="text-gray-300 ml-6">30 N Gould St #53479 Sheridan, Wyoming 82801</p>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold mb-3 flex items-center">
                <MapPin size={16} className="mr-2" />
                BD Branch
              </h4>
              <p className="text-gray-300 ml-6">250, South Pirerbag, Mirpur, Dhaka</p>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold mb-3 flex items-center">
                <Phone size={16} className="mr-2" />
                WhatsApp
              </h4>
              <p className="text-gray-300 ml-6">305-902-3242</p>
            </div>

            <div>
              <h4 className="font-semibold mb-3 flex items-center">
                <Mail size={16} className="mr-2" />
                Email Address
              </h4>
              <p className="text-gray-300 ml-6">contact@nexiby.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            Copyright © 2025 <Link to="/" className="text-blue-400 hover:text-blue-300">NEXIBY LLC</Link> | All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;