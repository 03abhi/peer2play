import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Gamepad2, ChevronDown } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import Button from './ui/Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { darkMode, toggleDarkMode } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setActiveDropdown(null);
  };

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
      setActiveDropdown(null);
    }
  };

  const dropdownMenus = {
    gamers: [
      { label: 'Overview', action: () => scrollToSection('gamers') },
      { label: 'Play & Earn', action: () => scrollToSection('gamers') },
      { label: 'Game Library', action: () => scrollToSection('gamers') },
      { label: 'Tournaments', action: () => scrollToSection('gamers') },
    ],
    developers: [
      { label: 'Overview', action: () => scrollToSection('developers') },
      { label: 'SDK & Tools', action: () => scrollToSection('developers') },
      { label: 'Documentation', action: () => scrollToSection('developers') },
      { label: 'Submit Game', action: () => scrollToSection('developers') },
    ],
    influencers: [
      { label: 'Overview', action: () => scrollToSection('influencers') },
      { label: 'Creator Program', action: () => scrollToSection('influencers') },
      { label: 'Host Tournament', action: () => scrollToSection('influencers') },
      { label: 'Analytics', action: () => scrollToSection('influencers') },
    ],
    features: [
      { label: 'All Features', action: () => scrollToSection('features') },
      { label: 'Token Rewards', action: () => scrollToSection('features') },
      { label: 'Asset Ownership', action: () => scrollToSection('features') },
      { label: 'Community', action: () => scrollToSection('features') },
    ],
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Gamepad2 className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            <span className="ml-2 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500 dark:from-purple-400 dark:to-blue-300">
              Peer2Play
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {Object.entries(dropdownMenus).map(([key, items]) => (
              <div key={key} className="relative">
                <button 
                  onClick={() => toggleDropdown(key)}
                  className="flex items-center text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                  <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${activeDropdown === key ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === key && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 z-50">
                    {items.map((item, index) => (
                      <button
                        key={index}
                        onClick={item.action}
                        className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button
              onClick={toggleDarkMode}
              className={`p-3 rounded-full transition-all duration-300 border-2 shadow-lg transform hover:scale-105 ${
                darkMode 
                  ? 'bg-yellow-100 border-yellow-300 hover:bg-yellow-200 hover:border-yellow-400' 
                  : 'bg-gray-800 border-gray-600 hover:bg-gray-700 hover:border-gray-500'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="h-6 w-6 text-yellow-600" />
              ) : (
                <Moon className="h-6 w-6 text-gray-300" />
              )}
            </button>
            <Button onClick={() => window.open('#', '_blank')}>
              Get Started
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden space-x-4">
            <button
              onClick={toggleDarkMode}
              className={`p-3 rounded-full transition-all duration-300 border-2 shadow-lg ${
                darkMode 
                  ? 'bg-yellow-100 border-yellow-300 hover:bg-yellow-200' 
                  : 'bg-gray-800 border-gray-600 hover:bg-gray-700'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="h-5 w-5 text-yellow-600" />
              ) : (
                <Moon className="h-5 w-5 text-gray-300" />
              )}
            </button>
            <button
              onClick={toggleMenu}
              className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${
        isMenuOpen 
          ? 'max-h-[80vh] opacity-100 visible overflow-y-auto' 
          : 'max-h-0 opacity-0 invisible overflow-hidden'
      }`}>
        <div className="px-4 py-2 space-y-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg shadow-lg">
          {Object.entries(dropdownMenus).map(([key, items]) => (
            <div key={key} className="py-2">
              <button
                onClick={() => toggleDropdown(key)}
                className="flex items-center justify-between w-full px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-gray-700 rounded-md"
              >
                <span>{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${activeDropdown === key ? 'rotate-180' : ''}`} />
              </button>
              <div className={`mt-1 space-y-1 ${activeDropdown === key ? 'block' : 'hidden'}`}>
                {items.map((item, index) => (
                  <button
                    key={index}
                    onClick={item.action}
                    className="block w-full text-left px-6 py-2 text-gray-600 dark:text-gray-400 hover:bg-purple-50 dark:hover:bg-gray-700 rounded-md"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="px-3 py-2">
            <Button fullWidth onClick={() => window.open('#', '_blank')}>
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;