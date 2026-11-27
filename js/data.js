// Monster Collection & Pack Catalog
const RARITY_CONFIG = {
    common: {
        name: 'Common',
        color: '#94a3b8',
        bg: 'from-slate-700 to-slate-800',
        border: 'border-slate-500',
        glow: 'rgba(148, 163, 184, 0.4)',
        textColor: 'text-slate-300',
        badgeBg: 'bg-slate-700/80',
        hexColor: 0x94a3b8,
        sortOrder: 1
    },
    uncommon: {
        name: 'Uncommon',
        color: '#22c55e',
        bg: 'from-emerald-800 to-slate-900',
        border: 'border-emerald-500',
        glow: 'rgba(34, 197, 94, 0.4)',
        textColor: 'text-emerald-400',
        badgeBg: 'bg-emerald-900/80',
        hexColor: 0x22c55e,
        sortOrder: 2
    },
    rare: {
        name: 'Rare',
        color: '#3b82f6',
        bg: 'from-blue-900 to-slate-900',
        border: 'border-blue-500',
        glow: 'rgba(59, 130, 246, 0.5)',
        textColor: 'text-blue-400',
        badgeBg: 'bg-blue-900/80',
        hexColor: 0x3b82f6,
        sortOrder: 3
    },
    epic: {
        name: 'Epic',
        color: '#a855f7',
        bg: 'from-purple-950 to-slate-950',
        border: 'border-purple-500',
        glow: 'rgba(168, 85, 247, 0.6)',
        textColor: 'text-purple-400',
        badgeBg: 'bg-purple-900/80',
        hexColor: 0xa855f7,
        sortOrder: 4
    },
    legendary: {
        name: 'Legendary',
        color: '#f59e0b',
        bg: 'from-amber-950 to-slate-950',
        border: 'border-amber-400',
        glow: 'rgba(245, 158, 11, 0.7)',
        textColor: 'text-amber-300',
        badgeBg: 'bg-amber-900/80',
        hexColor: 0xf59e0b,
        sortOrder: 5
    },
    mythic: {
        name: 'Mythic',
        color: '#ec4899',
        bg: 'from-pink-950 via-purple-950 to-indigo-950',
        border: 'border-pink-500',
        glow: 'rgba(236, 72, 153, 0.85)',
        textColor: 'text-pink-300',
        badgeBg: 'bg-pink-900/80',
        hexColor: 0xec4899,
        sortOrder: 6
    },
    god: {
        name: 'God',
        color: '#f8fafc',
        bg: 'from-amber-300 via-rose-500 to-indigo-600',
        border: 'border-yellow-200 shadow-[0_0_25px_rgba(255,255,255,0.9)] animate-pulse',
        glow: 'rgba(255, 255, 255, 1.0)',
        textColor: 'text-yellow-200 font-black',
        badgeBg: 'bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600',
        hexColor: 0xffffff,
        sortOrder: 7
    },
    master: {
        name: 'Master Secret',
        color: '#fb7185',
        bg: 'from-rose-950 via-purple-950 to-slate-950',
        border: 'border-rose-400 shadow-[0_0_35px_rgba(244,63,94,0.9)] animate-pulse',
        glow: 'rgba(244, 63, 94, 1.0)',
        textColor: 'text-rose-200 font-black',
        badgeBg: 'bg-gradient-to-r from-rose-500 via-purple-600 to-amber-400 text-white',
        hexColor: 0xfb7185,
        sortOrder: 8
    }
};

const FOIL_CONFIG = {
    standard: { name: 'Standard', multiplier: 1.0, chance: 0.82, glow: '' },
    holo: { name: 'Holo Foil', multiplier: 1.6, chance: 0.12, glow: 'ring-2 ring-cyan-400 shadow-cyan-500/50' },
    gold: { name: 'Golden Edition', multiplier: 2.5, chance: 0.05, glow: 'ring-2 ring-amber-400 shadow-amber-500/60' },
    glitch: { name: 'Prismatic Glitch', multiplier: 5.0, chance: 0.01, glow: 'ring-2 ring-pink-500 shadow-pink-500/80 animate-pulse' }
};

