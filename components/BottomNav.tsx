
import React from 'react';
import { Screen } from '../types';
import { HomeIcon, ProjectsIcon, AnalyticsIcon, ProfileIcon } from './icons';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const NavItem: React.FC<{
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon: Icon, label, isActive, onClick }) => {
  const activeClass = isActive ? 'text-brand-orange' : 'text-medium-text';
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
    { screen: Screen.Collaborations, label: 'Projects', icon: ProjectsIcon },
    { screen: Screen.Analytics, label: 'Analytics', icon: AnalyticsIcon },
    { screen: Screen.Profile, label: 'Profile', icon: ProfileIcon },
  ];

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
          />
        ))}
      </div>
    </div>
  );
};
