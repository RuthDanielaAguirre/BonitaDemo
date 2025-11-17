import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'products', label: 'Products' },
    { id: 'booking', label: 'Book Now' },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 hidden md:block">
        <div className="mx-4 mt-4">
          <div 
            className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl shadow-lg px-6 py-4"
            style={{
              boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.1)',
            }}
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C3416E] to-[#C4D2C6] flex items-center justify-center">
                  <span className="text-white">Bonita</span>
                </div>
                <span className="text-[#302D2D]">Bonita</span>
              </div>

              <div className="flex items-center gap-6">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`transition-all duration-200 ${
                      currentPage === item.id
                        ? 'text-[#C3416E]'
                        : 'text-[#302D2D] hover:text-[#C3416E]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <Button
                  onClick={() => onNavigate('login')}
                  variant="ghost"
                  className="text-[#302D2D] hover:text-[#C3416E]"
                >
                  Login
                </Button>
                <Button
                  onClick={() => onNavigate('signup')}
                  className="bg-[#C3416E] hover:bg-[#C3416E]/90 text-white"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 md:hidden">
        <div className="m-4">
          <div 
            className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl shadow-lg px-4 py-3"
            style={{
              boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.1)',
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C3416E] to-[#C4D2C6] flex items-center justify-center">
                  <span className="text-white text-sm">FT</span>
                </div>
                <span className="text-[#302D2D] text-sm">Facial Training</span>
              </div>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-[#302D2D] p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="m-4 mt-2">
            <div 
              className="backdrop-blur-lg bg-white/20 border border-white/30 rounded-2xl shadow-lg p-4"
              style={{
                boxShadow: '0 8px 32px 0 rgba(195, 65, 110, 0.1)',
              }}
            >
              <div className="flex flex-col gap-3">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setIsMenuOpen(false);
                    }}
                    className={`text-left px-4 py-2 rounded-lg transition-all ${
                      currentPage === item.id
                        ? 'bg-[#C3416E]/10 text-[#C3416E]'
                        : 'text-[#302D2D] hover:bg-white/30'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="border-t border-white/30 my-2"></div>
                <Button
                  onClick={() => {
                    onNavigate('login');
                    setIsMenuOpen(false);
                  }}
                  variant="ghost"
                  className="text-[#302D2D] hover:text-[#C3416E] justify-start"
                >
                  Login
                </Button>
                <Button
                  onClick={() => {
                    onNavigate('signup');
                    setIsMenuOpen(false);
                  }}
                  className="bg-[#C3416E] hover:bg-[#C3416E]/90 text-white"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
