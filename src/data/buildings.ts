import { BuildingDefinition } from '../types/game';

export const BUILDINGS: Record<string, BuildingDefinition> = {
  // RESIDENTIAL
  house: {
    id: 'house',
    name: 'House',
    description: 'A simple dwelling that attracts new adventurers to your city.',
    category: 'residential',
    cost: { gold: 50, wood: 30 },
    buildTime: 30,
    size: { width: 2, height: 2 },
    maxAdventurers: 2,
  },
  inn: {
    id: 'inn',
    name: 'Inn',
    description: 'A cozy inn that houses adventurers and restores morale.',
    category: 'residential',
    cost: { gold: 150, wood: 80, stone: 40 },
    buildTime: 60,
    size: { width: 3, height: 2 },
    maxAdventurers: 5,
  },
  guild_hall: {
    id: 'guild_hall',
    name: 'Guild Hall',
    description: 'An prestigious hall that attracts experienced adventurers.',
    category: 'residential',
    cost: { gold: 500, wood: 150, stone: 200, iron: 50 },
    buildTime: 180,
    size: { width: 4, height: 3 },
    maxAdventurers: 10,
    unlockRequirements: {
      buildings: ['inn'],
      reputation: 100,
    },
  },

  // PRODUCTION
  farm: {
    id: 'farm',
    name: 'Farm',
    description: 'Produces food to sustain your city.',
    category: 'production',
    cost: { gold: 40, wood: 20 },
    buildTime: 20,
    size: { width: 3, height: 3 },
    produces: { food: 10 },
    productionRate: 1, // 10 food per second
    capacity: { food: 100 },
  },
  woodcutter: {
    id: 'woodcutter',
    name: "Woodcutter's Hut",
    description: 'Chops wood for construction.',
    category: 'production',
    cost: { gold: 30 },
    buildTime: 15,
    size: { width: 2, height: 2 },
    produces: { wood: 5 },
    productionRate: 1,
    capacity: { wood: 50 },
  },
  quarry: {
    id: 'quarry',
    name: 'Quarry',
    description: 'Mines stone for construction.',
    category: 'production',
    cost: { gold: 60, wood: 30 },
    buildTime: 30,
    size: { width: 3, height: 3 },
    produces: { stone: 4 },
    productionRate: 1,
    capacity: { stone: 40 },
  },
  mine: {
    id: 'mine',
    name: 'Mine',
    description: 'Extracts iron ore for equipment and advanced buildings.',
    category: 'production',
    cost: { gold: 100, wood: 50, stone: 80 },
    buildTime: 60,
    size: { width: 3, height: 3 },
    produces: { iron: 2 },
    productionRate: 1,
    capacity: { iron: 30 },
    unlockRequirements: {
      buildings: ['quarry'],
    },
  },
  workshop: {
    id: 'workshop',
    name: 'Workshop',
    description: 'Crafts equipment and refines materials.',
    category: 'production',
    cost: { gold: 120, wood: 60, stone: 40 },
    buildTime: 45,
    size: { width: 3, height: 2 },
    consumes: { iron: 2, wood: 1 },
    consumptionRate: 1,
    produces: { gold: 15 },
    productionRate: 1,
  },

  // MILITARY
  barracks: {
    id: 'barracks',
    name: 'Barracks',
    description: 'Trains warriors and improves combat abilities.',
    category: 'military',
    cost: { gold: 100, wood: 60, stone: 80 },
    buildTime: 60,
    size: { width: 3, height: 3 },
  },
  armory: {
    id: 'armory',
    name: 'Armory',
    description: 'Equips adventurers with weapons and armor.',
    category: 'military',
    cost: { gold: 200, wood: 40, stone: 60, iron: 80 },
    buildTime: 90,
    size: { width: 3, height: 2 },
    unlockRequirements: {
      buildings: ['barracks', 'mine'],
    },
  },
  training_ground: {
    id: 'training_ground',
    name: 'Training Ground',
    description: 'Advanced training facility for all adventurer classes.',
    category: 'military',
    cost: { gold: 300, wood: 100, stone: 150 },
    buildTime: 120,
    size: { width: 4, height: 3 },
    unlockRequirements: {
      buildings: ['barracks'],
    },
  },

  // MYSTICAL
  temple: {
    id: 'temple',
    name: 'Temple',
    description: 'Trains clerics and provides divine blessings.',
    category: 'mystical',
    cost: { gold: 150, wood: 50, stone: 120 },
    buildTime: 90,
    size: { width: 3, height: 3 },
  },
  library: {
    id: 'library',
    name: 'Library',
    description: 'Enables research and unlocks new technologies.',
    category: 'mystical',
    cost: { gold: 200, wood: 100, stone: 80 },
    buildTime: 120,
    size: { width: 4, height: 3 },
  },
  wizard_tower: {
    id: 'wizard_tower',
    name: 'Wizard Tower',
    description: 'Trains wizards and produces magical essence.',
    category: 'mystical',
    cost: { gold: 400, wood: 80, stone: 200, iron: 60 },
    buildTime: 180,
    size: { width: 3, height: 4 },
    produces: { essence: 1 },
    productionRate: 0.5,
    capacity: { essence: 20 },
    unlockRequirements: {
      buildings: ['library', 'temple'],
      reputation: 50,
    },
  },

  // ECONOMIC
  market: {
    id: 'market',
    name: 'Market',
    description: 'Enables trading and generates gold from commerce.',
    category: 'economic',
    cost: { gold: 100, wood: 80, stone: 40 },
    buildTime: 45,
    size: { width: 3, height: 3 },
    produces: { gold: 5 },
    productionRate: 1,
  },
  bank: {
    id: 'bank',
    name: 'Bank',
    description: 'Increases gold storage and generates passive income.',
    category: 'economic',
    cost: { gold: 300, wood: 60, stone: 100, iron: 40 },
    buildTime: 90,
    size: { width: 3, height: 2 },
    capacity: { gold: 1000 },
    produces: { gold: 10 },
    productionRate: 1,
    unlockRequirements: {
      buildings: ['market'],
    },
  },
  trading_post: {
    id: 'trading_post',
    name: 'Trading Post',
    description: 'Enables resource trading and increases reputation.',
    category: 'economic',
    cost: { gold: 250, wood: 120, stone: 80 },
    buildTime: 75,
    size: { width: 3, height: 3 },
    produces: { reputation: 1 },
    productionRate: 0.1,
    unlockRequirements: {
      buildings: ['market'],
      reputation: 25,
    },
  },
};

export const getBuilding = (type: string): BuildingDefinition | undefined => {
  return BUILDINGS[type];
};

export const getBuildingsByCategory = (category: BuildingDefinition['category']): BuildingDefinition[] => {
  return Object.values(BUILDINGS).filter(b => b.category === category);
};