// 100 UNIQUE MONSTERS: 99 FROM USER IMAGE + 1 GOD CLASS (AWAITING SEPARATE PIC)
const EMOJI_DATABASE = [
    // --- 25 COMMONS (Monsters 1-25) ---
    { id: 'c1', image: 'assets/monsters/monster_1.png', name: 'Crimson Fiend', rarity: 'common', value: 3, desc: 'A savage horned imp prowling the brimstone ridges.' },
    { id: 'c2', image: 'assets/monsters/monster_2.png', name: 'Granite Golem', rarity: 'common', value: 4, desc: 'Heavy animated stone animated by forgotten earth runes.' },
    { id: 'c3', image: 'assets/monsters/monster_3.png', name: 'Tentacle Eye', rarity: 'common', value: 4, desc: 'A floating beholder with writhing purple appendages.' },
    { id: 'c4', image: 'assets/monsters/monster_4.png', name: 'Acid Slime', rarity: 'common', value: 3, desc: 'A three-eyed gelatinous mass melting dungeon floors.' },
    { id: 'c5', image: 'assets/monsters/monster_5.png', name: 'Shadow Stalker', rarity: 'common', value: 4, desc: 'A dark wraith with razor talons stalking moonlit ruins.' },
    { id: 'c6', image: 'assets/monsters/monster_6.png', name: 'Frost Titan', rarity: 'common', value: 5, desc: 'Chilled glacial bruiser from the northern glaciers.' },
    { id: 'c7', image: 'assets/monsters/monster_7.png', name: 'Molten Colossus', rarity: 'common', value: 5, desc: 'Hardened basalt shielding a core of pure magma.' },
    { id: 'c8', image: 'assets/monsters/monster_8.png', name: 'Necro Drake', rarity: 'common', value: 4, desc: 'A skeletal dragon reanimated by necromantic sorcery.' },
    { id: 'c9', image: 'assets/monsters/monster_9.png', name: 'Abyssal Cephalopod', rarity: 'common', value: 4, desc: 'Deep sea intellect lurking beneath crushing pressures.' },
    { id: 'c10', image: 'assets/monsters/monster_10.png', name: 'Cave Goblin', rarity: 'common', value: 3, desc: 'Spiky green scavenger armed with crude bone daggers.' },
    { id: 'c11', image: 'assets/monsters/monster_11.png', name: 'Shadow Werewolf', rarity: 'common', value: 5, desc: 'Cursed beast howling under a crimson blood moon.' },
    { id: 'c12', image: 'assets/monsters/monster_12.png', name: 'Spore Spitter', rarity: 'common', value: 3, desc: 'A carnivorous fungal entity releasing toxic clouds.' },
    { id: 'c13', image: 'assets/monsters/monster_13.png', name: 'Rune Knight', rarity: 'common', value: 4, desc: 'Armored vanguard wielding enchanted battle axes.' },
    { id: 'c14', image: 'assets/monsters/monster_14.png', name: 'Wailing Specter', rarity: 'common', value: 4, desc: 'A floating phantom whose shrieks chill the mortal heart.' },
    { id: 'c15', image: 'assets/monsters/monster_15.png', name: 'Dungeon Minotaur', rarity: 'common', value: 5, desc: 'A horned brute stomping through underground labyrinths.' },
    { id: 'c16', image: 'assets/monsters/monster_16.png', name: 'Amethyst Behemoth', rarity: 'common', value: 4, desc: 'Crystalline beast absorbing arcane ambient energies.' },
    { id: 'c17', image: 'assets/monsters/monster_17.png', name: 'Ocular Terror', rarity: 'common', value: 4, desc: 'A giant bloodshot eye radiating telepathic dread.' },
    { id: 'c18', image: 'assets/monsters/monster_18.png', name: 'Vile Man-Eater', rarity: 'common', value: 3, desc: 'Jungle plant with snapping jaws and acidic vines.' },
    { id: 'c19', image: 'assets/monsters/monster_19.png', name: 'Cyber Mecha', rarity: 'common', value: 5, desc: 'Futuristic automaton powered by glowing plasma cells.' },
    { id: 'c20', image: 'assets/monsters/monster_20.png', name: 'Dune Crawler', rarity: 'common', value: 4, desc: 'Armored desert predator burrowing beneath shifting sand.' },
    { id: 'c21', image: 'assets/monsters/monster_21.png', name: 'Azure Ooze', rarity: 'common', value: 3, desc: 'A bouncy cobalt slime with surprisingly high defense.' },
    { id: 'c22', image: 'assets/monsters/monster_22.png', name: 'Dread Reaper', rarity: 'common', value: 5, desc: 'Cloaked harbinger reaping souls with a rusted scythe.' },
    { id: 'c23', image: 'assets/monsters/monster_23.png', name: 'Ironfang Arachnid', rarity: 'common', value: 4, desc: 'Eight-legged hunter spinning razor-sharp steel webs.' },
    { id: 'c24', image: 'assets/monsters/monster_24.png', name: 'Nether Imp', rarity: 'common', value: 4, desc: 'Horned purple trickster flinging sulfurous sparks.' },
    { id: 'c25', image: 'assets/monsters/monster_25.png', name: 'Tidal Sharkfang', rarity: 'common', value: 4, desc: 'Bipedal shark warrior dominating coastal shallows.' },

    // --- 25 UNCOMMONS (Monsters 26-50) ---
    { id: 'u1', image: 'assets/monsters/monster_26.png', name: 'Ancient Treant', rarity: 'uncommon', value: 14, desc: 'Elder bark protector awakening to purge forest intruders.' },
    { id: 'u2', image: 'assets/monsters/monster_27.png', name: 'Blizzard Yeti', rarity: 'uncommon', value: 16, desc: 'Frostbitten snow giant sporting a dapper top hat.' },
    { id: 'u3', image: 'assets/monsters/monster_28.png', name: 'Bonebreaker Troll', rarity: 'uncommon', value: 15, desc: 'Huge skull-masked brawler wielding brute strength.' },
    { id: 'u4', image: 'assets/monsters/monster_29.png', name: 'Night Gargoyle', rarity: 'uncommon', value: 15, desc: 'Stone sentry taking flight when darkness blankets the spires.' },
    { id: 'u5', image: 'assets/monsters/monster_30.png', name: 'Venomous Naga', rarity: 'uncommon', value: 16, desc: 'Serpent coiled ready to strike with lethal paralytic fangs.' },
    { id: 'u6', image: 'assets/monsters/monster_31.png', name: 'Chaos Paladin', rarity: 'uncommon', value: 18, desc: 'Corrupted knight bearing the crest of the abyss.' },
    { id: 'u7', image: 'assets/monsters/monster_32.png', name: 'Void Tesseract', rarity: 'uncommon', value: 17, desc: 'A floating purple cube bending spatial dimensions.' },
    { id: 'u8', image: 'assets/monsters/monster_33.png', name: 'Blazing Phoenix', rarity: 'uncommon', value: 19, desc: 'Sunbird trailing incandescent flames across the skies.' },
    { id: 'u9', image: 'assets/monsters/monster_34.png', name: 'Cave Ogre', rarity: 'uncommon', value: 14, desc: 'A thick-skinned club-wielding cavern dweller.' },
    { id: 'u10', image: 'assets/monsters/monster_35.png', name: 'Obsidian Spider', rarity: 'uncommon', value: 15, desc: 'Armored arachnid reflecting dark violet hues.' },
    { id: 'u11', image: 'assets/monsters/monster_36.png', name: 'Glacial Shard Golem', rarity: 'uncommon', value: 16, desc: 'Spiked crystalline frost pulsing with sub-zero aura.' },
    { id: 'u12', image: 'assets/monsters/monster_37.png', name: 'Swamp Brute', rarity: 'uncommon', value: 13, desc: 'Covered in moss, creeping vines, and bog water.' },
    { id: 'u13', image: 'assets/monsters/monster_38.png', name: 'Skeletal Hound', rarity: 'uncommon', value: 14, desc: 'Fierce boney beast gnashing jaws of ancient ivory.' },
    { id: 'u14', image: 'assets/monsters/monster_39.png', name: 'Cinder Hulk', rarity: 'uncommon', value: 17, desc: 'Pounding the earth with fists of glowing magma.' },
    { id: 'u15', image: 'assets/monsters/monster_40.png', name: 'Phantom Wraith', rarity: 'uncommon', value: 16, desc: 'A cyan apparition phasing through solid barriers.' },
    { id: 'u16', image: 'assets/monsters/monster_41.png', name: 'Skeletal Warlord', rarity: 'uncommon', value: 17, desc: 'Crowned commander of a fallen undead legion.' },
    { id: 'u17', image: 'assets/monsters/monster_42.png', name: 'Benthic Lurker', rarity: 'uncommon', value: 15, desc: 'Two-stalked eyes tracking prey through the trenches.' },
    { id: 'u18', image: 'assets/monsters/monster_43.png', name: 'Infernal Berserker', rarity: 'uncommon', value: 18, desc: 'Red-skinned devil fueled by boundless battlefield fury.' },
    { id: 'u19', image: 'assets/monsters/monster_44.png', name: 'Steel Sentry', rarity: 'uncommon', value: 16, desc: 'Sleek chrome automaton guarding ancient vaults.' },
    { id: 'u20', image: 'assets/monsters/monster_45.png', name: 'Toxoid Spore', rarity: 'uncommon', value: 13, desc: 'Volatile purple sphere primed to burst on contact.' },
    { id: 'u21', image: 'assets/monsters/monster_46.png', name: 'Arctic Yeti', rarity: 'uncommon', value: 15, desc: 'Ferocious white furred titan of the frozen peaks.' },
    { id: 'u22', image: 'assets/monsters/monster_47.png', name: 'Voidblade Knight', rarity: 'uncommon', value: 18, desc: 'Wields a shimmering blade forged of pure dark matter.' },
    { id: 'u23', image: 'assets/monsters/monster_48.png', name: 'Plague Abomination', rarity: 'uncommon', value: 15, desc: 'A bloated toxic horror oozing pestilence.' },
    { id: 'u24', image: 'assets/monsters/monster_49.png', name: 'Diamond Golem', rarity: 'uncommon', value: 19, desc: 'Facets of crystalline blue diamond deflecting magic.' },
    { id: 'u25', image: 'assets/monsters/monster_50.png', name: 'Shadow Bat Demon', rarity: 'uncommon', value: 14, desc: 'Winged imp swooping from subterranean cavern ceilings.' },

    // --- 20 RARES (Monsters 51-70) ---
    { id: 'r1', image: 'assets/monsters/monster_51.png', name: 'Cursed Pharaoh', rarity: 'rare', value: 36, desc: 'Mummified ruler awakened to exact ancient desert curses.' },
    { id: 'r2', image: 'assets/monsters/monster_52.png', name: 'Earthfire Golem', rarity: 'rare', value: 40, desc: 'A tectonic behemoth channeling the Earths fiery mantle.' },
    { id: 'r3', image: 'assets/monsters/monster_53.png', name: 'Astral Spectre', rarity: 'rare', value: 38, desc: 'Ghostly entity drifting between parallel astral planes.' },
    { id: 'r4', image: 'assets/monsters/monster_54.png', name: 'Spikefang Basilisk', rarity: 'rare', value: 39, desc: 'Armored reptilian monster whose gaze turns flesh to stone.' },
    { id: 'r5', image: 'assets/monsters/monster_55.png', name: 'Cyclopean Octo', rarity: 'rare', value: 37, desc: 'Pink tentacled eye beast commanding underwater currents.' },
    { id: 'r6', image: 'assets/monsters/monster_56.png', name: 'Undead Gladiator', rarity: 'rare', value: 41, desc: 'Eternal arena champion refusing to yield to death.' },
    { id: 'r7', image: 'assets/monsters/monster_57.png', name: 'Umbral Hound', rarity: 'rare', value: 38, desc: 'A dark wolf dissolving into midnight shadows at will.' },
    { id: 'r8', image: 'assets/monsters/monster_58.png', name: 'Toxic Elemental', rarity: 'rare', value: 36, desc: 'A surging vortex of bubbling acidic slime.' },
    { id: 'r9', image: 'assets/monsters/monster_59.png', name: 'Grave Brawler', rarity: 'rare', value: 42, desc: 'Bone-plated titan smashing crypt walls into dust.' },
    { id: 'r10', image: 'assets/monsters/monster_60.png', name: 'Tsunami Kraken', rarity: 'rare', value: 44, desc: 'Commands devastating tidal waves and whirlpools.' },
    { id: 'r11', image: 'assets/monsters/monster_61.png', name: 'Bloodhorn Ravager', rarity: 'rare', value: 43, desc: 'Fiendish demon charging with reinforced spiked horns.' },
    { id: 'r12', image: 'assets/monsters/monster_62.png', name: 'Scrap Mech Spider', rarity: 'rare', value: 39, desc: 'Self-repairing robotic spider assembled from war wrecks.' },
    { id: 'r13', image: 'assets/monsters/monster_63.png', name: 'Lava Juggernaut', rarity: 'rare', value: 45, desc: 'Molten rock armor impervious to mundane blade attacks.' },
    { id: 'r14', image: 'assets/monsters/monster_64.png', name: 'Aquatic Wyvern', rarity: 'rare', value: 42, desc: 'Winged sea dragon skimming storm-tossed ocean swells.' },
    { id: 'r15', image: 'assets/monsters/monster_65.png', name: 'Rubble Smasher', rarity: 'rare', value: 38, desc: 'Earth elemental hurling boulders with devastating aim.' },
    { id: 'r16', image: 'assets/monsters/monster_66.png', name: 'Venom Weaver', rarity: 'rare', value: 40, desc: 'Spins purple silk laden with neurotoxic venom.' },
    { id: 'r17', image: 'assets/monsters/monster_67.png', name: 'Monocle Cyclops', rarity: 'rare', value: 41, desc: 'One-eyed emerald giant with earth-shattering footfalls.' },
    { id: 'r18', image: 'assets/monsters/monster_68.png', name: 'Nether Necromancer', rarity: 'rare', value: 44, desc: 'Robed summoner calling forth ghastly spirits of the damned.' },
    { id: 'r19', image: 'assets/monsters/monster_69.png', name: 'Hellgate Guard', rarity: 'rare', value: 43, desc: 'Armed sentry stationed at the threshold of the underworld.' },
    { id: 'r20', image: 'assets/monsters/monster_70.png', name: 'Poltergeist', rarity: 'rare', value: 35, desc: 'Restless spirit tossing furniture and howling in abandoned halls.' },

    // --- 15 EPICS (Monsters 71-85) ---
    { id: 'e1', image: 'assets/monsters/monster_71.png', name: 'Dune Stalker', rarity: 'epic', value: 110, desc: 'Multi-legged desert hunter ambushing from deep sand dunes.' },
    { id: 'e2', image: 'assets/monsters/monster_72.png', name: 'Bramble Tendril', rarity: 'epic', value: 115, desc: 'Enchanted forest hydra of living thorned roots and vines.' },
    { id: 'e3', image: 'assets/monsters/monster_73.png', name: 'Crimson Wyrm', rarity: 'epic', value: 130, desc: 'Serpentine fire dragon breathing incandescent flames.' },
    { id: 'e4', image: 'assets/monsters/monster_74.png', name: 'Icecap Brawler', rarity: 'epic', value: 120, desc: 'Massive glacial beast carving out ice caverns with bare claws.' },
    { id: 'e5', image: 'assets/monsters/monster_75.png', name: 'Gravekeeper Lord', rarity: 'epic', value: 125, desc: 'Keeper of ancient royal mausoleums and forbidden relics.' },
    { id: 'e6', image: 'assets/monsters/monster_76.png', name: 'Armored Gorilloid', rarity: 'epic', value: 115, desc: 'Cyber-reinforced primal ape with hydraulic punching power.' },
    { id: 'e7', image: 'assets/monsters/monster_77.png', name: 'Void Overseer', rarity: 'epic', value: 135, desc: 'Tentacled cosmic watcher peering through the fabric of reality.' },
    { id: 'e8', image: 'assets/monsters/monster_78.png', name: 'Forest Ogre Warlord', rarity: 'epic', value: 120, desc: 'Chieftain of the deep woodlands wielding an uprooted tree trunk.' },
    { id: 'e9', image: 'assets/monsters/monster_79.png', name: 'Solar Wisp Golem', rarity: 'epic', value: 125, desc: 'Radiant creature of condensed solar plasma and white heat.' },
    { id: 'e10', image: 'assets/monsters/monster_80.png', name: 'Bone Mecha', rarity: 'epic', value: 130, desc: 'Unnatural fusion of mechanical hydraulics and ancient fossil bone.' },
    { id: 'e11', image: 'assets/monsters/monster_81.png', name: 'Riptide Shark', rarity: 'epic', value: 120, desc: 'Apex oceanic predator infused with maelstrom enchantments.' },
    { id: 'e12', image: 'assets/monsters/monster_82.png', name: 'Muckstrider', rarity: 'epic', value: 110, desc: 'Towering swamp entity stalking across marsh waters undetected.' },
    { id: 'e13', image: 'assets/monsters/monster_83.png', name: 'Carapace Crab', rarity: 'epic', value: 125, desc: 'Armored red crustacean crushing boulder rocks like twigs.' },
    { id: 'e14', image: 'assets/monsters/monster_84.png', name: 'Dracolich', rarity: 'epic', value: 140, desc: 'Immortal undead wyrm whose hollow ribs glow with necrotic frost.' },
    { id: 'e15', image: 'assets/monsters/monster_85.png', name: 'Midnight Demon', rarity: 'epic', value: 135, desc: 'Shadow assassin striking from the darkness without a sound.' },

    // --- 10 LEGENDARIES (Monsters 86-95) ---
    { id: 'l1', image: 'assets/monsters/monster_86.png', name: 'Toxic Sludge Colossus', rarity: 'legendary', value: 360, desc: 'A radioactive mountain of acidic slime dissolving all matter.' },
    { id: 'l2', image: 'assets/monsters/monster_87.png', name: 'Void Crystal Titan', rarity: 'legendary', value: 380, desc: 'Sprouting cosmic amethyst shards that channel starfire.' },
    { id: 'l3', image: 'assets/monsters/monster_88.png', name: 'Archdemon Brute', rarity: 'legendary', value: 400, desc: 'General of the infernal legions, clad in black spiked armor.' },
    { id: 'l4', image: 'assets/monsters/monster_89.png', name: 'Spooky Sheet Phantom', rarity: 'legendary', value: 350, desc: 'Deceptively playful appearance masking terrifying spectral powers.' },
    { id: 'l5', image: 'assets/monsters/monster_90.png', name: 'Obsidian Minotaur', rarity: 'legendary', value: 390, desc: 'Forged from black volcanic glass, guarding the central labyrinth.' },
    { id: 'l6', image: 'assets/monsters/monster_91.png', name: 'Tide Leviathan', rarity: 'legendary', value: 420, desc: 'Ancient serpent of the deep ocean capable of sinking naval fleets.' },
    { id: 'l7', image: 'assets/monsters/monster_92.png', name: 'Blight Core', rarity: 'legendary', value: 370, desc: 'Microscopic nightmare grown into a colossal bio-hazard monstrosity.' },
    { id: 'l8', image: 'assets/monsters/monster_93.png', name: 'Demon Warlord', rarity: 'legendary', value: 430, desc: 'Winged prince of the underworld wielding apocalyptic hellfire.' },
    { id: 'l9', image: 'assets/monsters/monster_94.png', name: 'Hydra Serpent', rarity: 'legendary', value: 440, desc: 'Three-headed draconic serpent whose severed heads multiply tenfold.' },
    { id: 'l10', image: 'assets/monsters/monster_95.png', name: 'Blood Sovereign', rarity: 'legendary', value: 450, desc: 'Master of blood sorcery and crimson blades, undefeated in duel.' },

    // --- 4 MYTHICS (Monsters 96-99) ---
    { id: 'm1', image: 'assets/monsters/monster_96.png', name: 'Glacier Champion', rarity: 'mythic', value: 1100, desc: 'Primordial avatar of absolute zero, freezing entire continents in ice.' },
    { id: 'm2', image: 'assets/monsters/monster_97.png', name: 'Cosmic Cthulhu', rarity: 'mythic', value: 1350, desc: 'Great Old One whose mere shadow induces irreversible cosmic madness.' },
    { id: 'm3', image: 'assets/monsters/monster_98.png', name: 'Gargoyle Sovereign', rarity: 'mythic', value: 1600, desc: 'Ancient stone ruler perched above the pinnacle of the world.' },
    { id: 'm4', image: 'assets/monsters/monster_99.png', name: 'Pyroclastic Wyrm', rarity: 'mythic', value: 2000, desc: 'Born within the planet core, exhaling continent-shattering volcanic cataclysms.' },

    // --- 1 GOD CLASS (Monster 100) ---
    { id: 'g1', image: 'assets/monsters/monster_100.png', name: 'OMNI-CHAOS DEITY', rarity: 'god', value: 250000, desc: 'The Supreme Omnipotent Deity. A composite primordial titan fusing fire, frost, acid, void, and draconic cosmic rage (0.000001% chance).' },

    // --- EXCLUSIVE SECRET MASTER CARD (UNLOCKED UPON 100% GAME COMPLETION) ---
    { id: 'secret_master_1', image: 'assets/monsters/monster_secret.png', name: 'ASTRAL ECLIPSE SOVEREIGN', rarity: 'master', value: 500000, desc: 'The primordial sovereign of all realities. Bestowed exclusively upon true Master Card Collectors who have collected all 100 monsters and 100 achievements.' }
];

