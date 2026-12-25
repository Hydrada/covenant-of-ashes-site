import ashfordGate from './assets/images/ashford-gate.webp';
import ashfordBridge from './assets/images/ashford-bridge.webp';
import ashfordCrossroads from './assets/images/ashford-crossroads.webp';
import ashfordMine from './assets/images/ashford-mine.webp';
import ashfordLake from './assets/images/ashford-lake.webp';
import ashfordTimber from './assets/images/ashford-timber.webp';
import ashfordOverview from './assets/images/ashford-overview.webp';
import ashfordPass from './assets/images/ashford-pass.webp';
import ashfordPlaza from './assets/images/ashford-dusk-plaza.webp';
import ashfordStreetlamps from './assets/images/world-ashford-streetlamps.webp';
import bastionPyres from './assets/images/world-bastion-pyres.webp';
import highholdAerial from './assets/images/world-highhold-aerial.webp';
import citadelParapet from './assets/images/citadel-parapet.webp';
import dungeonCorridor from './assets/images/dungeon-corridor.webp';
import undercryptBoss from './assets/images/undercrypt-boss.webp';
import characterPanel from './assets/images/character-panel.webp';
import bossMatriarch from './assets/images/boss-matriarch.webp';
import ashFiend from './assets/images/ash-fiend-undead.webp';
import boneguard from './assets/images/boneguard-summon.webp';
import necroCasting from './assets/images/necro-casting.webp';
import necroCharSelect from './assets/images/necro-char-select.webp';
import worldMap from './assets/images/vaelor-world-map.webp';

// Small responsive thumbnails for gallery/srcset
import ashfordGateSm from './assets/images/ashford-gate-720.webp';
import ashfordBridgeSm from './assets/images/ashford-bridge-720.webp';
import ashfordCrossroadsSm from './assets/images/ashford-crossroads-720.webp';
import ashfordMineSm from './assets/images/ashford-mine-720.webp';
import ashfordLakeSm from './assets/images/ashford-lake-720.webp';
import ashfordTimberSm from './assets/images/ashford-timber-720.webp';
import ashfordOverviewSm from './assets/images/ashford-overview-720.webp';
import ashfordPlazaSm from './assets/images/ashford-dusk-plaza-640.webp';
import undercryptBossSm from './assets/images/undercrypt-boss-640.webp';
import bossMatriarchSm from './assets/images/boss-matriarch-720.webp';
import worldBastionSm from './assets/images/world-bastion-pyres-550.webp';
import worldHighholdSm from './assets/images/world-highhold-aerial-550.webp';

export const DISCORD_URL = 'https://discord.gg/kRW4ZWgRWd';

