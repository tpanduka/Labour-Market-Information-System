
import React from 'react';
import { Globe, BarChart } from 'lucide-react';
import { Language } from '../types';
import { LANGUAGES } from '../constants';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  title: string;
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, currentLanguage, onLanguageChange, theme, onThemeToggle }) => {
  return (
    <header className="bg-gradient-to-r from-primary to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <BarChart className="w-10 h-10 sm:w-12 sm:h-12 text-accent shrink-0" aria-hidden="true" />
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-wider">
              {title}
            </h1>
            <p 
              className="text-xs sm:text-sm text-blue-200 animate-fade-in-up"
              style={{ animationDelay: '0.2s', animationFillMode: 'backwards' }}
            >
              Ministry of Education,Higher Education and Vocational Education
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
            <ThemeToggle theme={theme} onToggle={onThemeToggle} />
            <div className="relative">
              <div className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 rounded-md p-2 transition-colors">
                <Globe className="w-5 h-5" />
                <select
                  value={currentLanguage}
                  onChange={(e) => onLanguageChange(e.target.value as Language)}
                  className="bg-transparent text-white focus:outline-none appearance-none cursor-pointer"
                  aria-label="Select language"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang} className="text-dark dark:bg-gray-800 dark:text-light">
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
