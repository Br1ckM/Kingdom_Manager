import { AdventurerClass } from '../types/game';

export interface ClassDefinition {
  id: AdventurerClass;
  name: string;
  description: string;
  tier: 1 | 2 | 3 | 4;
  baseStats: {
    strength: number;
    agility: number;
    intelligence: number;
    constitution: number;
  };
  skills: string[];
  unlockRequirements?: {
    buildings?: string[];
    research?: string[];
    level?: number;
  };
}

export const CLASSES: Record<AdventurerClass, ClassDefinition> = {
  // TIER 1 - Starter Classes
  warrior: {
    id: 'warrior',
    name: 'Warrior',
    description: 'A sturdy fighter skilled in melee combat.',
    tier: 1,
    baseStats: { strength: 8, agility: 5, intelligence: 3, constitution: 7 },
    skills: ['Heavy Strike', 'Shield Block'],
  },
  rogue: {
    id: 'rogue',
    name: 'Rogue',
    description: 'A nimble thief with quick reflexes and cunning.',
    tier: 1,
    baseStats: { strength: 4, agility: 9, intelligence: 6, constitution: 4 },
    skills: ['Backstab', 'Dodge'],
  },
  cleric: {
    id: 'cleric',
    name: 'Cleric',
    description: 'A holy healer who channels divine power.',
    tier: 1,
    baseStats: { strength: 4, agility: 4, intelligence: 7, constitution: 6 },
    skills: ['Heal', 'Bless'],
    unlockRequirements: {
      buildings: ['temple'],
    },
  },

  // TIER 2 - Advanced Classes
  paladin: {
    id: 'paladin',
    name: 'Paladin',
    description: 'A holy warrior combining martial prowess with divine magic.',
    tier: 2,
    baseStats: { strength: 7, agility: 4, intelligence: 6, constitution: 8 },
    skills: ['Divine Strike', 'Lay on Hands', 'Righteous Defense'],
    unlockRequirements: {
      buildings: ['temple', 'barracks'],
      research: ['paladin_training'],
    },
  },
  ranger: {
    id: 'ranger',
    name: 'Ranger',
    description: 'A skilled hunter and tracker, master of ranged combat.',
    tier: 2,
    baseStats: { strength: 6, agility: 8, intelligence: 5, constitution: 6 },
    skills: ['Precise Shot', 'Track', 'Animal Companion'],
    unlockRequirements: {
      buildings: ['training_ground'],
      research: ['ranger_training'],
    },
  },
  wizard: {
    id: 'wizard',
    name: 'Wizard',
    description: 'A scholarly mage wielding powerful arcane spells.',
    tier: 2,
    baseStats: { strength: 3, agility: 4, intelligence: 10, constitution: 4 },
    skills: ['Fireball', 'Magic Shield', 'Arcane Missile'],
    unlockRequirements: {
      buildings: ['wizard_tower'],
      research: ['arcane_studies'],
    },
  },

  // TIER 3 - Elite Classes
  berserker: {
    id: 'berserker',
    name: 'Berserker',
    description: 'A rage-fueled warrior who grows stronger in battle.',
    tier: 3,
    baseStats: { strength: 10, agility: 6, intelligence: 2, constitution: 9 },
    skills: ['Rage', 'Whirlwind', 'Intimidate', 'Blood Frenzy'],
    unlockRequirements: {
      buildings: ['training_ground'],
      research: ['berserker_training'],
      level: 10,
    },
  },
  assassin: {
    id: 'assassin',
    name: 'Assassin',
    description: 'A deadly shadow who strikes from stealth with lethal precision.',
    tier: 3,
    baseStats: { strength: 5, agility: 10, intelligence: 7, constitution: 5 },
    skills: ['Shadow Strike', 'Poison Blade', 'Vanish', 'Death Mark'],
    unlockRequirements: {
      buildings: ['training_ground'],
      research: ['assassin_training'],
      level: 10,
    },
  },
  druid: {
    id: 'druid',
    name: 'Druid',
    description: 'A nature mage who channels primal forces.',
    tier: 3,
    baseStats: { strength: 5, agility: 6, intelligence: 9, constitution: 7 },
    skills: ['Entangle', 'Wildshape', 'Nature\'s Wrath', 'Rejuvenation'],
    unlockRequirements: {
      buildings: ['wizard_tower', 'temple'],
      research: ['druidic_arts'],
      level: 10,
    },
  },
  necromancer: {
    id: 'necromancer',
    name: 'Necromancer',
    description: 'A dark mage who commands the power of death.',
    tier: 3,
    baseStats: { strength: 3, agility: 4, intelligence: 10, constitution: 6 },
    skills: ['Raise Dead', 'Life Drain', 'Curse', 'Death Coil'],
    unlockRequirements: {
      buildings: ['wizard_tower'],
      research: ['necromancy'],
      level: 10,
    },
  },

  // TIER 4 - Specialized Classes
  beast_tamer: {
    id: 'beast_tamer',
    name: 'Beast Tamer',
    description: 'A master of beasts who fights alongside powerful creatures.',
    tier: 4,
    baseStats: { strength: 6, agility: 7, intelligence: 6, constitution: 7 },
    skills: ['Beast Command', 'Pack Tactics', 'Tame Beast', 'Summon Alpha'],
    unlockRequirements: {
      buildings: ['training_ground'],
      research: ['beast_mastery'],
      level: 15,
    },
  },
  alchemist: {
    id: 'alchemist',
    name: 'Alchemist',
    description: 'A master of potions and transmutation.',
    tier: 4,
    baseStats: { strength: 4, agility: 6, intelligence: 9, constitution: 6 },
    skills: ['Potion Throw', 'Transmute', 'Acid Bomb', 'Elixir of Life'],
    unlockRequirements: {
      buildings: ['library', 'workshop'],
      research: ['alchemy'],
      level: 15,
    },
  },
  bard: {
    id: 'bard',
    name: 'Bard',
    description: 'A charismatic performer who inspires allies with music and magic.',
    tier: 4,
    baseStats: { strength: 4, agility: 7, intelligence: 8, constitution: 6 },
    skills: ['Inspiring Song', 'Charm', 'Dissonance', 'Rally'],
    unlockRequirements: {
      buildings: ['guild_hall'],
      research: ['bardic_arts'],
      level: 15,
    },
  },
  artificer: {
    id: 'artificer',
    name: 'Artificer',
    description: 'A magical engineer who creates powerful constructs and devices.',
    tier: 4,
    baseStats: { strength: 5, agility: 5, intelligence: 10, constitution: 6 },
    skills: ['Deploy Turret', 'Mechanical Servant', 'Arcane Bomb', 'Reinforce'],
    unlockRequirements: {
      buildings: ['wizard_tower', 'workshop'],
      research: ['artifice'],
      level: 15,
    },
  },
};

