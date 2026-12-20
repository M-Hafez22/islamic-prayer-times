import React, { createContext, useState, useEffect, ReactNode } from 'react';

// Define the context type
interface LanguageContextProps {
  language: string;
  setLanguage: (language: string) => void;
}

// Create the context with a default value of `undefined`
export const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

// Define the props for the LanguageProvider component
interface LanguageProviderProps {
  children: ReactNode;
}

/**
 * Get the saved language, or the browser language on the first run (Arabic if unknown)
 */
export const getInitialLanguage = (): string => {
  const storedLanguage = localStorage.getItem('language');
  if (storedLanguage === 'en' || storedLanguage === 'ar') {
    return storedLanguage;
  }
  const browserLanguage = navigator.language;
  if (!browserLanguage) {
    return 'ar';
  }
  return browserLanguage.startsWith('ar') ? 'ar' : 'en';
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<string>(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
