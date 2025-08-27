import React from 'react';
import { Menu, Sun, Moon, Bell, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface MobileHeaderProps {
  onMenuToggle: () => void;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ onMenuToggle }) => {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <header className="md:hidden fixed top-0 left-0 right-0 bg-white dark:bg-gray-900 shadow-sm z-30 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <Menu className="h-6 w-6 text-gray-600 dark:text-gray-400" />
        </button>

        <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
          Dashboard
        </h1>

        <div className="flex items-center space-x-2">
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg transition-all duration-300 border-2 ${
              darkMode 
                ? 'bg-yellow-100 border-yellow-300 hover:bg-yellow-200' 
                : 'bg-gray-800 border-gray-600 hover:bg-gray-700'
            }`}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? (
              <Sun className="h-5 w-5 text-yellow-600" />
            ) : (
              <Moon className="h-5 w-5 text-gray-300" />
            )}
          </button>
          
          <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative">
            <Bell className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            <span className="absolute -top-1 -right-1 h-3 w-3 bg-blue-500 rounded-full"></span>
          </button>
          
          <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default MobileHeader;