import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Globe, Plus } from 'lucide-react';
import { useLocalization } from '../../localization/LocalizationContext';
import { availableLanguages } from '../../localization/languages';
import { Button } from './Button';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useLocalization();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLanguage = availableLanguages.find(lang => lang.code === language);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (languageCode: string) => {
    setLanguage(languageCode as any);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        aria-label={t.language.selectLanguage}
      >
        <Globe className="h-4 w-4 mr-2" />
        <span className="mr-1">{currentLanguage?.flag}</span>
        <span className="mr-2">{currentLanguage?.nativeName}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute bottom-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="py-1">
            <div className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-100">
              {t.language.selectLanguage}
            </div>
            
            {availableLanguages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full flex items-center px-3 py-2 text-sm hover:bg-gray-50 transition-colors duration-200 ${
                  language === lang.code ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                }`}
              >
                <span className="mr-3 text-lg">{lang.flag}</span>
                <div className="flex-1 text-left">
                  <div className="font-medium">{lang.nativeName}</div>
                  <div className="text-xs text-gray-500">{lang.name}</div>
                </div>
                {language === lang.code && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-2" />
                )}
              </button>
            ))}
            
            <div className="border-t border-gray-100 mt-1">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start px-3 py-2 text-sm text-gray-500 hover:text-gray-700"
                leftIcon={<Plus className="h-4 w-4" />}
                disabled
              >
                {t.language.suggestNewLanguage}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};