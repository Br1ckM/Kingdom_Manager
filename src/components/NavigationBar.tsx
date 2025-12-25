import React from 'react';
import { useGameStore } from '../store/gameStore';
import { GameState } from '../types/game';

interface NavItem {
  id: GameState['currentView'];
  icon: string;
  label: string;
}

const NavigationBar: React.FC = () => {
  const currentView = useGameStore((state) => state.currentView);
  const setCurrentView = useGameStore((state) => state.setCurrentView);

  const navItems: NavItem[] = [
    { id: 'city', icon: '🏛️', label: 'City' },
    { id: 'adventurers', icon: '⚔️', label: 'Heroes' },
    { id: 'quests', icon: '📜', label: 'Quests' },
    { id: 'resources', icon: '📦', label: 'Resources' },
  ];

  return (
    <nav className="glass-dark px-2 py-3 flex justify-around items-center border-t border-white/10">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setCurrentView(item.id)}
          className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all touch-target ${
            currentView === item.id
              ? 'bg-fantasy-accent text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <span className="text-2xl">{item.icon}</span>
          <span className="text-xs font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default NavigationBar;
