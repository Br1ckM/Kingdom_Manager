import React, { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { Quest } from '../../types/game';

const QuestsView: React.FC = () => {
  const availableQuests = useGameStore((state) => state.availableQuests);
  const activeQuests = useGameStore((state) => state.activeQuests);
  const adventurers = useGameStore((state) => state.adventurers);
  const startQuest = useGameStore((state) => state.startQuest);
  const refreshQuestBoard = useGameStore((state) => state.refreshQuestBoard);

  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);
  const [selectedAdventurers, setSelectedAdventurers] = useState<string[]>([]);

  const idleAdventurers = adventurers.filter(a => a.status === 'idle');

  const handleStartQuest = () => {
    if (selectedQuest && selectedAdventurers.length > 0) {
      const success = startQuest(selectedQuest.id, selectedAdventurers);
      if (success) {
        setSelectedQuest(null);
        setSelectedAdventurers([]);
      }
    }
  };

  const toggleAdventurer = (id: string) => {
    setSelectedAdventurers(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const getQuestTypeIcon = (type: Quest['type']) => {
    switch (type) {
      case 'exploration': return '🗺️';
      case 'combat': return '⚔️';
      case 'gathering': return '🌿';
      case 'escort': return '🛡️';
      case 'investigation': return '🔍';
      case 'diplomacy': return '🤝';
    }
  };

  const getDifficultyColor = (difficulty: Quest['difficulty']) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-600';
      case 'medium': return 'bg-yellow-600';
      case 'hard': return 'bg-orange-600';
      case 'extreme': return 'bg-red-600';
    }
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
    return `${Math.floor(seconds / 3600)}h`;
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4">
        {/* Active Quests */}
        {activeQuests.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3">Active Expeditions</h2>
            <div className="space-y-3">
              {activeQuests.map((activeQuest) => {
                const quest = availableQuests.find(q => q.id === activeQuest.questId);
                if (!quest) return null;

                const timeRemaining = Math.max(0, (activeQuest.endTime - Date.now()) / 1000);
                const progress = ((quest.duration - timeRemaining) / quest.duration) * 100;

                const party = activeQuest.adventurerIds
                  .map(id => adventurers.find(a => a.id === id))
                  .filter(Boolean);

                return (
                  <div key={activeQuest.questId} className="glass p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold flex items-center gap-2">
                          <span>{getQuestTypeIcon(quest.type)}</span>
                          {quest.name}
                        </h3>
                        <p className="text-xs text-gray-400">{quest.description}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${getDifficultyColor(quest.difficulty)}`}>
                        {quest.difficulty}
                      </span>
                    </div>

                    <div className="mb-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-400">Progress</span>
                        <span>{formatTime(Math.ceil(timeRemaining))} remaining</span>
                      </div>
                      <div className="bg-gray-700 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-fantasy-accent h-full transition-all animate-pulse"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-gray-400 mb-1">Party:</div>
                      <div className="flex flex-wrap gap-2">
                        {party.map(adv => (
                          <span key={adv?.id} className="text-xs px-2 py-1 bg-fantasy-blue rounded">
                            {adv?.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Available Quests */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-bold">Quest Board</h2>
            <button
              onClick={refreshQuestBoard}
              className="text-xs px-3 py-2 bg-fantasy-purple rounded hover:bg-fantasy-purple/80 touch-target"
            >
              Refresh
            </button>
          </div>

          {availableQuests.length === 0 ? (
            <div className="glass p-6 rounded-lg text-center text-gray-400">
              <span className="text-4xl mb-2 block">📜</span>
              <p>No quests available. Check back later!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {availableQuests.map((quest) => (
                <div
                  key={quest.id}
                  className={`glass p-4 rounded-lg cursor-pointer transition-all ${
                    selectedQuest?.id === quest.id ? 'ring-2 ring-fantasy-accent' : ''
                  }`}
                  onClick={() => setSelectedQuest(quest)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold flex items-center gap-2">
                        <span>{getQuestTypeIcon(quest.type)}</span>
                        {quest.name}
                      </h3>
                      <p className="text-xs text-gray-400">{quest.description}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded ${getDifficultyColor(quest.difficulty)}`}>
                      {quest.difficulty}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-2 text-xs">
                    <div>
                      <span className="text-gray-400">Duration:</span> {formatTime(quest.duration)}
                    </div>
                    <div>
                      <span className="text-gray-400">Party:</span> {quest.requirements.minAdventurers}-{quest.requirements.maxAdventurers}
                    </div>
                  </div>

                  <div className="mb-2">
                    <div className="text-xs text-gray-400 mb-1">Rewards:</div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {Object.entries(quest.rewards.resources).map(([res, amt]) => (
                        <span key={res} className="px-2 py-1 bg-fantasy-gold/20 rounded">
                          {res === 'gold' && '💰'}
                          {res === 'food' && '🌾'}
                          {res === 'reputation' && '⭐'}
                          {amt}
                        </span>
                      ))}
                      <span className="px-2 py-1 bg-blue-500/20 rounded">
                        ⚡ {quest.rewards.experience} XP
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 text-xs">
                    <span className="px-2 py-1 bg-yellow-600/20 rounded">
                      ⚠️ Injury: {quest.risks.injuryChance}%
                    </span>
                    <span className="px-2 py-1 bg-red-600/20 rounded">
                      💀 Death: {quest.risks.deathChance}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quest Assignment Panel */}
      {selectedQuest && (
        <div className="glass-dark p-4 border-t border-white/10">
          <h3 className="font-bold mb-2">Assign Heroes to: {selectedQuest.name}</h3>
          <p className="text-xs text-gray-400 mb-3">
            Select {selectedQuest.requirements.minAdventurers}-{selectedQuest.requirements.maxAdventurers} heroes
          </p>

          {idleAdventurers.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">
              No idle heroes available
            </p>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2 mb-3 max-h-32 overflow-y-auto">
                {idleAdventurers.map((adv) => (
                  <button
                    key={adv.id}
                    onClick={() => toggleAdventurer(adv.id)}
                    className={`text-left p-2 rounded text-xs transition-all touch-target ${
                      selectedAdventurers.includes(adv.id)
                        ? 'bg-fantasy-accent'
                        : 'bg-fantasy-purple/50 hover:bg-fantasy-purple'
                    }`}
                  >
                    <div className="font-semibold">{adv.name}</div>
                    <div className="text-gray-300">Lv {adv.level} {CLASSES[adv.class]?.name}</div>
                  </button>
                ))}
              </div>

              <button
                onClick={handleStartQuest}
                disabled={
                  selectedAdventurers.length < selectedQuest.requirements.minAdventurers ||
                  selectedAdventurers.length > selectedQuest.requirements.maxAdventurers
                }
                className={`w-full py-3 rounded font-semibold touch-target ${
                  selectedAdventurers.length >= selectedQuest.requirements.minAdventurers &&
                  selectedAdventurers.length <= selectedQuest.requirements.maxAdventurers
                    ? 'bg-fantasy-accent hover:bg-fantasy-accent/80'
                    : 'bg-gray-600 cursor-not-allowed opacity-50'
                }`}
              >
                Start Expedition ({selectedAdventurers.length} heroes)
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

// Import CLASSES at the top
import { CLASSES } from '../../data/adventurers';

export default QuestsView;
