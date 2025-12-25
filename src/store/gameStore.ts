import { create } from 'zustand';
import { GameState, Building, Adventurer, Quest, ActiveQuest, Resources, BuildingType, AdventurerClass } from '../types/game';
import { BUILDINGS } from '../data/buildings';
import { CLASSES, generateAdventurerName } from '../data/adventurers';
import { generateQuestPool } from '../data/quests';

interface GameActions {
  // Resources
  addResources: (resources: Partial<Resources>) => void;
  spendResources: (resources: Partial<Resources>) => boolean;
  canAfford: (resources: Partial<Resources>) => boolean;
  collectFromBuilding: (buildingId: string) => void;

  // Buildings
  startConstruction: (type: BuildingType, position: { x: number; y: number }) => string | null;
  cancelConstruction: (buildingId: string) => void;
  updateConstructionProgress: () => void;
  canPlaceBuilding: (type: BuildingType, position: { x: number; y: number }) => boolean;

  // Adventurers
  recruitAdventurer: (className: AdventurerClass) => string | null;
  dismissAdventurer: (adventurerId: string) => void;
  updateAdventurerStatus: (adventurerId: string, status: Adventurer['status']) => void;

  // Quests
  startQuest: (questId: string, adventurerIds: string[]) => boolean;
  completeQuest: (questId: string) => void;
  updateActiveQuests: () => void;
  refreshQuestBoard: () => void;

  // Progression
  unlockBuilding: (buildingType: BuildingType) => void;
  unlockClass: (className: AdventurerClass) => void;
  completeResearch: (researchId: string) => void;

  // UI
  setCurrentView: (view: GameState['currentView']) => void;
  selectBuilding: (buildingId: string | undefined) => void;
  selectAdventurer: (adventurerId: string | undefined) => void;

  // Game Loop
  tick: () => void;

  // Save/Load
  saveGame: () => void;
  loadGame: () => boolean;
  resetGame: () => void;
}

const INITIAL_RESOURCES: Resources = {
  gold: 500,
  food: 100,
  wood: 100,
  stone: 50,
  iron: 0,
  mithril: 0,
  essence: 0,
  herbs: 0,
  knowledge: 0,
  reputation: 0,
};

