// Core game type definitions

export type ResourceType = 'gold' | 'food' | 'wood' | 'stone' | 'iron' | 'mithril' | 'essence' | 'herbs' | 'knowledge' | 'reputation';

export interface Resources {
  gold: number;
  food: number;
  wood: number;
  stone: number;
  iron: number;
  mithril: number;
  essence: number;
  herbs: number;
  knowledge: number;
  reputation: number;
}

export type BuildingType =
  // Residential
  | 'house' | 'inn' | 'guild_hall'
  // Production
  | 'farm' | 'woodcutter' | 'quarry' | 'mine' | 'workshop'
  // Military
  | 'barracks' | 'armory' | 'training_ground'
  // Mystical
  | 'wizard_tower' | 'temple' | 'library'
  // Economic
  | 'market' | 'bank' | 'trading_post';

export interface BuildingDefinition {
  id: BuildingType;
  name: string;
  description: string;
  category: 'residential' | 'production' | 'military' | 'mystical' | 'economic';
  cost: Partial<Resources>;
  buildTime: number; // in seconds
  size: { width: number; height: number };
  produces?: Partial<Resources>;
  productionRate?: number; // per second
  consumes?: Partial<Resources>;
  consumptionRate?: number; // per second
  capacity?: Partial<Resources>; // storage capacity
  maxAdventurers?: number; // for residential buildings
  unlockRequirements?: {
    buildings?: BuildingType[];
    research?: string[];
    reputation?: number;
  };
}

export interface Building {
  id: string;
  type: BuildingType;
  position: { x: number; y: number };
  level: number;
  constructionProgress: number; // 0-100
  isConstructing: boolean;
  lastCollected: number; // timestamp
}

export type AdventurerClass =
  // Starter
  | 'warrior' | 'rogue' | 'cleric'
  // Tier 2
  | 'paladin' | 'ranger' | 'wizard'
  // Tier 3
  | 'berserker' | 'assassin' | 'druid' | 'necromancer'
  // Specialized
  | 'beast_tamer' | 'alchemist' | 'bard' | 'artificer';

export interface AdventurerStats {
  strength: number;
  agility: number;
  intelligence: number;
  constitution: number;
}

export interface Adventurer {
  id: string;
  name: string;
  class: AdventurerClass;
  level: number;
  experience: number;
  stats: AdventurerStats;
  health: number;
  maxHealth: number;
  morale: number; // 0-100
  equipment: {
    weapon?: string;
    armor?: string;
    accessory?: string;
  };
  skills: string[];
  traits: string[];
  status: 'idle' | 'on_quest' | 'training' | 'resting' | 'retired';
  currentQuestId?: string;
}

export type QuestType = 'exploration' | 'combat' | 'gathering' | 'escort' | 'investigation' | 'diplomacy';
export type QuestDifficulty = 'easy' | 'medium' | 'hard' | 'extreme';

export interface Quest {
  id: string;
  name: string;
  description: string;
  type: QuestType;
  difficulty: QuestDifficulty;
  duration: number; // in seconds
  requirements: {
    minAdventurers: number;
    maxAdventurers: number;
    recommendedStats?: Partial<AdventurerStats>;
    requiredClasses?: AdventurerClass[];
  };
  rewards: {
    resources: Partial<Resources>;
    experience: number;
    unlocks?: string[];
  };
  risks: {
    injuryChance: number; // 0-100
    deathChance: number; // 0-100
  };
}

export interface ActiveQuest {
  questId: string;
  adventurerIds: string[];
  startTime: number;
  endTime: number;
  status: 'in_progress' | 'completed' | 'failed';
}

export interface Research {
  id: string;
  name: string;
  description: string;
  category: 'building' | 'class' | 'technology' | 'quest';
  cost: Partial<Resources>;
  researchTime: number; // in seconds
  unlocks: string[]; // IDs of what this research unlocks
  requirements?: {
    buildings?: BuildingType[];
    research?: string[];
  };
}

export interface GameState {
  // Meta
  playerId: string;
  cityName: string;
  createdAt: number;
  lastPlayed: number;
  gameTime: number; // total playtime in seconds

  // Resources
  resources: Resources;
  resourceStorage: Partial<Resources>; // maximum storage for each resource

  // Buildings
  buildings: Building[];
  cityGrid: {
    width: number;
    height: number;
  };

  // Adventurers
  adventurers: Adventurer[];
  maxAdventurers: number;

  // Quests
  availableQuests: Quest[];
  activeQuests: ActiveQuest[];
  completedQuestIds: string[];

  // Progression
  unlockedBuildings: BuildingType[];
  unlockedClasses: AdventurerClass[];
  unlockedQuests: QuestType[];
  completedResearch: string[];
  activeResearch?: {
    researchId: string;
    startTime: number;
    endTime: number;
  };

  // UI State
  selectedBuildingId?: string;
  selectedAdventurerId?: string;
  currentView: 'city' | 'adventurers' | 'quests' | 'resources' | 'research' | 'market';
}
