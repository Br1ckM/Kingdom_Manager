import React from 'react';
import { useGameStore } from '../../store/gameStore';
import { CLASSES } from '../../data/adventurers';
import { AdventurerClass } from '../../types/game';

const AdventurersView: React.FC = () => {
  const adventurers = useGameStore((state) => state.adventurers);
  const maxAdventurers = useGameStore((state) => state.maxAdventurers);
  const unlockedClasses = useGameStore((state) => state.unlockedClasses);
  const recruitAdventurer = useGameStore((state) => state.recruitAdventurer);
  const dismissAdventurer = useGameStore((state) => state.dismissAdventurer);
  const canAfford = useGameStore((state) => state.canAfford);

  const handleRecruit = (className: AdventurerClass) => {
    const classDef = CLASSES[className];
    const cost = { gold: 100 * classDef.tier };
    if (canAfford(cost)) {
      recruitAdventurer(className);
    }
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-4">
          <h2 className="text-xl font-bold mb-2">Your Heroes</h2>
          <p className="text-sm text-gray-400 mb-4">
            {adventurers.length} / {maxAdventurers} Heroes
          </p>

          {adventurers.length === 0 ? (
            <div className="glass p-6 rounded-lg text-center text-gray-400">
              <span className="text-4xl mb-2 block">⚔️</span>
              <p>No heroes yet. Recruit your first adventurer below!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {adventurers.map((adventurer) => {
                const classDef = CLASSES[adventurer.class];
                return (
                  <div key={adventurer.id} className="glass p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-lg">{adventurer.name}</h3>
                        <p className="text-sm text-fantasy-gold">{classDef.name}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs px-2 py-1 rounded bg-fantasy-blue">
                          Lv {adventurer.level}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          adventurer.status === 'idle' ? 'bg-green-600' :
                          adventurer.status === 'on_quest' ? 'bg-yellow-600' :
                          'bg-gray-600'
                        }`}>
                          {adventurer.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="text-xs">
                        <span className="text-gray-400">HP:</span>
                        <div className="bg-gray-700 h-2 rounded-full overflow-hidden mt-1">
                          <div
                            className="bg-red-500 h-full"
                            style={{ width: `${(adventurer.health / adventurer.maxHealth) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-xs">
                        <span className="text-gray-400">Morale:</span>
                        <div className="bg-gray-700 h-2 rounded-full overflow-hidden mt-1">
                          <div
                            className="bg-blue-500 h-full"
                            style={{ width: `${adventurer.morale}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2 mb-3 text-xs">
                      <div className="text-center">
                        <div className="text-gray-400">STR</div>
                        <div className="font-bold text-red-400">{adventurer.stats.strength}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-gray-400">AGI</div>
                        <div className="font-bold text-green-400">{adventurer.stats.agility}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-gray-400">INT</div>
                        <div className="font-bold text-blue-400">{adventurer.stats.intelligence}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-gray-400">CON</div>
                        <div className="font-bold text-yellow-400">{adventurer.stats.constitution}</div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="text-xs text-gray-400 mb-1">Skills:</div>
                      <div className="flex flex-wrap gap-1">
                        {adventurer.skills.map((skill) => (
                          <span key={skill} className="text-xs px-2 py-1 bg-fantasy-purple rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {adventurer.status === 'idle' && (
                      <button
                        onClick={() => dismissAdventurer(adventurer.id)}
                        className="w-full text-xs py-2 bg-red-600/50 hover:bg-red-600 rounded transition-all"
                      >
                        Dismiss
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Recruit Heroes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {unlockedClasses.map((className) => {
              const classDef = CLASSES[className];
              const cost = { gold: 100 * classDef.tier };
              const affordable = canAfford(cost);
              const canRecruit = adventurers.length < maxAdventurers && affordable;

              return (
                <div key={className} className="glass p-4 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold">{classDef.name}</h3>
                      <p className="text-xs text-gray-400">Tier {classDef.tier}</p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded bg-fantasy-gold text-black font-semibold">
                      💰 {100 * classDef.tier}
                    </span>
                  </div>

                  <p className="text-xs text-gray-300 mb-3">{classDef.description}</p>

                  <div className="grid grid-cols-4 gap-2 mb-3 text-xs">
                    <div className="text-center">
                      <div className="text-gray-400">STR</div>
                      <div className="font-bold">{classDef.baseStats.strength}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400">AGI</div>
                      <div className="font-bold">{classDef.baseStats.agility}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400">INT</div>
                      <div className="font-bold">{classDef.baseStats.intelligence}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400">CON</div>
                      <div className="font-bold">{classDef.baseStats.constitution}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRecruit(className)}
                    disabled={!canRecruit}
                    className={`w-full py-2 rounded font-semibold text-sm touch-target ${
                      canRecruit
                        ? 'bg-fantasy-accent hover:bg-fantasy-accent/80'
                        : 'bg-gray-600 cursor-not-allowed opacity-50'
                    }`}
                  >
                    {adventurers.length >= maxAdventurers ? 'Max Heroes' : 'Recruit'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdventurersView;
