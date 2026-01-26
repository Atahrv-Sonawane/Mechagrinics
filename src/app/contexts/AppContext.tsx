import React, { createContext, useContext, useState, useEffect } from 'react';
import { JobRecord } from '@/app/services/esp32Service';

interface User {
  phoneNumber: string;
  name: string;
}

interface AppContextType {
  user: User | null;
  darkMode: boolean;
  language: string;
  jobHistory: JobRecord[];
  login: (phoneNumber: string, password: string) => Promise<boolean>;
  logout: () => void;
  toggleDarkMode: () => void;
  setLanguage: (lang: string) => void;
  addJobRecord: (job: JobRecord) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguageState] = useState('English');
  const [jobHistory, setJobHistory] = useState<JobRecord[]>([]);

  // Load saved state from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('mechagrinics_user');
    const savedDarkMode = localStorage.getItem('mechagrinics_darkMode');
    const savedLanguage = localStorage.getItem('mechagrinics_language');
    const savedJobHistory = localStorage.getItem('mechagrinics_jobHistory');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
    if (savedLanguage) {
      setLanguageState(savedLanguage);
    }
    if (savedJobHistory) {
      setJobHistory(JSON.parse(savedJobHistory));
    }
  }, []);

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('mechagrinics_darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const login = async (phoneNumber: string, password: string): Promise<boolean> => {
    // Mock authentication - in production, this would validate against a backend
    if (phoneNumber && password) {
      const newUser = {
        phoneNumber,
        name: 'Farm Operator',
      };
      setUser(newUser);
      localStorage.setItem('mechagrinics_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mechagrinics_user');
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    localStorage.setItem('mechagrinics_language', lang);
  };

  const addJobRecord = (job: JobRecord) => {
    const updatedHistory = [job, ...jobHistory];
    setJobHistory(updatedHistory);
    localStorage.setItem('mechagrinics_jobHistory', JSON.stringify(updatedHistory));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        darkMode,
        language,
        jobHistory,
        login,
        logout,
        toggleDarkMode,
        setLanguage,
        addJobRecord,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
