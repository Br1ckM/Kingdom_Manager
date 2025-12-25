import { Quest, QuestType, QuestDifficulty } from '../types/game';

interface QuestTemplate {
  type: QuestType;
  difficulty: QuestDifficulty;
  names: string[];
  descriptions: string[];
}

export const QUEST_TEMPLATES: QuestTemplate[] = [
  // EXPLORATION - Easy
  {
    type: 'exploration',
    difficulty: 'easy',
    names: ['Scout the Forest', 'Explore the Caves', 'Map the Valley'],
    descriptions: [
      'Survey the nearby forest for resources and potential threats.',
      'Investigate cave systems for minerals and hidden passages.',
      'Create a map of the surrounding valley.',
    ],
  },
  // EXPLORATION - Medium
  {
    type: 'exploration',
    difficulty: 'medium',
    names: ['Ancient Ruins', 'Lost Temple', 'Forgotten Mines'],
    descriptions: [
      'Explore ancient ruins rumored to contain valuable artifacts.',
      'Search for a lost temple mentioned in old texts.',
      'Investigate abandoned mines that may hold rare ores.',
    ],
  },

  // COMBAT - Easy
  {
    type: 'combat',
    difficulty: 'easy',
    names: ['Goblin Camp', 'Bandit Hideout', 'Wolf Den'],
    descriptions: [
      'Clear out a goblin camp threatening nearby trade routes.',
      'Raid a bandit hideout and recover stolen goods.',
      'Eliminate aggressive wolves near the city.',
    ],
  },
  // COMBAT - Medium
  {
    type: 'combat',
    difficulty: 'medium',
    names: ['Orc Warband', 'Dark Cultists', 'Giant Spider Nest'],
    descriptions: [
      'Defeat an orc warband gathering for an attack.',
      'Stop dark cultists performing forbidden rituals.',
      'Destroy a giant spider nest in the forest.',
    ],
  },
  // COMBAT - Hard
  {
    type: 'combat',
    difficulty: 'hard',
    names: ['Dragon Lair', 'Lich Tower', 'Demon Portal'],
    descriptions: [
      'Slay a dragon terrorizing the region and claim its hoard.',
      'Destroy a powerful lich in its fortified tower.',
      'Close a demon portal before the invasion begins.',
    ],
  },

  // GATHERING - Easy
  {
    type: 'gathering',
    difficulty: 'easy',
    names: ['Herb Collection', 'Mineral Survey', 'Timber Expedition'],
    descriptions: [
      'Gather rare herbs from the meadows.',
      'Collect mineral samples from various locations.',
      'Harvest quality timber from the old forest.',
    ],
  },
  // GATHERING - Medium
  {
    type: 'gathering',
    difficulty: 'medium',
    names: ['Rare Crystals', 'Ancient Seeds', 'Magical Reagents'],
    descriptions: [
      'Mine rare crystals from a dangerous cave system.',
      'Retrieve ancient seeds from a monster-infested grove.',
      'Collect magical reagents from hazardous locations.',
    ],
  },

  // ESCORT - Easy
  {
    type: 'escort',
    difficulty: 'easy',
    names: ['Merchant Escort', 'Pilgrim Protection', 'Supply Convoy'],
    descriptions: [
      'Guard a merchant traveling to the next town.',
      'Protect pilgrims on their journey to a holy site.',
      'Escort a supply convoy through potentially dangerous territory.',
    ],
  },
  // ESCORT - Medium
  {
    type: 'escort',
    difficulty: 'medium',
    names: ['Noble Caravan', 'Refugee Rescue', 'Diplomatic Mission'],
    descriptions: [
      'Safely escort a noble and their caravan through hostile lands.',
      'Guide refugees to safety through dangerous territory.',
      'Protect diplomats traveling to negotiate with another faction.',
    ],
  },

  // INVESTIGATION - Easy
  {
    type: 'investigation',
    difficulty: 'easy',
    names: ['Missing Person', 'Strange Occurrences', 'Theft Investigation'],
    descriptions: [
      'Search for a missing villager last seen near the woods.',
      'Investigate strange lights seen in the hills at night.',
      'Find who stole valuable goods from the warehouse.',
    ],
  },
  // INVESTIGATION - Medium
  {
    type: 'investigation',
    difficulty: 'medium',
    names: ['Murder Mystery', 'Cult Activity', 'Ancient Prophecy'],
    descriptions: [
      'Solve a murder case with supernatural elements.',
      'Uncover the extent of cult infiltration in the region.',
      'Decode an ancient prophecy and prevent disaster.',
    ],
  },

  // DIPLOMACY - Easy
  {
    type: 'diplomacy',
    difficulty: 'easy',
    names: ['Trade Negotiations', 'Peace Talks', 'Alliance Proposal'],
    descriptions: [
      'Negotiate favorable trade terms with a nearby settlement.',
      'Mediate a dispute between two factions.',
      'Propose an alliance with a neighboring kingdom.',
    ],
  },
  // DIPLOMACY - Medium
  {
    type: 'diplomacy',
    difficulty: 'medium',
    names: ['Hostage Negotiation', 'Treaty Summit', 'War Prevention'],
    descriptions: [
      'Negotiate the release of hostages without violence.',
      'Attend a summit to forge a lasting treaty.',
      'Prevent war between two powerful factions through diplomacy.',
    ],
  },
];

const DIFFICULTY_SETTINGS = {
  easy: {
    duration: 60, // 1 minute
    minAdventurers: 1,
    maxAdventurers: 2,
    baseRewards: { gold: 50, experience: 25 },
    injuryChance: 10,
    deathChance: 1,
  },
  medium: {
    duration: 180, // 3 minutes
    minAdventurers: 2,
    maxAdventurers: 3,
    baseRewards: { gold: 150, experience: 75, reputation: 5 },
    injuryChance: 25,
    deathChance: 5,
  },
  hard: {
    duration: 300, // 5 minutes
    minAdventurers: 3,
    maxAdventurers: 4,
    baseRewards: { gold: 400, experience: 200, reputation: 15 },
    injuryChance: 40,
    deathChance: 15,
  },
  extreme: {
    duration: 600, // 10 minutes
    minAdventurers: 4,
    maxAdventurers: 5,
    baseRewards: { gold: 1000, experience: 500, reputation: 50 },
    injuryChance: 60,
    deathChance: 30,
  },
};

export const generateQuest = (type?: QuestType, difficulty?: QuestDifficulty): Quest => {
  const templates = type
    ? QUEST_TEMPLATES.filter(t => t.type === type)
    : QUEST_TEMPLATES;

  const filteredTemplates = difficulty
    ? templates.filter(t => t.difficulty === difficulty)
    : templates;

  const template = filteredTemplates[Math.floor(Math.random() * filteredTemplates.length)];
  const nameIndex = Math.floor(Math.random() * template.names.length);
  const settings = DIFFICULTY_SETTINGS[template.difficulty];

  const id = `quest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  return {
    id,
    name: template.names[nameIndex],
    description: template.descriptions[nameIndex],
    type: template.type,
    difficulty: template.difficulty,
    duration: settings.duration,
    requirements: {
      minAdventurers: settings.minAdventurers,
      maxAdventurers: settings.maxAdventurers,
    },
    rewards: {
      resources: settings.baseRewards,
      experience: settings.baseRewards.experience || 0,
    },
    risks: {
      injuryChance: settings.injuryChance,
      deathChance: settings.deathChance,
    },
  };
};

export const generateQuestPool = (count: number = 5): Quest[] => {
  const quests: Quest[] = [];
  for (let i = 0; i < count; i++) {
    quests.push(generateQuest());
  }
  return quests;
};
