import React from 'react';
import { Link } from 'react-router';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-2xl font-bold text-white">CityBeat</span>
            </div>
            <p className="text-sm text-gray-400">
              Discover and book the best events happening in your city. From concerts to workshops, we've got you covered.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/events" className="hover:text-purple-400 transition">Explore Events</Link></li>
              <li><Link to="/about" className="hover:text-purple-400 transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-purple-400 transition">Contact</Link></li>
              <li><Link to="/help" className="hover:text-purple-400 transition">Help Center</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/events?category=concerts" className="hover:text-purple-400 transition">Concerts</Link></li>
              <li><Link to="/events?category=comedy" className="hover:text-purple-400 transition">Comedy Shows</Link></li>
              <li><Link to="/events?category=workshops" className="hover:text-purple-400 transition">Workshops</Link></li>
              <li><Link to="/events?category=cultural" className="hover:text-purple-400 transition">Cultural Events</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>support@citybeat.com</span>
              </li>
              <li>Ahmedabad, Gujarat, India</li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-purple-400 transition">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-purple-400 transition">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-purple-400 transition">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-purple-400 transition">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center text-gray-400">
          <p>&copy; 2026 CityBeat. All rights reserved. Made with ❤️ in India.</p>
        </div>
      </div>
    </footer>
  );
};
