import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function LocationSection() {
  const handleGetDirections = () => {
    window.open('https://maps.google.com/?q=4W3X+4V+Kishanganj+Bihar', '_blank');
  };

  const isOpen = () => {
    const now = new Date();
    const hours = now.getHours();
    return hours >= 12 && hours < 23; // Open from 12 PM to 11 PM
  };

  return (
    <section id="location-section" className="py-20 px-4 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
          Find Us
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-2xl h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.8234567890123!2d87.4567!3d25.4321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e1234567890d%3A0x1234567890abcdef!2sKishanganj%2C%20Bihar%20855107!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-amber-500/50 transition-colors duration-300">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Address</h3>
                  <p className="text-gray-300 mb-4">
                    Shop No. 2, Jalan Complex<br />
                    Near SBI Gandhi Chowk<br />
                    Kishanganj, Bihar 855107
                  </p>
                  <Button
                    onClick={handleGetDirections}
                    className="bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    Get Directions
                  </Button>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-amber-500/50 transition-colors duration-300">
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Hours</h3>
                  <div className="space-y-2 text-gray-300 mb-4">
                    <p>Monday - Sunday</p>
                    <p>12:00 PM - 11:00 PM</p>
                  </div>
                  <div className={`inline-block px-4 py-2 rounded-full font-bold ${
                    isOpen()
                      ? 'bg-green-500/20 text-green-300 border border-green-500/50'
                      : 'bg-red-500/20 text-red-300 border border-red-500/50'
                  }`}>
                    {isOpen() ? '🟢 Open Now' : '🔴 Closed'}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-amber-500/50 transition-colors duration-300 flex items-start gap-4">
                <Phone className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                  <a href="tel:+919876543210" className="text-amber-400 hover:text-amber-300 transition-colors">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-amber-500/50 transition-colors duration-300 flex items-start gap-4">
                <Mail className="w-6 h-6 text-amber-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                  <a href="mailto:info@urbantheka.com" className="text-amber-400 hover:text-amber-300 transition-colors">
                    info@urbantheka.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}