const INITIAL_STATE: GameState = {
  playerId: `player_${Date.now()}`,
  cityName: 'New Kingdom',
  createdAt: Date.now(),
  lastPlayed: Date.now(),
  gameTime: 0,

  resources: { ...INITIAL_RESOURCES },
  resourceStorage: {
    gold: 1000,
    food: 500,
    wood: 500,
    stone: 500,
    iron: 200,
  },

  buildings: [],
  cityGrid: { width: 20, height: 20 },

  adventurers: [],
  maxAdventurers: 5,

  availableQuests: generateQuestPool(5),
  activeQuests: [],
  completedQuestIds: [],

  unlockedBuildings: ['house', 'farm', 'woodcutter', 'quarry', 'barracks'],
  unlockedClasses: ['warrior', 'rogue'],
  unlockedQuests: ['exploration', 'combat', 'gathering'],
  completedResearch: [],

  currentView: 'city',
};

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  ...INITIAL_STATE,

  // RESOURCES
  addResources: (resources) => {
    set((state) => {
      const newResources = { ...state.resources };
      Object.entries(resources).forEach(([key, value]) => {
        const resourceKey = key as keyof Resources;
        const currentValue = newResources[resourceKey] || 0;
        const maxStorage = state.resourceStorage[resourceKey] || Infinity;
        newResources[resourceKey] = Math.min(currentValue + (value || 0), maxStorage);
      });
      return { resources: newResources };
    });
  },

  spendResources: (resources) => {
    const state = get();
    if (!state.canAfford(resources)) return false;

    set((state) => {
      const newResources = { ...state.resources };
      Object.entries(resources).forEach(([key, value]) => {
        const resourceKey = key as keyof Resources;
        newResources[resourceKey] = (newResources[resourceKey] || 0) - (value || 0);
      });
      return { resources: newResources };
    });
    return true;
  },

  canAfford: (resources) => {
    const state = get();
    return Object.entries(resources).every(([key, value]) => {
      const resourceKey = key as keyof Resources;
      return (state.resources[resourceKey] || 0) >= (value || 0);
    });
  },

  collectFromBuilding: (buildingId) => {
    const state = get();
    const building = state.buildings.find(b => b.id === buildingId);
    if (!building || building.isConstructing) return;

    const def = BUILDINGS[building.type];
    if (!def.produces || !def.productionRate) return;

    const now = Date.now();
    const timeSinceCollection = (now - building.lastCollected) / 1000; // seconds
    const productionAmount: Partial<Resources> = {};

    Object.entries(def.produces).forEach(([key, value]) => {
      const resourceKey = key as keyof Resources;
      productionAmount[resourceKey] = (value || 0) * def.productionRate! * timeSinceCollection;
    });

    get().addResources(productionAmount);

    set((state) => ({
      buildings: state.buildings.map(b =>
        b.id === buildingId ? { ...b, lastCollected: now } : b
      ),
    }));
  },

  // BUILDINGS
  startConstruction: (type, position) => {
    const state = get();
    const def = BUILDINGS[type];
    if (!def) return null;

    if (!state.canAfford(def.cost)) return null;
    if (!state.canPlaceBuilding(type, position)) return null;

    const buildingId = `building_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    if (!get().spendResources(def.cost)) return null;

    const newBuilding: Building = {
      id: buildingId,
      type,
      position,
      level: 1,
      constructionProgress: 0,
      isConstructing: true,
      lastCollected: Date.now(),
    };

    set((state) => ({
      buildings: [...state.buildings, newBuilding],
    }));

    return buildingId;
  },

  cancelConstruction: (buildingId) => {
    const state = get();
    const building = state.buildings.find(b => b.id === buildingId);
    if (!building || !building.isConstructing) return;

    const def = BUILDINGS[building.type];
    const refund: Partial<Resources> = {};
    Object.entries(def.cost).forEach(([key, value]) => {
      const resourceKey = key as keyof Resources;
      refund[resourceKey] = Math.floor((value || 0) * 0.5); // 50% refund
    });

    get().addResources(refund);

    set((state) => ({
      buildings: state.buildings.filter(b => b.id !== buildingId),
    }));
  },

  updateConstructionProgress: () => {
    set((state) => {
      const now = Date.now();
      const newBuildings = state.buildings.map(building => {
        if (!building.isConstructing) return building;

        const def = BUILDINGS[building.type];
        const progressPerSecond = 100 / def.buildTime;
        const newProgress = Math.min(building.constructionProgress + progressPerSecond, 100);

        return {
          ...building,
          constructionProgress: newProgress,
          isConstructing: newProgress < 100,
        };
      });

      return { buildings: newBuildings };
    });
  },

  canPlaceBuilding: (type, position) => {
    const state = get();
    const def = BUILDINGS[type];
    if (!def) return false;

    // Check if building is unlocked
    if (!state.unlockedBuildings.includes(type)) return false;

    // Check if position is within grid
    if (position.x < 0 || position.y < 0) return false;
    if (position.x + def.size.width > state.cityGrid.width) return false;
    if (position.y + def.size.height > state.cityGrid.height) return false;

    // Check for overlaps
    const hasOverlap = state.buildings.some(building => {
      const buildingDef = BUILDINGS[building.type];
      return !(
        position.x + def.size.width <= building.position.x ||
        position.x >= building.position.x + buildingDef.size.width ||
        position.y + def.size.height <= building.position.y ||
        position.y >= building.position.y + buildingDef.size.height
      );
    });

    return !hasOverlap;
  },

  // ADVENTURERS
  recruitAdventurer: (className) => {
    const state = get();

    if (state.adventurers.length >= state.maxAdventurers) return null;
    if (!state.unlockedClasses.includes(className)) return null;

    const classDef = CLASSES[className];
    const cost = { gold: 100 * classDef.tier };

    if (!get().spendResources(cost)) return null;

    const adventurerId = `adventurer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const maxHealth = classDef.baseStats.constitution * 10;

    const newAdventurer: Adventurer = {
      id: adventurerId,
      name: generateAdventurerName(),
      class: className,
      level: 1,
      experience: 0,
      stats: { ...classDef.baseStats },
      health: maxHealth,
      maxHealth,
      morale: 100,
      equipment: {},
      skills: [...classDef.skills],
      traits: [],
      status: 'idle',
    };

    set((state) => ({
      adventurers: [...state.adventurers, newAdventurer],
    }));

    return adventurerId;
  },

  dismissAdventurer: (adventurerId) => {
    set((state) => ({
      adventurers: state.adventurers.filter(a => a.id !== adventurerId),
    }));
  },

  updateAdventurerStatus: (adventurerId, status) => {
    set((state) => ({
      adventurers: state.adventurers.map(a =>
        a.id === adventurerId ? { ...a, status } : a
      ),
    }));
  },

  // QUESTS
  startQuest: (questId, adventurerIds) => {
    const state = get();
    const quest = state.availableQuests.find(q => q.id === questId);
    if (!quest) return false;

    // Validate adventurers
    if (adventurerIds.length < quest.requirements.minAdventurers) return false;
    if (adventurerIds.length > quest.requirements.maxAdventurers) return false;

    const adventurers = adventurerIds
      .map(id => state.adventurers.find(a => a.id === id))
      .filter((a): a is Adventurer => a !== undefined);

    if (adventurers.length !== adventurerIds.length) return false;
    if (adventurers.some(a => a.status !== 'idle')) return false;

    const now = Date.now();
    const activeQuest: ActiveQuest = {
      questId,
      adventurerIds,
      startTime: now,
      endTime: now + quest.duration * 1000,
      status: 'in_progress',
    };

    set((state) => ({
      activeQuests: [...state.activeQuests, activeQuest],
      adventurers: state.adventurers.map(a =>
        adventurerIds.includes(a.id) ? { ...a, status: 'on_quest' as const, currentQuestId: questId } : a
      ),
      availableQuests: state.availableQuests.filter(q => q.id !== questId),
    }));

    return true;
  },

  completeQuest: (questId) => {
    const state = get();
    const activeQuest = state.activeQuests.find(q => q.questId === questId);
    if (!activeQuest) return;

    const questDef = [...state.availableQuests, ...generateQuestPool(20)].find(q => q.id === questId);
    if (!questDef) return;

    // Grant rewards
    get().addResources(questDef.rewards.resources);

    // Update adventurers
    set((state) => ({
      activeQuests: state.activeQuests.filter(q => q.questId !== questId),
      adventurers: state.adventurers.map(a => {
        if (!activeQuest.adventurerIds.includes(a.id)) return a;
        return {
          ...a,
          status: 'idle' as const,
          currentQuestId: undefined,
          experience: a.experience + questDef.rewards.experience,
        };
      }),
      completedQuestIds: [...state.completedQuestIds, questId],
    }));

    // Generate new quest
    get().refreshQuestBoard();
  },

  updateActiveQuests: () => {
    const state = get();
    const now = Date.now();

    state.activeQuests.forEach(quest => {
      if (quest.status === 'in_progress' && now >= quest.endTime) {
        get().completeQuest(quest.questId);
      }
    });
  },

  refreshQuestBoard: () => {
    set((state) => {
      const currentCount = state.availableQuests.length;
      if (currentCount < 5) {
        const newQuests = generateQuestPool(5 - currentCount);
        return {
          availableQuests: [...state.availableQuests, ...newQuests],
        };
      }
      return state;
    });
  },

  // PROGRESSION
  unlockBuilding: (buildingType) => {
    set((state) => {
      if (state.unlockedBuildings.includes(buildingType)) return state;
      return {
        unlockedBuildings: [...state.unlockedBuildings, buildingType],
      };
    });
  },

  unlockClass: (className) => {
    set((state) => {
      if (state.unlockedClasses.includes(className)) return state;
      return {
        unlockedClasses: [...state.unlockedClasses, className],
      };
    });
  },

  completeResearch: (researchId) => {
    set((state) => ({
      completedResearch: [...state.completedResearch, researchId],
      activeResearch: undefined,
    }));
  },

  // UI
  setCurrentView: (view) => set({ currentView: view }),
  selectBuilding: (buildingId) => set({ selectedBuildingId: buildingId }),
  selectAdventurer: (adventurerId) => set({ selectedAdventurerId: adventurerId }),

  // GAME LOOP
  tick: () => {
    get().updateConstructionProgress();
    get().updateActiveQuests();
    set((state) => ({
      gameTime: state.gameTime + 1,
      lastPlayed: Date.now(),
    }));
  },

  // SAVE/LOAD
  saveGame: () => {
    const state = get();
    const saveData = {
      playerId: state.playerId,
      cityName: state.cityName,
      createdAt: state.createdAt,
      lastPlayed: state.lastPlayed,
      gameTime: state.gameTime,
      resources: state.resources,
      resourceStorage: state.resourceStorage,
      buildings: state.buildings,
      cityGrid: state.cityGrid,
      adventurers: state.adventurers,
      maxAdventurers: state.maxAdventurers,
      availableQuests: state.availableQuests,
      activeQuests: state.activeQuests,
      completedQuestIds: state.completedQuestIds,
      unlockedBuildings: state.unlockedBuildings,
      unlockedClasses: state.unlockedClasses,
      unlockedQuests: state.unlockedQuests,
      completedResearch: state.completedResearch,
      activeResearch: state.activeResearch,
    };
    localStorage.setItem('kingdom_manager_save', JSON.stringify(saveData));
  },

  loadGame: () => {
    try {
      const saveData = localStorage.getItem('kingdom_manager_save');
      if (!saveData) return false;

      const parsed = JSON.parse(saveData);
      set({
        ...parsed,
        currentView: 'city',
        selectedBuildingId: undefined,
        selectedAdventurerId: undefined,
      });
      return true;
    } catch (error) {
      console.error('Failed to load game:', error);
      return false;
    }
  },

  resetGame: () => {
    localStorage.removeItem('kingdom_manager_save');
    set({
      ...INITIAL_STATE,
      playerId: `player_${Date.now()}`,
      createdAt: Date.now(),
      availableQuests: generateQuestPool(5),
    });
  },
}));

// Auto-save every 30 seconds
if (typeof window !== 'undefined') {
  setInterval(() => {
    useGameStore.getState().saveGame();
  }, 30000);
}

// Game tick every second
if (typeof window !== 'undefined') {
  setInterval(() => {
    useGameStore.getState().tick();
  }, 1000);
}
