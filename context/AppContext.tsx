
import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { initDB, loadInitialData, getUserProgress, updateUserProgress } from '../services/db';
import type { UserProgress } from '../types';

interface AppContextType {
  isReady: boolean;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  progress: UserProgress | null;
  updateProgress: (newProgress: Partial<UserProgress>) => Promise<void>;
  checkStreak: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isReady, setIsReady] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    const initializeApp = async () => {
      await initDB();
      await loadInitialData();
      const userProgress = await getUserProgress();
      setProgress(userProgress);
      setIsReady(true);
    };
    initializeApp();
  }, []);
  
  const checkStreak = useCallback(() => {
    if (progress) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const lastPracticedDate = new Date(progress.last_practiced);
      lastPracticedDate.setHours(0, 0, 0, 0);
      
      const diffTime = today.getTime() - lastPracticedDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays > 1) {
        // Streak is broken
        updateUserProgress({ streak: 0 }).then(newProg => setProgress(newProg));
      }
    }
  }, [progress]);

  useEffect(() => {
    if (isReady) {
      checkStreak();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady]);


  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };
  
  const updateProgress = async (newProgress: Partial<UserProgress>) => {
    const updated = await updateUserProgress(newProgress);
    setProgress(updated);
  };

  return (
    <AppContext.Provider value={{ isReady, isDarkMode, toggleDarkMode, progress, updateProgress, checkStreak }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
