import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, TranslationKeys } from '../types/localization';
import { en } from './translations/en';
import { ro } from './translations/ro';
import { th } from './translations/th';
import { storage } from '../services/storage';

interface LocalizationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TranslationKeys;
}

const translations: Record<Language, TranslationKeys> = {
  en,
  ro,
  th
};

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

interface LocalizationProviderProps {
  children: ReactNode;
}

export const LocalizationProvider: React.FC<LocalizationProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Try to get language from storage, fallback to browser language, then English
    const storedLanguage = storage.get<Language>('selectedLanguage');
    if (storedLanguage && translations[storedLanguage]) {
      return storedLanguage;
    }
    
    // Check browser language
    const browserLanguage = navigator.language.toLowerCase();
    if (browserLanguage.startsWith('ro')) {
      return 'ro';
    }
    
    return 'ro';
  });

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    storage.set('selectedLanguage', newLanguage);
  };

  const t = translations[language];

  useEffect(() => {
    // Update document language attribute
    document.documentElement.lang = language;
  }, [language]);

  const value: LocalizationContextType = {
    language,
    setLanguage,
    t
  };

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = (): LocalizationContextType => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};