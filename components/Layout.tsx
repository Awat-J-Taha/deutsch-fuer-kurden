
import React from 'react';
import Header from './Header';
import { useAppContext } from '../context/AppContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isReady } = useAppContext();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 sm:p-6 md:p-8">
        {isReady ? (
          children
        ) : (
          <div className="flex justify-center items-center h-64">
             <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        )}
      </main>
      <footer className="bg-secondary-200 dark:bg-secondary-800 text-center p-4 text-sm text-secondary-500">
        <p>Deutsch für Kurden - 2024</p>
      </footer>
    </div>
  );
};

export default Layout;