const SECRET_CARD = EMOJI_DATABASE.find(e => e.id === 'secret_master_1');

// Pack Configurations
const PACK_CATALOG = [
    {
        id: 'pack_bronze',
        name: 'Starter Bronze Pack',
        tagline: 'Great for beginners!',
        cost: 12,
        cardsCount: 3,
        accentColor: '#b45309',
        borderGlow: 'hover:shadow-amber-700/50',
        badge: '🥉 Starter',
        description: 'Contains 3 Cards. Mostly Commons with a solid chance for Uncommons and lucky Rares.',
        chances: {
            common: 0.70,
            uncommon: 0.24,
            rare: 0.05,
            epic: 0.009,
            legendary: 0.001,
            mythic: 0.000,
            god: 0.00000001
        },
        guarantees: []
    },
    {
        id: 'pack_silver',
        name: 'Silver Collector Pack',
        tagline: 'Balanced value & rare hits',
        cost: 45,
        cardsCount: 4,
        accentColor: '#94a3b8',
        borderGlow: 'hover:shadow-slate-400/50',
        badge: '🥈 Popular',
        description: 'Contains 4 Cards. Guaranteed at least 1 Uncommon or better! Boosted Rare rates.',
        chances: {
            common: 0.45,
            uncommon: 0.40,
            rare: 0.12,
            epic: 0.026,
            legendary: 0.004,
            mythic: 0.000,
            god: 0.00000001
        },
        guarantees: ['uncommon']
    },
    {
        id: 'pack_gold',
        name: 'Gold Fortune Pack',
        tagline: 'High tier thrill seeker',
        cost: 120,
        cardsCount: 5,
        accentColor: '#eab308',
        borderGlow: 'hover:shadow-yellow-500/60',
        badge: '🥇 Recommended',
        description: 'Contains 5 Cards. Guaranteed 1+ Rare! High chance for Epics & Legendary drops.',
        chances: {
            common: 0.25,
            uncommon: 0.45,
            rare: 0.22,
            epic: 0.065,
            legendary: 0.014,
            mythic: 0.001,
            god: 0.00000001
        },
        guarantees: ['rare']
    },
    {
        id: 'pack_diamond',
        name: 'Diamond Prestige Pack',
        tagline: 'Luxury high roller pack',
        cost: 320,
        cardsCount: 5,
        accentColor: '#06b6d4',
        borderGlow: 'hover:shadow-cyan-400/60',
        badge: '💎 VIP Diamond',
        description: 'Contains 5 Cards. Guaranteed 1+ Epic! Heavily boosted Legendary & Mythic odds.',
        chances: {
            common: 0.05,
            uncommon: 0.30,
            rare: 0.42,
            epic: 0.18,
            legendary: 0.045,
            mythic: 0.005,
            god: 0.00000001
        },
        guarantees: ['epic']
    },
    {
        id: 'pack_cosmic',
        name: 'Cosmic God Pack',
        tagline: 'Unleash the Multiverse',
        cost: 750,
        cardsCount: 6,
        accentColor: '#ec4899',
        borderGlow: 'hover:shadow-pink-500/70',
        badge: '🌌 Cosmic Secret',
        description: 'Contains 6 Cards! Guaranteed 1+ Legendary! Maximum chances for Godly Mythic treasures.',
        chances: {
            common: 0.00,
            uncommon: 0.10,
            rare: 0.40,
            epic: 0.35,
            legendary: 0.12,
            mythic: 0.03,
            god: 0.00000001
        },
        guarantees: ['legendary']
    }
];

