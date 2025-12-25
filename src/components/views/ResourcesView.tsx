import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { Resources } from '../../types/game';

const ResourcesView: React.FC = () => {
  const resources = useGameStore((state) => state.resources);
  const resourceStorage = useGameStore((state) => state.resourceStorage);
  const buildings = useGameStore((state) => state.buildings);

  const resourceInfo: Array<{
    key: keyof Resources;
    name: string;
    icon: string;
    color: string;
    description: string;
  }> = [
    {
      key: 'gold',
      name: 'Gold',
      icon: '💰',
      color: 'text-yellow-400',
      description: 'Primary currency for construction and recruitment',
    },
    {
      key: 'food',
      name: 'Food',
      icon: '🌾',
      color: 'text-green-400',
      description: 'Sustains population and adventurers',
    },
    {
      key: 'wood',
      name: 'Wood',
      icon: '🪵',
      color: 'text-amber-600',
      description: 'Basic construction material',
    },
    {
      key: 'stone',
      name: 'Stone',
      icon: '🪨',
      color: 'text-gray-400',
      description: 'Advanced construction material',
    },
    {
      key: 'iron',
      name: 'Iron',
      icon: '⚙️',
      color: 'text-slate-400',
      description: 'Equipment and advanced buildings',
    },
    {
      key: 'mithril',
      name: 'Mithril',
      icon: '💎',
      color: 'text-cyan-400',
      description: 'Rare metal for legendary equipment',
    },
    {
      key: 'essence',
      name: 'Magical Essence',
      icon: '✨',
      color: 'text-purple-400',
      description: 'Mystical upgrades and enchantments',
    },
    {
      key: 'herbs',
      name: 'Rare Herbs',
      icon: '🌿',
      color: 'text-emerald-400',
      description: 'Alchemy and healing potions',
    },
    {
      key: 'knowledge',
      name: 'Ancient Knowledge',
      icon: '📚',
      color: 'text-blue-400',
      description: 'Research and technology advancement',
    },
    {
      key: 'reputation',
      name: 'Reputation',
      icon: '⭐',
      color: 'text-yellow-300',
      description: 'Unlocks special opportunities and alliances',
    },
  ];

  const completedBuildings = buildings.filter(b => !b.isConstructing);
  const constructingBuildings = buildings.filter(b => b.isConstructing);

  return (
    <div className="h-full overflow-y-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Resources</h2>

      <div className="space-y-3 mb-6">
        {resourceInfo.map(({ key, name, icon, color, description }) => {
          const current = Math.floor(resources[key] || 0);
          const storage = resourceStorage[key];
          const percentage = storage ? (current / storage) * 100 : 0;

          return (
            <div key={key} className="glass p-4 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{icon}</span>
                  <div>
                    <h3 className={`font-bold ${color}`}>{name}</h3>
                    <p className="text-xs text-gray-400">{description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold text-lg ${color}`}>{current}</div>
                  {storage && <div className="text-xs text-gray-400">/ {storage}</div>}
                </div>
              </div>

              {storage && (
                <div className="mt-2">
                  <div className="bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        percentage > 90 ? 'bg-red-500' :
                        percentage > 70 ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <h2 className="text-2xl font-bold mb-4">City Statistics</h2>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="glass p-4 rounded-lg">
          <div className="text-3xl mb-2">🏛️</div>
          <div className="text-2xl font-bold">{completedBuildings.length}</div>
          <div className="text-xs text-gray-400">Buildings</div>
        </div>

        <div className="glass p-4 rounded-lg">
          <div className="text-3xl mb-2">🏗️</div>
          <div className="text-2xl font-bold">{constructingBuildings.length}</div>
          <div className="text-xs text-gray-400">Under Construction</div>
        </div>

        <div className="glass p-4 rounded-lg">
          <div className="text-3xl mb-2">⚔️</div>
          <div className="text-2xl font-bold">{useGameStore.getState().adventurers.length}</div>
          <div className="text-xs text-gray-400">Heroes</div>
        </div>

        <div className="glass p-4 rounded-lg">
          <div className="text-3xl mb-2">📜</div>
          <div className="text-2xl font-bold">{useGameStore.getState().activeQuests.length}</div>
          <div className="text-xs text-gray-400">Active Quests</div>
        </div>
      </div>

      <div className="glass p-4 rounded-lg">
        <h3 className="font-bold mb-3">Game Progress</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Unlocked Buildings:</span>
            <span className="font-semibold">{useGameStore.getState().unlockedBuildings.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Unlocked Classes:</span>
            <span className="font-semibold">{useGameStore.getState().unlockedClasses.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Quests Completed:</span>
            <span className="font-semibold">{useGameStore.getState().completedQuestIds.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcesView;
