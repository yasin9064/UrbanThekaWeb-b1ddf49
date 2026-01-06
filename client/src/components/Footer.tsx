import { Facebook, Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Urban Theka
            </h3>
            <p className="text-gray-400">
              Your affordable urban hangout for great food and better vibes.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#menu-section" className="hover:text-amber-400 transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#location-section" className="hover:text-amber-400 transition-colors">
                  Location
                </a>
              </li>
              <li>
                <a href="#gallery-section" className="hover:text-amber-400 transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact-section" className="hover:text-amber-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-400" />
              Hours
            </h4>
            <div className="text-gray-400 space-y-1">
              <p>Monday - Sunday</p>
              <p>12:00 PM - 11:00 PM</p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
                <Phone className="w-4 h-4" />
                +91 98765 43210
              </a>
              <a href="mailto:info@urbantheka.com" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
                <Mail className="w-4 h-4" />
                info@urbantheka.com
              </a>
              <a href="https://maps.google.com/?q=4W3X+4V+Kishanganj+Bihar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
                <MapPin className="w-4 h-4" />
                Kishanganj, Bihar
              </a>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Urban Theka Cafe. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="https://facebook.com/urbanthekacafe"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-gray-800 hover:bg-blue-600 rounded-full transition-colors duration-300"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/urbanthekacafe"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-gray-800 hover:bg-pink-600 rounded-full transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-gray-800 hover:bg-green-600 rounded-full transition-colors duration-300"
            >
              <span className="text-lg">💬</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}