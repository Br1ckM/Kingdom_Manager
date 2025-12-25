import React from 'react';
import { useGameStore } from '../store/gameStore';

const ResourceBar: React.FC = () => {
  const resources = useGameStore((state) => state.resources);
  const cityName = useGameStore((state) => state.cityName);

  const displayResources = [
    { key: 'gold' as const, icon: '💰', color: 'text-yellow-400' },
    { key: 'food' as const, icon: '🌾', color: 'text-green-400' },
    { key: 'wood' as const, icon: '🪵', color: 'text-amber-600' },
    { key: 'stone' as const, icon: '🪨', color: 'text-gray-400' },
    { key: 'iron' as const, icon: '⚙️', color: 'text-slate-400' },
  ];

  return (
    <div className="glass-dark px-3 py-2 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-fantasy-gold font-bold text-sm md:text-base">🏰 {cityName}</span>
      </div>
      <div className="flex items-center gap-3 md:gap-4 overflow-x-auto">
        {displayResources.map(({ key, icon, color }) => (
          <div key={key} className="flex items-center gap-1 whitespace-nowrap">
            <span className="text-base md:text-lg">{icon}</span>
            <span className={`font-semibold text-xs md:text-sm ${color}`}>
              {Math.floor(resources[key])}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourceBar;
