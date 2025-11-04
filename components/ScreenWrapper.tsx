
import React from 'react';
import { BackArrowIcon } from './icons';

interface ScreenWrapperProps {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ title, onBack, children }) => {
  return (
    <div className="bg-dark-bg text-light-text min-h-screen pb-20 md:pb-0">
      <header className="bg-dark-card/80 backdrop-blur-sm sticky top-0 z-40 flex items-center justify-between p-4 border-b border-dark-border">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-dark-border transition-colors">
          <BackArrowIcon className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold text-light-text absolute left-1/2 -translate-x-1/2">{title}</h1>
        <div /> 
      </header>
      <main className="p-4 sm:p-6">
        {children}
      </main>
    </div>
  );
};
