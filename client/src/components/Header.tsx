import { useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { ThemeToggle } from './ui/theme-toggle';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export function Header() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const isOpen = () => {
    const now = new Date();
    const hours = now.getHours();
    return hours >= 12 && hours < 23;
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md shadow-md">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <div
          onClick={() => navigate('/')}
          className="text-xl md:text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent cursor-pointer hover:opacity-80 transition-opacity"
        >
          Urban Theka
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => handleNavClick('menu-section')}
            className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
          >
            Menu
          </button>
          <button
            onClick={() => handleNavClick('location-section')}
            className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
          >
            Location
          </button>
          <button
            onClick={() => handleNavClick('gallery-section')}
            className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
          >
            Gallery
          </button>
          <button
            onClick={() => handleNavClick('contact-section')}
            className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
          >
            Contact
          </button>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Status Badge */}
          <div className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
            isOpen()
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}>
            <span className={`w-2 h-2 rounded-full ${isOpen() ? 'bg-green-600' : 'bg-red-600'}`}></span>
            {isOpen() ? 'Open' : 'Closed'}
          </div>

          <ThemeToggle />

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>

          {/* Logout Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            className="text-gray-700 hover:text-red-600"
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-white/95 backdrop-blur-md">
          <nav className="flex flex-col gap-2 p-4">
            <button
              onClick={() => handleNavClick('menu-section')}
              className="text-left px-4 py-2 text-gray-700 hover:bg-amber-50 rounded-lg transition-colors"
            >
              Menu
            </button>
            <button
              onClick={() => handleNavClick('location-section')}
              className="text-left px-4 py-2 text-gray-700 hover:bg-amber-50 rounded-lg transition-colors"
            >
              Location
            </button>
            <button
              onClick={() => handleNavClick('gallery-section')}
              className="text-left px-4 py-2 text-gray-700 hover:bg-amber-50 rounded-lg transition-colors"
            >
              Gallery
            </button>
            <button
              onClick={() => handleNavClick('contact-section')}
              className="text-left px-4 py-2 text-gray-700 hover:bg-amber-50 rounded-lg transition-colors"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}