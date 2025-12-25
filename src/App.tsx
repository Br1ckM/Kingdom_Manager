import React, { useEffect, useState } from 'react';
import { useGameStore } from './store/gameStore';
import Layout from './components/Layout';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasExistingSave, setHasExistingSave] = useState(false);
  const loadGame = useGameStore((state) => state.loadGame);
  const resetGame = useGameStore((state) => state.resetGame);
  const cityName = useGameStore((state) => state.cityName);

  useEffect(() => {
    // Check for existing save
    const saveExists = localStorage.getItem('kingdom_manager_save');
    setHasExistingSave(!!saveExists);

    if (saveExists) {
      loadGame();
    }

    setIsLoading(false);
  }, [loadGame]);

  const handleNewGame = () => {
    resetGame();
    setHasExistingSave(false);
  };

  const handleContinue = () => {
    setHasExistingSave(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-fantasy-dark">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">🏰</div>
          <div className="text-xl font-bold">Loading Kingdom Manager...</div>
        </div>
      </div>
    );
  }

  if (hasExistingSave) {
    return (
      <div className="flex items-center justify-center h-screen bg-fantasy-dark p-4">
        <div className="glass p-8 rounded-lg max-w-md w-full animate-slide-up">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">🏰</div>
            <h1 className="text-3xl font-bold mb-2">Kingdom Manager</h1>
            <p className="text-gray-400">A Fantasy City Builder</p>
          </div>

          <div className="glass-dark p-4 rounded-lg mb-6">
            <div className="text-sm text-gray-400 mb-1">Saved Kingdom:</div>
            <div className="text-xl font-bold text-fantasy-gold">{cityName}</div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleContinue}
              className="w-full py-4 bg-fantasy-accent hover:bg-fantasy-accent/80 rounded-lg font-bold text-lg transition-all touch-target"
            >
              Continue Game
            </button>
            <button
              onClick={handleNewGame}
              className="w-full py-4 glass hover:bg-white/10 rounded-lg font-semibold transition-all touch-target"
            >
              Start New Game
            </button>
          </div>

          <div className="mt-6 text-center text-xs text-gray-500">
            Auto-saves every 30 seconds
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Layout />
    </div>
  );
};

export default App;
