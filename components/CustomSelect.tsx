import React, { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from './icons';

interface CustomSelectProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({ options, value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full" ref={ref}>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full bg-dark-card border border-dark-border rounded-lg p-3 text-left flex justify-between items-center focus:ring-2 focus:ring-brand-orange focus:outline-none"
      >
        <span className={value ? 'text-light-text' : 'text-medium-text'}>{value || placeholder}</span>
        <ChevronDownIcon className={`w-5 h-5 text-medium-text transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute top-full mt-2 w-full bg-dark-card border border-dark-border rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
          {options.map(option => (
            <button 
              key={option} 
              onClick={() => handleSelect(option)} 
              className="w-full text-left px-4 py-2 text-sm text-light-text hover:bg-dark-border transition-colors"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};