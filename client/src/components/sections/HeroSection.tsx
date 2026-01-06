import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export function HeroSection() {
  const handleViewMenu = () => {
    const menuSection = document.getElementById('menu-section');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleGetDirections = () => {
    window.open('https://maps.google.com/?q=4W3X+4V+Kishanganj+Bihar', '_blank');
  };

  return (
    <div className="relative w-full h-screen overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1920&h=1080&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <div className="space-y-6 max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-lg">
            Urban Theka Cafe
          </h1>
          <p className="text-xl md:text-2xl text-amber-100 drop-shadow-md">
            Your Affordable Urban Hangout
          </p>
          <p className="text-lg text-gray-100 drop-shadow-md">
            Where great food meets great vibes
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              onClick={handleViewMenu}
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              View Menu
            </Button>
            <Button
              onClick={handleGetDirections}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Get Directions
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );
}