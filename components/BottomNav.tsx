import React from 'react';
import { Screen } from '../types';
import { HomeIcon, ProjectsIcon, CreateIcon, CollaborationsIcon, AnalyticsIcon } from './icons';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const NavItem: React.FC<{
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
  isCentral?: boolean;
}> = ({ icon: Icon, label, isActive, onClick, isCentral = false }) => {
  const activeClass = isActive ? 'text-brand-orange' : 'text-medium-text';
  
  if (isCentral) {
    return (
        <button onClick={onClick} className="flex flex-col items-center justify-center w-full">
            <div className={`-mt-8 rounded-full p-1 transition-colors duration-200 ${isActive ? 'bg-dark-bg' : 'bg-transparent'}`}>
                <div className={`bg-brand-orange text-black h-16 w-16 rounded-full flex items-center justify-center shadow-lg shadow-brand-orange/30 animate-subtle-glow`}>
                    <Icon className="h-8 w-8" />
                </div>
            </div>
            <span className={`text-xs mt-1 transition-colors duration-200 ${activeClass}`}>{label}</span>
        </button>
    )
  }

  return (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 hover:text-brand-orange ${activeClass}`}>
      <Icon className="h-6 w-6 mb-1" />
      <span className="text-xs">{label}</span>
    </button>
  );
};

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const navItems = [
    { screen: Screen.Home, label: 'Home', icon: HomeIcon },
    { screen: Screen.Plan, label: 'Plan', icon: ProjectsIcon },
    { screen: Screen.Create, label: 'Create', icon: CreateIcon, isCentral: true },
    { screen: Screen.Connect, label: 'Connect', icon: CollaborationsIcon },
    { screen: Screen.Analytics, label: 'Analytics', icon: AnalyticsIcon },
  ];

  const mainScreens = [Screen.Home, Screen.Plan, Screen.Create, Screen.Connect, Screen.Analytics];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-dark-card border-t border-dark-border md:hidden z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <NavItem
            key={item.screen}
            icon={item.icon}
            label={item.label}
            isActive={activeScreen === item.screen}
            onClick={() => onNavigate(item.screen)}
            isCentral={item.isCentral}
          />
        ))}
      </div>
    </div>
  );
};