export const ZONES = [
  {
    id: 'ashford',
    name: 'Ashford Vale',
    levels: 'Levels 1–10',
    tag: 'Starter Zone',
    x: 27,
    y: 80,
    summary:
      'A walled twilight village and rolling valley with lantern-lit roads, a 90-meter town sanctuary, trainers, and early roads leading out toward Chapel Undercrypt.',
    landmarks: 'Ashford Plaza · Ashwater Bridge · Hillside Mine · Chapel Undercrypt'
  },
  {
    id: 'sunken-fen',
    name: 'Sunken Fen',
    levels: 'Levels 10–14',
    tag: 'Drowned Marshes',
    x: 71,
    y: 23,
    summary:
      'Mist-choked wetlands built around a sunken crater lake where Last Reed sits above the drowned nave of an old cathedral.',
    landmarks: 'Last Reed · Drowned Cathedral · Briarroot Warren · Sunken Crypt'
  },
  {
    id: 'witherwood',
    name: 'Witherwood',
    levels: 'Levels 14–20',
    tag: 'Highlands & Timber',
    x: 24,
    y: 35,
    summary:
      'Blight-touched forests and terraced highland passes sheltering Highhold, the coastal capital and seat of the Countervault.',
    landmarks: 'Highhold · Lantern Gate · Rootwardens Hollow · The Countervault'
  },
  {
    id: 'saltglass',
    name: 'Saltglass Coast',
    levels: 'Levels 20–25',
    tag: 'Eastern Shore',
    x: 84,
    y: 41,
    summary:
      'Brine-bleached cliffs, tide-worn wrecks, and coastal smugglers guarding the sunken approaches to the Tide Vaults.',
    landmarks: 'Drowned Quay · Wreck Beach · Salt Pans · Tide Vaults'
  },
  {
    id: 'frostbound',
    name: 'Frostbound Ossuary',
    levels: 'Levels 24–30',
    tag: 'Frozen Peaks',
    x: 16,
    y: 11,
    summary:
      'Snow-scoured ridges overlooking Highhold, lined with ancient cairns, glacial steps, and the buried halls of the Frostbound Vault.',
    landmarks: 'Glacier Steps · Hall of Thanes · The Mirror · Frostbound Vault'
  },
  {
    id: 'cinderfall',
    name: 'Cinderfall Caldera',
    levels: 'Levels 30–36',
    tag: 'Volcanic Basin',
    x: 82,
    y: 74,
    summary:
      'Ash-scarred basalt crags ringing the glowing Ember Lake, fortified stockades, mining shafts, and the Lost Shift.',
    landmarks: 'Ember Lake · Scorched Keep · Black Shale Fort · The Lost Shift'
  },
  {
    id: 'pale-citadel',
    name: 'The Pale Citadel',
    levels: 'Levels 36–40',
    tag: 'Endgame Summit',
    x: 49,
    y: 39,
    summary:
      'The towering centerpiece of Vaelor rising at the heart of the 4 km world, culminating in the Pale Sanctum and a 10-player raid beneath its foundations.',
    landmarks: 'Eclipse Gate · The Pale Sanctum · Obsidian Spire'
  }
];

export const NECRO_VIEWS = [
  {
    id: 'bonewarden',
    label: 'Bonewarden',
    src: ashFiend,
    alt: 'Front and rear studio view of the undead Bonewarden construct: weathered bone, sinew, and grave ash glowing with teal soulfire inside its ribcage.',
    caption:
      'The undead Bonewarden — a risen construct of bone, sinew, and grave ash bound by teal soulfire. Not a demon.'
  },
  {
    id: 'boneguard',
    label: 'Boneguard',
    src: boneguard,
    alt: 'Multiple pose views of the hooded skeletal Boneguard summon wielding a curved sickle lit by pale teal soulfire.',
    caption:
      'Summon Boneguard raises a hooded skeletal sentinel armed with a sickle for burst pressure alongside your permanent companion.'
  },
  {
    id: 'casting',
    label: 'In-Engine Spell',
    src: necroCasting,
    alt: 'Hooded Necromancer casting a glowing teal ground circle in Ashford Plaza at dusk with the classic action bar and minimap visible.',
    caption:
      'Spellcasting in Ashford Plaza with teal soulfire ground telegraphing, unit frames, and full action bars.'
  },
  {
    id: 'creation',
    label: 'Character Creation',
    src: necroCharSelect,
    alt: 'Character creation screen showing the hooded Necromancer model, seven-class roster, starter spell icons, and appearance controls.',
    caption:
      'Character creation studio showcasing Human and Elf customization across the seven-class roster.'
  }
];