export const ADVENTURER_NAMES = {
  male: [
    'Aldric', 'Bran', 'Cedric', 'Dorian', 'Eryndor', 'Finn', 'Gareth', 'Haldor',
    'Irvin', 'Jareth', 'Kael', 'Lorian', 'Magnus', 'Nolan', 'Orin', 'Peregrin',
  ],
  female: [
    'Aria', 'Brynn', 'Celeste', 'Diana', 'Elara', 'Fiona', 'Gwendolyn', 'Helena',
    'Iris', 'Jaina', 'Kira', 'Lyra', 'Mira', 'Nessa', 'Olivia', 'Petra',
  ],
  surnames: [
    'Ironforge', 'Stormwind', 'Shadowbane', 'Lightbringer', 'Darkwood', 'Frostborn',
    'Swiftblade', 'Stoneheart', 'Moonshadow', 'Fireborn', 'Windrunner', 'Ravenwood',
  ],
};

export const getClass = (classId: AdventurerClass): ClassDefinition => {
  return CLASSES[classId];
};

export const getClassesByTier = (tier: number): ClassDefinition[] => {
  return Object.values(CLASSES).filter(c => c.tier === tier);
};

export const generateAdventurerName = (): string => {
  const isMale = Math.random() > 0.5;
  const firstNames = isMale ? ADVENTURER_NAMES.male : ADVENTURER_NAMES.female;
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const surname = ADVENTURER_NAMES.surnames[Math.floor(Math.random() * ADVENTURER_NAMES.surnames.length)];
  return `${firstName} ${surname}`;
};
