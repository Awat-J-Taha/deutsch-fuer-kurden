
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { SunIcon, MoonIcon, FireIcon, StarIcon } from './ui/Icons';

const Header: React.FC = () => {
  const { isDarkMode, toggleDarkMode, progress } = useAppContext();
  const location = useLocation();

  return (
    <header className="bg-white dark:bg-secondary-900 shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-xl sm:text-2xl font-bold text-primary-600 dark:text-primary-400">
            Deutsch für Kurden
          </Link>
          <div className="flex items-center space-i-4 sm:space-i-6">
            {location.pathname !== '/' && progress && (
               <div className="hidden sm:flex items-center space-i-4">
                 <div className="flex items-center space-i-1 text-yellow-500">
                    <StarIcon />
                    <span>{progress.points}</span>
                 </div>
                 <div className="flex items-center space-i-1 text-orange-500">
                    <FireIcon />
                    <span>{progress.streak}</span>
                 </div>
              </div>
            )}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-secondary-600 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