export const CLASSES = [
  {
    id: 'necromancer',
    name: 'Necromancer',
    status: 'First Class · Vertical Slice',
    meta: 'Cloth armor · Will & Soul Shards · Spellcrafter of the dead',
    summary:
      'A spellcrafter of the dead, not demons. Fights beside a permanent undead Bonewarden companion controlled via the 7-button Pet Bar and calls forth the Boneguard summon for decisive bursts.',
    identity: 'Cloth robes and bone staff with necrotic soulfire casting, curses, and disciplined undead pet control.',
    companion: 'Permanent undead Bonewarden construct plus timed Summon Boneguard sentinel.',
    spells: 'Blight (Lv 22), Soul Siphon (Lv 26), Grim Harvest (Lv 30), Crimson Cataclysm (Lv 35), Abyssal Reckoning (Lv 40 capstone).'
  },
  {
    id: 'warrior',
    name: 'Warrior',
    status: 'Planned Roster',
    meta: 'Plate armor · Rage · Frontline martial fighter',
    summary:
      'Relentless frontline brawler built on pure martial steel, shockwave control, and close-quarters momentum with zero magic casting poses.',
    identity: 'Plate cuirass, greatswords, or one-handed blade and kite shield with sweeping cleaves and leaps.',
    companion: 'Solo martial frontline.',
    spells: 'Heroic Leap (Lv 22), Force Nova (Lv 26), Earthshaker (Lv 32), Spearfall Judgement (Lv 40 capstone).'
  },
  {
    id: 'rogue',
    name: 'Rogue',
    status: 'Planned Roster',
    meta: 'Leather armor · Energy & Combo · Skirmisher',
    summary:
      'Swift, lethal striker built around shadow evasions, flanking control, and spectral blade finishers that tear through vulnerable targets.',
    identity: 'Hooded leather jerkins and twin daggers focused on positioning, interrupts, and burst windows.',
    companion: 'Solo stealth skirmisher.',
    spells: 'Cloak of Shadows (Lv 24), Phantom Blades (Lv 30), Shadow Dance (Lv 35), Starburst Severance (Lv 40 capstone).'
  },
  {
    id: 'ranger',
    name: 'Ranger',
    status: 'Planned Roster',
    meta: 'Leather armor · Focus · Ranged tracker & pet master',
    summary:
      'Agile marksman commanding ranged volleys, traps, and disengages while fighting alongside a loyal beast companion on the shared Pet Action Bar.',
    identity: 'Leather armor and recurve longbows built for kiting lanes, interrupts, and sustained focus fire.',
    companion: 'Permanent Ash-Hound beast companion using the 7-button Pet Bar.',
    spells: 'Shock Bolt (Lv 24), Volley of Thorns (Lv 30), Bestial Wrath (Lv 35), Volt Lance (Lv 40 capstone).'
  },
  {
    id: 'mage',
    name: 'Mage',
    status: 'Planned Roster',
    meta: 'Cloth armor · Will / Mana · Elemental caster',
    summary:
      'Arcane and elemental specialist weaving frost, fire, and chained storm lightning while bending time around pursuing foes.',
    identity: 'Cloth vestments and staves focused on ranged burst, area denial, and battlefield crowd control.',
    companion: 'Arcane constructs and elemental control.',
    spells: 'Frost Breath (Lv 22), Inferno Ring (Lv 26), Storm Tether (Lv 30), Chrono Veil (Lv 35), Glacial Tempest (Lv 40 capstone).'
  },
  {
    id: 'cleric',
    name: 'Cleric',
    status: 'Planned Roster',
    meta: 'Cloth armor · Will & Vitality · Healer-first support',
    summary:
      'Dedicated healer and ward-bearer shielding allies through punishing dungeon encounters before calling down starlight judgment.',
    identity: 'Cloth vestments and sacred staves anchored in group healing, barriers, and astral cleansing.',
    companion: 'Group sustain and protective wards.',
    spells: 'Aether Shield (Lv 24), Sanguine Lance (Lv 28), Crimson Font (Lv 34), Astral Tarot Array (Lv 40 capstone).'
  },
  {
    id: 'paladin',
    name: 'Paladin',
    status: 'Planned Roster',
    meta: 'Plate armor · Holy Power · Armored defender',
    summary:
      'Oathbound plate knight uniting disciplined shield defense, party banners, and radiant heavy strikes to hold dungeon corridors.',
    identity: 'Heavy plate armor, kite shields, and greatswords balancing tank durability with holy power finishers.',
    companion: 'Frontline party anchor and support banners.',
    spells: 'Ward (Lv 24), Crescent Cleave (Lv 28), Sunfire Banner (Lv 34), Solar Judgement (Lv 40 capstone).'
  }
];

