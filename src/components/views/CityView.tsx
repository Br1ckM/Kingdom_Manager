import React, { useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { BUILDINGS } from '../../data/buildings';
import { BuildingType } from '../../types/game';

const CityView: React.FC = () => {
  const buildings = useGameStore((state) => state.buildings);
  const unlockedBuildings = useGameStore((state) => state.unlockedBuildings);
  const cityGrid = useGameStore((state) => state.cityGrid);
  const startConstruction = useGameStore((state) => state.startConstruction);
  const collectFromBuilding = useGameStore((state) => state.collectFromBuilding);
  const canAfford = useGameStore((state) => state.canAfford);

  const [selectedBuildingType, setSelectedBuildingType] = useState<BuildingType | null>(null);
  const [buildMode, setBuildMode] = useState(false);

  const CELL_SIZE = 40;

  const handleCellClick = (x: number, y: number) => {
    if (buildMode && selectedBuildingType) {
      const result = startConstruction(selectedBuildingType, { x, y });
      if (result) {
        setBuildMode(false);
        setSelectedBuildingType(null);
      }
    } else {
      const building = buildings.find(
        b => x >= b.position.x && x < b.position.x + BUILDINGS[b.type].size.width &&
             y >= b.position.y && y < b.position.y + BUILDINGS[b.type].size.height
      );
      if (building && !building.isConstructing) {
        collectFromBuilding(building.id);
      }
    }
  };

  const startBuildMode = (type: BuildingType) => {
    setSelectedBuildingType(type);
    setBuildMode(true);
  };

  const renderGrid = () => {
    const cells = [];
    for (let y = 0; y < cityGrid.height; y++) {
      for (let x = 0; x < cityGrid.width; x++) {
        const building = buildings.find(
          b => x >= b.position.x && x < b.position.x + BUILDINGS[b.type].size.width &&
               y >= b.position.y && y < b.position.y + BUILDINGS[b.type].size.height
        );

        const isOrigin = building && x === building.position.x && y === building.position.y;

        cells.push(
          <div
            key={`${x}-${y}`}
            onClick={() => handleCellClick(x, y)}
            className={`border border-white/10 flex items-center justify-center text-xs cursor-pointer transition-all ${
              building
                ? building.isConstructing
                  ? 'bg-yellow-600/40'
                  : 'bg-fantasy-blue hover:bg-fantasy-blue/80'
                : 'bg-fantasy-dark/50 hover:bg-fantasy-purple/50'
            }`}
            style={{
              width: CELL_SIZE,
              height: CELL_SIZE,
            }}
          >
            {isOrigin && (
              <div className="text-center">
                {building.isConstructing ? (
                  <div className="flex flex-col items-center">
                    <span className="text-lg">🏗️</span>
                    <span className="text-[8px]">{Math.floor(building.constructionProgress)}%</span>
                  </div>
                ) : (
                  <span className="text-lg">
                    {BUILDINGS[building.type].category === 'residential' && '🏠'}
                    {BUILDINGS[building.type].category === 'production' && '⚒️'}
                    {BUILDINGS[building.type].category === 'military' && '⚔️'}
                    {BUILDINGS[building.type].category === 'mystical' && '🔮'}
                    {BUILDINGS[building.type].category === 'economic' && '💰'}
                  </span>
                )}
              </div>
            )}
          </div>
        );
      }
    }
    return cells;
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-1 overflow-auto p-4">
        <div
          className="grid mx-auto"
          style={{
            gridTemplateColumns: `repeat(${cityGrid.width}, ${CELL_SIZE}px)`,
            width: 'fit-content',
          }}
        >
          {renderGrid()}
        </div>
      </div>

      <div className="glass-dark p-3 border-t border-white/10 max-h-48 overflow-y-auto">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold">Buildings</h3>
          {buildMode && (
            <button
              onClick={() => {
                setBuildMode(false);
                setSelectedBuildingType(null);
              }}
              className="text-xs px-3 py-1 bg-red-500 rounded text-white"
            >
              Cancel
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {unlockedBuildings.map((type) => {
            const def = BUILDINGS[type];
            const affordable = canAfford(def.cost);
            return (
              <button
                key={type}
                onClick={() => startBuildMode(type)}
                disabled={!affordable || buildMode}
                className={`glass p-2 rounded-lg text-left transition-all touch-target ${
                  affordable && !buildMode
                    ? 'hover:bg-white/10'
                    : 'opacity-50 cursor-not-allowed'
                } ${selectedBuildingType === type ? 'ring-2 ring-fantasy-accent' : ''}`}
              >
                <div className="text-lg mb-1">
                  {def.category === 'residential' && '🏠'}
                  {def.category === 'production' && '⚒️'}
                  {def.category === 'military' && '⚔️'}
                  {def.category === 'mystical' && '🔮'}
                  {def.category === 'economic' && '💰'}
                </div>
                <div className="text-xs font-semibold mb-1">{def.name}</div>
                <div className="text-[10px] text-gray-400">
                  {Object.entries(def.cost).map(([res, amt]) => (
                    <span key={res} className="mr-1">
                      {res === 'gold' && '💰'}
                      {res === 'wood' && '🪵'}
                      {res === 'stone' && '🪨'}
                      {res === 'iron' && '⚙️'}
                      {amt}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CityView;
