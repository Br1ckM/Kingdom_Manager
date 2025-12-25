# Fantasy City Builder - Game Design Document

## Core Concept
A mobile-first fantasy city builder combining settlement management with adventurer recruitment and expedition mechanics. Features intricate, interconnected systems with horizontal progression.

## Core Pillars

### 1. Mobile-First Design
- Touch-optimized UI with large tap targets
- Responsive layouts (portrait and landscape)
- Minimal text input requirements
- Swipe gestures for navigation
- Performance optimized for mobile devices

### 2. Intricacy
- Multiple interconnected systems that affect each other
- Deep strategic decisions with meaningful trade-offs
- Emergent gameplay from system interactions
- Resource chains and dependencies

### 3. Horizontal Progression
- Unlock new building types and adventurer classes
- Discover new resources, technologies, and quest types
- Expand gameplay options rather than just power
- No level caps - progression through variety

## Core Systems

### City Building System
**Buildings:**
- Residential: Houses, Inns, Guild Halls (generate/house adventurers)
- Production: Workshops, Farms, Mines (produce resources)
- Military: Barracks, Armory, Training Grounds (improve adventurers)
- Mystical: Wizard Tower, Temple, Library (unlock new abilities/knowledge)
- Economic: Market, Bank, Trading Post (manage economy)

**Mechanics:**
- Grid-based or free placement (consider mobile touch)
- Buildings require resources and time to construct
- Buildings consume resources and produce outputs
- Adjacency bonuses for strategic placement
- Upgrades unlock new features rather than just better stats

### Adventurer Management System
**Adventurer Classes (Unlockable):**
- Starter: Warrior, Rogue, Cleric
- Tier 2: Paladin, Ranger, Wizard
- Tier 3: Berserker, Assassin, Druid, Necromancer
- Specialized: Beast Tamer, Alchemist, Bard, Artificer

**Attributes:**
- Combat stats: Strength, Agility, Intelligence, Constitution
- Skills: Unique abilities based on class
- Equipment: Weapons, armor, accessories
- Traits: Personality traits affecting behavior and bonuses
- Morale: Affects performance and quest outcomes

**Mechanics:**
- Recruit adventurers from residential buildings
- Train and equip at military buildings
- Send on quests/expeditions
- Adventurers gain experience and unlock new abilities
- Can retire/mentor new adventurers (horizontal progression)

### Resource & Economy System
**Basic Resources:**
- Gold (currency)
- Food (sustains population and adventurers)
- Wood (construction)
- Stone (construction)
- Iron (equipment, advanced buildings)

**Advanced Resources (Unlockable):**
- Mithril (rare equipment)
- Magical Essence (mystical upgrades)
- Rare Herbs (alchemy)
- Ancient Knowledge (research)
- Reputation (unlocks special opportunities)

**Economy Mechanics:**
- Production chains (raw materials → processed goods)
- Supply and demand affecting prices
- Trade with other settlements
- Tax collection from buildings
- Resource storage limits encouraging expansion

### Quest & Expedition System
**Quest Types:**
- Exploration: Discover new areas and resources
- Combat: Clear dungeons and defeat monsters
- Gathering: Collect rare materials
- Escort: Protect caravans (generates gold/reputation)
- Investigation: Unlock lore and new technologies
- Diplomacy: Establish trade routes and alliances

**Mechanics:**
- Quests require specific party compositions
- Duration varies (quick missions to multi-day expeditions)
- Risk vs. Reward: Harder quests yield better rewards
- Random events during quests
- Success depends on party stats, equipment, and composition
- Unlocks new quest types as city grows

### Progression System (Horizontal Focus)
**Unlock Mechanics:**
- Building prerequisites unlock new buildings
- Quest completion unlocks new areas and quest types
- Research (via Library/Wizard Tower) unlocks classes and upgrades
- Achievements unlock special buildings and bonuses
- Reputation tiers unlock unique opportunities

**No Vertical Gating:**
- Early content remains relevant throughout
- New options complement rather than replace old ones
- Multiple viable strategies at all stages
- Players choose their progression path

## Game Loop

### Short Loop (Minutes)
1. Collect resources from buildings
2. Check adventurer quest results
3. Send adventurers on new quests
4. Start building construction/upgrades

### Medium Loop (Sessions)
1. Complete building projects
2. Recruit and train new adventurers
3. Unlock new technologies/buildings
4. Optimize resource production

### Long Loop (Days/Weeks)
1. Unlock new adventurer classes
2. Discover new regions and quest types
3. Build specialized city districts
4. Master complex resource chains

## UI/UX Structure

### Main Views
1. **City View**: Top-down view of city, manage buildings
2. **Adventurer Hall**: View and manage all adventurers
3. **Quest Board**: Available quests and active expeditions
4. **Resources**: Detailed resource management and production chains
5. **Research**: Technology tree and unlocks
6. **Market**: Trading and economy management

### Mobile Interactions
- Tap: Select buildings/adventurers
- Hold: View detailed info
- Swipe: Navigate between views
- Drag: Place buildings (with snap-to-grid)
- Pinch: Zoom in/out (city view)

## Technical Stack
- TypeScript for type safety
- React for UI components
- HTML5 Canvas for city grid visualization
- LocalStorage/IndexedDB for save data
- Service Worker for offline play
- Tailwind CSS for responsive styling

## Minimum Viable Product (MVP)
1. Basic city grid with 5 building types
2. 3 adventurer classes
3. Simple resource system (Gold, Food, Wood)
4. 3 quest types
5. Save/load functionality
6. Responsive mobile UI

## Future Enhancements
- Multiplayer trading
- Seasonal events
- PvP adventurer battles
- Custom city sharing
- Narrative campaign mode