// Helper to calculate exact drop percentages for any card
function calculateEmojiDropChance(emojiId) {
    const emoji = EMOJI_DATABASE.find(e => e.id === emojiId);
    if (!emoji) return { bronze: 0, silver: 0, gold: 0, diamond: 0, cosmic: 0 };

    if (emoji.rarity === 'master') {
        return { bronze: 0, silver: 0, gold: 0, diamond: 0, cosmic: 0 };
    }

    if (emoji.rarity === 'god') {
        return {
            bronze: 0.000001,
            silver: 0.000001,
            gold: 0.000001,
            diamond: 0.000001,
            cosmic: 0.000001,
            isGod: true
        };
    }

    const rarityCount = EMOJI_DATABASE.filter(e => e.rarity === emoji.rarity).length;
    const result = {};

    PACK_CATALOG.forEach(p => {
        const key = p.id.replace('pack_', '');
        const tierChance = p.chances[emoji.rarity] || 0;
        result[key] = (tierChance / rarityCount) * 100;
    });

    return result;
}

// EXACTLY 100 ACHIEVEMENTS
function generate100Achievements() {
    const list = [];
    const getRarity = (item) => item.rarity || EMOJI_DATABASE.find(e => e.id === item.id)?.rarity;
    const countUnique = (state) => new Set((state.inventory || []).filter(i => i.id !== 'secret_master_1').map(i => i.id)).size;
    const hasRarity = (state, rarityList) => state.inventory.some(i => {
        const r = getRarity(i);
        return rarityList.includes(r);
    });
    const countInRarity = (state, rarity) => {
        const ownedIds = new Set(state.inventory.map(i => i.id));
        return EMOJI_DATABASE.filter(e => e.rarity === rarity && ownedIds.has(e.id)).length;
    };

    // 1-12: Packs Opened Milestones (12)
    const packTiers = [1, 3, 5, 10, 15, 20, 30, 50, 75, 100, 150, 250];
    packTiers.forEach((num, idx) => {
        list.push({
            id: `ach_pack_${num}`,
            title: `Pack Opener ${idx + 1}`,
            desc: `Open ${num} total booster packs`,
            reward: 20 + num * 5,
            condition: (s) => s.stats.packsOpened >= num
        });
    });

    // 13-25: Unique Card Discoveries (13)
    const uniqueTiers = [1, 5, 10, 15, 20, 25, 35, 50, 65, 75, 85, 95, 100];
    uniqueTiers.forEach((num, idx) => {
        list.push({
            id: `ach_unique_${num}`,
            title: num === 100 ? 'Ultimate Completionist' : `Index Curator ${idx + 1}`,
            desc: `Discover ${num} unique monster cards in your collection`,
            reward: num === 100 ? 5000 : 30 + num * 8,
            condition: (s) => countUnique(s) >= num
        });
    });

    // 26-38: Wealth & Money Milestones (13)
    const cashTiers = [150, 300, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];
    cashTiers.forEach((amt, idx) => {
        list.push({
            id: `ach_cash_${amt}`,
            title: amt >= 1000000 ? 'Card Vault Billionaire' : `Tycoon Rank ${idx + 1}`,
            desc: `Amass $${amt.toLocaleString()} in your cash balance`,
            reward: Math.max(50, Math.floor(amt * 0.1)),
            condition: (s) => s.money >= amt
        });
    });

    // 39-50: Total Vault Cards Collected (12)
    const totalCardsInVault = (s) => (s.inventory || []).reduce((sum, item) => sum + (item.count || 1), 0);
    const vaultTiers = [5, 10, 20, 35, 50, 75, 100, 150, 200, 300, 400, 500];
    vaultTiers.forEach((num, idx) => {
        list.push({
            id: `ach_vault_${num}`,
            title: `Monster Collector ${idx + 1}`,
            desc: `Collect a total of ${num} cards in your vault`,
            reward: 20 + num * 3,
            condition: (s) => totalCardsInVault(s) >= num
        });
    });

    // 51-60: Selling Duplicates (10)
    const dupTiers = [1, 5, 10, 20, 35, 50, 75, 100, 150, 200];
    dupTiers.forEach((num, idx) => {
        list.push({
            id: `ach_dup_${num}`,
            title: `Recycle Tycoon ${idx + 1}`,
            desc: `Sell ${num} duplicate cards for cash`,
            reward: 25 + num * 4,
            condition: (s) => (s.stats.duplicatesSold || 0) >= num
        });
    });

    // 61-70: 3D Inspections (10)
    const inspectTiers = [1, 3, 5, 10, 15, 25, 40, 60, 80, 100];
    inspectTiers.forEach((num, idx) => {
        list.push({
            id: `ach_inspect_${num}`,
            title: `3D Virtuoso ${idx + 1}`,
            desc: `Inspect cards in the 3D Viewer ${num} times`,
            reward: 20 + num * 4,
            condition: (s) => (s.stats.inspected3D || 0) >= num
        });
    });

    // 71-84: Rarity Firsts & Tier Completions (14)
    list.push({ id: 'ach_r_c1', title: 'First Common', desc: 'Find your first Common card', reward: 15, condition: (s) => hasRarity(s, ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_c10', title: 'Common Novice', desc: 'Own at least 10 Common cards', reward: 35, condition: (s) => countInRarity(s, 'common') >= 10 });
    list.push({ id: 'ach_r_call', title: 'Common Master', desc: 'Collect all 25 Common cards', reward: 120, condition: (s) => countInRarity(s, 'common') >= 25 });

    list.push({ id: 'ach_r_u1', title: 'Uncommon Spark', desc: 'Find your first Uncommon card', reward: 25, condition: (s) => hasRarity(s, ['uncommon', 'rare', 'epic', 'legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_u10', title: 'Uncommon Adept', desc: 'Own at least 10 Uncommon cards', reward: 60, condition: (s) => countInRarity(s, 'uncommon') >= 10 });
    list.push({ id: 'ach_r_uall', title: 'Uncommon Master', desc: 'Collect all 25 Uncommon cards', reward: 200, condition: (s) => countInRarity(s, 'uncommon') >= 25 });

    list.push({ id: 'ach_r_r1', title: 'Rare Discoverer', desc: 'Find your first Rare card', reward: 40, condition: (s) => hasRarity(s, ['rare', 'epic', 'legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_r10', title: 'Rare Connoisseur', desc: 'Own at least 10 Rare cards', reward: 100, condition: (s) => countInRarity(s, 'rare') >= 10 });
    list.push({ id: 'ach_r_rall', title: 'Rare Master', desc: 'Collect all 20 Rare cards', reward: 350, condition: (s) => countInRarity(s, 'rare') >= 20 });

    list.push({ id: 'ach_r_e1', title: 'Epic Awakening', desc: 'Find your first Epic card', reward: 80, condition: (s) => hasRarity(s, ['epic', 'legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_eall', title: 'Epic Master', desc: 'Collect all 15 Epic cards', reward: 600, condition: (s) => countInRarity(s, 'epic') >= 15 });

    list.push({ id: 'ach_r_l1', title: 'Golden God Pull', desc: 'Find your first Legendary card!', reward: 250, condition: (s) => hasRarity(s, ['legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_lall', title: 'Legendary Master', desc: 'Collect all 10 Legendary cards', reward: 1200, condition: (s) => countInRarity(s, 'legendary') >= 10 });

    list.push({ id: 'ach_r_m1', title: 'Mythic Multiverse', desc: 'Find your first Mythic card!', reward: 800, condition: (s) => hasRarity(s, ['mythic', 'god']) });

    // 85: THE GOD MONSTER PULL!
    list.push({
        id: 'ach_r_god',
        title: '🌟 TOUCHED BY GOD 🌟',
        desc: 'Pull the OMNI-CHAOS DEITY (0.000001% chance)!',
        reward: 50000,
        condition: (s) => hasRarity(s, ['god'])
    });

    // 86-93: Foils & Special Editions (8)
    list.push({ id: 'ach_foil_holo', title: 'Shiny Sparkle', desc: 'Pull your first Holo Foil card', reward: 50, condition: (s) => s.inventory.some(i => i.foil === 'holo') });
    list.push({ id: 'ach_foil_gold', title: 'Midas Touch', desc: 'Pull your first Golden Edition card', reward: 100, condition: (s) => s.inventory.some(i => i.foil === 'gold') });
    list.push({ id: 'ach_foil_glitch', title: 'Reality Glitch', desc: 'Pull your first Prismatic Glitch card (1% foil chance)', reward: 300, condition: (s) => s.inventory.some(i => i.foil === 'glitch') });
    list.push({ id: 'ach_foil_3holo', title: 'Holo Enthusiast', desc: 'Own 3 or more Holo Foil cards', reward: 100, condition: (s) => s.inventory.filter(i => i.foil === 'holo').length >= 3 });
    list.push({ id: 'ach_foil_5holo', title: 'Holo Collector', desc: 'Own 5 or more Holo Foil cards', reward: 180, condition: (s) => s.inventory.filter(i => i.foil === 'holo').length >= 5 });
    list.push({ id: 'ach_foil_3gold', title: 'Golden Hoard', desc: 'Own 3 or more Golden Edition cards', reward: 250, condition: (s) => s.inventory.filter(i => i.foil === 'gold').length >= 3 });
    list.push({ id: 'ach_foil_all_tiers', title: 'Foil Royalty', desc: 'Own at least one of every foil tier (Holo, Gold, Glitch)', reward: 500, condition: (s) => s.inventory.some(i => i.foil === 'holo') && s.inventory.some(i => i.foil === 'gold') && s.inventory.some(i => i.foil === 'glitch') });
    list.push({ id: 'ach_foil_rare_holo', title: 'Rare Hologram', desc: 'Own a Rare or higher card in Holo, Gold or Glitch foil', reward: 150, condition: (s) => s.inventory.some(i => i.foil !== 'standard' && ['rare', 'epic', 'legendary', 'mythic', 'god'].includes(getRarity(i))) });

    // 94-100: Grand Milestones & Special Feats (7)
    list.push({ id: 'ach_earn_5k', title: 'Total Revenue $5,000', desc: 'Earn a lifetime total of $5,000 cash', reward: 250, condition: (s) => (s.stats.totalEarned || 0) >= 5000 });
    list.push({ id: 'ach_earn_25k', title: 'Total Revenue $25,000', desc: 'Earn a lifetime total of $25,000 cash', reward: 1000, condition: (s) => (s.stats.totalEarned || 0) >= 25000 });
    list.push({ id: 'ach_earn_100k', title: 'Total Revenue $100,000', desc: 'Earn a lifetime total of $100,000 cash', reward: 5000, condition: (s) => (s.stats.totalEarned || 0) >= 100000 });
    list.push({ id: 'ach_mythic_all', title: 'Pantheon of Mythics', desc: 'Collect all 4 Mythic tier cards', reward: 3000, condition: (s) => countInRarity(s, 'mythic') >= 4 });
    list.push({ id: 'ach_worth_10k', title: 'Ten Grand Vault', desc: 'Reach $10,000 in combined net portfolio value', reward: 400, condition: (s) => {
        let val = s.money;
        s.inventory.forEach(it => {
            const e = EMOJI_DATABASE.find(x => x.id === it.id);
            if (e) val += Math.round(e.value * (FOIL_CONFIG[it.foil]?.multiplier || 1.0) * (it.count || 1));
        });
        return val >= 10000;
    }});
    list.push({ id: 'ach_worth_50k', title: 'Fifty Grand Vault', desc: 'Reach $50,000 in combined net portfolio value', reward: 2000, condition: (s) => {
        let val = s.money;
        s.inventory.forEach(it => {
            const e = EMOJI_DATABASE.find(x => x.id === it.id);
            if (e) val += Math.round(e.value * (FOIL_CONFIG[it.foil]?.multiplier || 1.0) * (it.count || 1));
        });
        return val >= 50000;
    }});
    list.push({ id: 'ach_vault_god_ruler', title: 'DIVINE VAULT RULER', desc: 'Own 95+ cards and have over $100,000 in cash', reward: 25000, condition: (s) => countUnique(s) >= 95 && s.money >= 100000 });

    return list;
}

const ACHIEVEMENTS = generate100Achievements();

window.RARITY_CONFIG = RARITY_CONFIG;
window.FOIL_CONFIG = FOIL_CONFIG;
window.EMOJI_DATABASE = EMOJI_DATABASE;
window.PACK_CATALOG = PACK_CATALOG;
window.ACHIEVEMENTS = ACHIEVEMENTS;
window.SECRET_CARD = SECRET_CARD;
window.calculateEmojiDropChance = calculateEmojiDropChance;
