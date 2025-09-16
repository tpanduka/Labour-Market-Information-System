import React, { useState, useRef, useMemo, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';

interface SearchableSelectProps {
  id: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({ id, label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Effect to handle clicks outside the component
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Effect to focus input when dropdown opens
  useEffect(() => {
    if (isOpen) {
      // Timeout ensures the element is visible before focusing
      setTimeout(() => inputRef.current?.focus(), 0);
      setActiveIndex(-1); // Reset active index on open
    }
  }, [isOpen]);
  
  const filteredOptions = useMemo(() => 
    options.filter(option => 
      option.toLowerCase().includes(searchTerm.toLowerCase())
    ), [options, searchTerm]);

  // Effect to scroll to the active item on keyboard navigation
  useEffect(() => {
    if (activeIndex >= 0 && listRef.current?.children[activeIndex]) {
      listRef.current.children[activeIndex].scrollIntoView({
        block: 'nearest',
      });
    }
  }, [activeIndex]);

  const handleSelect = (option: string) => {
    onChange(option);
    setSearchTerm('');
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'Escape':
        setIsOpen(false);
        break;
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % filteredOptions.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + filteredOptions.length) % filteredOptions.length);
        break;
      case 'Enter':
        if (activeIndex >= 0) {
          e.preventDefault();
          handleSelect(filteredOptions[activeIndex]);
        }
        break;
      case 'Tab':
        setIsOpen(false);
        break;
    }
  };

  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">{label}</label>
      <div className="relative" ref={dropdownRef}>
        <button
          id={id}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-2 text-left bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-secondary focus:border-transparent transition flex justify-between items-center"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className="truncate text-gray-800 dark:text-gray-200">{value || 'Select an option'}</span>
          <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
          <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg" onKeyDown={handleKeyDown}>
            <div className="p-2 border-b border-gray-200 dark:border-gray-700">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search..."
                  className="w-full py-2 pl-10 pr-3 border border-gray-200 dark:border-gray-600 rounded-md focus:ring-1 focus:ring-secondary focus:outline-none bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setActiveIndex(0); // Reset focus to top on search
                  }}
                  aria-label="Search options"
                />
              </div>
            </div>
            <ul ref={listRef} className="max-h-60 overflow-y-auto p-1" role="listbox" aria-label={label}>
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => (
                  <li
                    key={option}
                    onClick={() => handleSelect(option)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`p-2 my-1 rounded-md cursor-pointer text-gray-800 dark:text-gray-200 hover:bg-secondary/10 dark:hover:bg-secondary/20 transition-colors ${index === activeIndex ? 'bg-secondary/10 dark:bg-secondary/20' : ''}`}
                    role="option"
                    aria-selected={value === option}
                    id={`${id}-option-${index}`}
                  >
                    {option}
                  </li>
                ))
              ) : (
                <li className="p-2 text-gray-500 dark:text-gray-400 text-center">No results found</li>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchableSelect;