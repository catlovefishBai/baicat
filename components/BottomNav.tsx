import React from 'react';
import { TabId, NavItemProps } from '../types';

const NavItem: React.FC<NavItemProps> = ({ id, label, icon, isActive, onClick }) => (
  <button
    onClick={() => onClick(id)}
    className={`flex flex-col items-center gap-1 text-xs px-3 py-2 rounded-[10px] transition-colors duration-200 border-none bg-transparent outline-none cursor-pointer ${
      isActive ? 'text-accent bg-[rgba(43,142,247,0.06)]' : 'text-muted'
    }`}
  >
    <div className="text-xl leading-none">{icon}</div>
    <div className="font-medium">{label}</div>
  </button>
);

interface BottomNavProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed left-3 right-3 bottom-3 h-16 bg-gradient-to-b from-white to-[#fbfdff] rounded-2xl flex justify-around items-center shadow-nav z-40 px-2">
      <NavItem 
        id="home" 
        label="主页" 
        icon="🏠" 
        isActive={activeTab === 'home'} 
        onClick={onTabChange} 
      />
      <NavItem 
        id="card" 
        label="校园卡" 
        icon="💳" 
        isActive={activeTab === 'card'} 
        onClick={onTabChange} 
      />
      <NavItem 
        id="settings" 
        label="设置" 
        icon="⚙️" 
        isActive={activeTab === 'settings'} 
        onClick={onTabChange} 
      />
    </nav>
  );
};

export default BottomNav;