export const ROADMAP = [
  {
    phase: 'Phase 1',
    title: 'Foundations',
    status: 'In Progress',
    active: true,
    items: [
      'A 4 km open world with seven zones for levels 1–40, from Ashford Vale to the Pale Citadel',
      'Base characters for Human and Elf, male and female, with hair, face and skin customization',
      'The Necromancer, our first class: a full spell kit, an undead Bonewarden pet and a summoned Boneguard',
      'WoW-style tab-target combat, UI, quests, NPCs and village life in Ashford'
    ]
  },
  {
    phase: 'Phase 2',
    title: 'The World Comes Alive',
    status: 'Next',
    active: false,
    items: [
      'Creatures, elites and rare spawns across every zone',
      'Gathering and professions (mining, herbalism and crafting, with gathering XP and trainers)',
      'Modular stylized armor and jewelry on a WoW-style character panel',
      'Inns, dungeon entrances and zone stories'
    ]
  },
  {
    phase: 'Phase 3',
    title: 'Online',
    status: 'Planned',
    active: false,
    items: [
      'Sign in, play together and drop straight into one shared world',
      'Heroes, bags, gear and progress saved on our server',
      'A custom game launcher'
    ]
  },
  {
    phase: 'Phase 4',
    title: 'Dungeons and Raids',
    status: 'Planned',
    active: false,
    items: [
      'Five 5-player dungeons, one per zone, repeatable',
      'Normal, Heroic and Mythic difficulties, with daily lockouts and a reset-dungeons option',
      'A 10-player raid beneath the Pale Citadel with weekly lockouts'
    ]
  },
  {
    phase: 'Phase 5',
    title: 'Closed Playtest',
    status: 'Planned',
    active: false,
    items: [
      'Invites go out to Playtesters on Discord',
      'Player feedback shapes balance, leveling pace and the next classes'
    ]
  },
  {
    phase: 'Later',
    title: 'Beyond Level 40',
    status: 'Horizon',
    active: false,
    items: [
      'More races and classes, more dungeons and raids, and beyond level 40'
    ]
  }
];

