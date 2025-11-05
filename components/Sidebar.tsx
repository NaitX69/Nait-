import React from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const sidebarLinks = [
    "Settings",
    "Help & Support",
    "Community",
    "Refer a Friend",
    "Log Out"
  ];

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-dark-card border-r border-dark-border z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4">
          <h2 className="text-xl font-bold text-light-text mb-6 font-pixel">Snap Studio</h2>
          <nav>
            <ul>
              {sidebarLinks.map(link => (
                <li key={link}>
                  <a href="#" className="block py-2 px-2 rounded-md text-medium-text hover:bg-dark-border hover:text-light-text transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};