import React from 'react';
import { MapPin, Mail, Phone, Facebook, Twitter, Linkedin, Dribbble, Instagram } from 'lucide-react';

const TopBar = () => {
  return (
    <div className="bg-black text-white text-sm py-2">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <MapPin size={14} />
            <span>30 N Gould St, Sheridan, USA</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail size={14} />
            <span>contact@nexiby.com</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone size={14} />
            <span>305-902-3242</span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="mr-3">Follow us</span>
          <div className="flex items-center space-x-2">
            <a href="#" className="bg-blue-600 hover:bg-blue-700 transition-colors p-1.5 rounded">
              <Facebook size={12} />
            </a>
            <a href="#" className="bg-blue-400 hover:bg-blue-500 transition-colors p-1.5 rounded">
              <Twitter size={12} />
            </a>
            <a href="#" className="bg-blue-700 hover:bg-blue-800 transition-colors p-1.5 rounded">
              <Linkedin size={12} />
            </a>
            <a href="#" className="bg-pink-600 hover:bg-pink-700 transition-colors p-1.5 rounded">
              <Dribbble size={12} />
            </a>
            <a href="#" className="bg-pink-500 hover:bg-pink-600 transition-colors p-1.5 rounded">
              <Instagram size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;