export const GALLERY = [
  {
    src: ashfordGate,
    thumb: ashfordGateSm,
    title: 'Ashford Gatehouse at Twilight',
    caption: 'Fortified stone gate with vertical amber lantern slits guarding the road into Ashford Vale.',
    wide: true,
    alt: 'Low-angle twilight view of a massive stone gatehouse with vertical glowing amber window slits.'
  },
  {
    src: ashfordBridge,
    thumb: ashfordBridgeSm,
    title: 'Ashwater Bridge',
    caption: 'Lantern-lit cobblestone span crossing into the central vale at dusk.',
    alt: 'Low-angle shot of a wide cobblestone bridge illuminated by warm amber lanterns under a moonlit sky.'
  },
  {
    src: ashfordCrossroads,
    thumb: ashfordCrossroadsSm,
    title: 'Ashford Crossroads',
    caption: 'Open meadows and winding roads guiding new heroes toward quests and timber camps.',
    alt: 'Rolling twilight hills and warm lantern-lit crossroads outside Ashford village.'
  },
  {
    src: ashfordMine,
    thumb: ashfordMineSm,
    title: 'Hillside Mine',
    caption: 'Timber headframe and glowing cavern entrance set along the outer ridge.',
    alt: 'Mine entrance glowing warm gold beneath a tall timber headframe silhouette at night.'
  },
  {
    src: ashfordLake,
    thumb: ashfordLakeSm,
    title: 'Widowmere Cottage',
    caption: 'A solitary lantern-lit homestead framed by pines and crimson autumn leaves.',
    alt: 'Lakeside cottage with a glowing warm window surrounded by pines and a crimson tree under dramatic clouds.'
  },
  {
    src: ashfordPlaza,
    thumb: ashfordPlazaSm,
    thumbW: 640,
    srcW: 1280,
    title: 'Ashford Plaza',
    caption: 'Hub-and-spoke starter village featuring warm tavern windows, vendors, and trainers.',
    wide: true,
    alt: 'Wide dusk overview of Ashford Plaza showing glowing tavern windows, street lanterns, and town NPCs.'
  },
  {
    src: undercryptBoss,
    thumb: undercryptBossSm,
    thumbW: 640,
    srcW: 1280,
    title: 'Chapel Undercrypt',
    caption: 'Brazier-lit dungeon hall beneath Ashford leading toward the Vigil Ossuary Knight.',
    alt: 'Inside a grand brazier-lit underground dungeon chamber with an adventurer confronting the boss.'
  },
  {
    src: bossMatriarch,
    thumb: bossMatriarchSm,
    thumbW: 720,
    srcW: 1440,
    title: 'Wilderness Elite Encounter',
    caption: 'A towering spider matriarch prowling the moonlit ridge outside town walls.',
    alt: 'Third-person combat view facing a giant spider matriarch on a twilight hilltop.'
  },
  {
    src: bastionPyres,
    thumb: worldBastionSm,
    thumbW: 550,
    srcW: 1014,
    title: 'Borderland Watchtower',
    caption: 'Multi-tiered stone bastion illuminated by rooftop signal pyres and gatehouse braziers.',
    alt: 'Multi-tiered stone citadel with flaming rooftop pyres and glowing slit windows at dusk.'
  },
  {
    src: highholdAerial,
    thumb: worldHighholdSm,
    thumbW: 550,
    srcW: 1014,
    title: 'Highhold Harbor',
    caption: 'Coastal sea-gate towers and a lantern-lit cobblestone climb up to the hillside citadel.',
    alt: 'Aerial view of Highhold harbor, sea-gate towers, and cobblestone roads climbing toward the citadel.'
  },
  {
    src: ashfordTimber,
    thumb: ashfordTimberSm,
    title: 'Ashford Timber Camp',
    caption: 'Twilight forestry outpost nestled below the misty borderland ridge.',
    alt: 'Logging camp with glowing cottages and timber crane overlooking a misty forested valley.'
  },
  {
    src: ashfordOverview,
    thumb: ashfordOverviewSm,
    title: 'Vale Aerial Vista',
    caption: 'Wide terrain sightline across Ashford Vale toward the central plateau.',
    wide: true,
    alt: 'Wide aerial vista over forested rolling hills and distant highland cliffs under twilight clouds.'
  }
];

export const DEV_UPDATES = [
  {
    label: 'Recent Pass',
    title: 'Undead Bonewarden rebuild & Ashford Vale dusk lighting',
    body: 'Replaced the old pet model with the newly sculpted bone-and-ash Bonewarden lit by teal soulfire, refreshed the hooded Boneguard silhouette, and rolled out twilight practical lighting across Ashford Gatehouse, Ashwater Bridge, and the surrounding valley.'
  },
  {
    label: 'World Build',
    title: 'Seven-zone 4 km terrain map locked',
    body: 'Mapped the full 4 km × 4 km world around the Pale Citadel summit: Ashford Vale, Sunken Fen, Witherwood, Saltglass Coast, Frostbound Ossuary, Cinderfall Caldera, and the Pale Citadel — connected by graded roads and walkable dungeon entrances.'
  },
  {
    label: 'UI & Systems',
    title: 'WoW-style character panel, pet bar & action bars',
    body: 'Delivered the modular character sheet, dedicated Pet Unit Frame with 7-button Pet Action Bar, spell cooldown tracking, bag slots, minimap tracking, and click-to-rebind keybindings.'
  },
  {
    label: 'Combat & Audio',
    title: 'Tab-target responsiveness & recorded audio layers',
    body: 'Paired a 1.5-second global cooldown, spell queue window, real line-of-sight blocking, and A/D lateral strafing with multi-layer 48 kHz recorded sound effects.'
  }
];

export const ASSETS = {
  ashfordGate,
  ashfordStreetlamps,
  citadelParapet,
  dungeonCorridor,
  undercryptBoss,
  characterPanel,
  bossMatriarch,
  ashfordLake,
  ashfordPass,
  ashfordMine,
  worldMap,
  ashFiend
};
