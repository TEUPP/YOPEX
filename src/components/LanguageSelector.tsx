import { Languages } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../i18n/translations';
import { useState, useRef, useEffect } from 'react';

const languageNames: Record<Language, string> = {
  nl: 'Nederlands',
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
};

const languageFlags: Record<Language, string> = {
  nl: '🇳🇱',
  en: '🇬🇧',
  de: '🇩🇪',
  fr: '🇫🇷',
  es: '🇪🇸',
};

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors"
        aria-label="Select language"
      >
        <Languages className="w-5 h-5 text-gray-700" />
        <span className="text-2xl">{languageFlags[language]}</span>
        <span className="hidden md:inline text-gray-700 font-medium">
          {languageNames[language]}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
          {(Object.keys(languageNames) as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              className={`w-full px-4 py-2 text-left flex items-center gap-3 hover:bg-slate-50 transition-colors ${
                language === lang ? 'bg-slate-50' : ''
              }`}
            >
              <span className="text-2xl">{languageFlags[lang]}</span>
              <span className="text-gray-700 font-medium">{languageNames[lang]}</span>
              {language === lang && (
                <span className="ml-auto text-yopex-gold font-bold">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
