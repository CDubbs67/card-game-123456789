// Emoji Collection & Pack Catalog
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
    }
};

const FOIL_CONFIG = {
    standard: { name: 'Standard', multiplier: 1.0, chance: 0.82, glow: '' },
    holo: { name: 'Holo Foil', multiplier: 1.6, chance: 0.12, glow: 'ring-2 ring-cyan-400 shadow-cyan-500/50' },
    gold: { name: 'Golden Edition', multiplier: 2.5, chance: 0.05, glow: 'ring-2 ring-amber-400 shadow-amber-500/60' },
    glitch: { name: 'Prismatic Glitch', multiplier: 5.0, chance: 0.01, glow: 'ring-2 ring-pink-500 shadow-pink-500/80 animate-pulse' }
};

const EMOJI_DATABASE = [
    // COMMONS (15)
    { id: 'c1', emoji: '😀', name: 'Happy Face', rarity: 'common', value: 3, desc: 'A timeless beacon of everyday cheer and modest joy.' },
    { id: 'c2', emoji: '🐱', name: 'Whiskers Cat', rarity: 'common', value: 4, desc: 'Soft purrs and occasional kitchen table knockovers.' },
    { id: 'c3', emoji: '🍎', name: 'Crisp Apple', rarity: 'common', value: 3, desc: 'Fresh from the orchard. Keeps doctors at bay.' },
    { id: 'c4', emoji: '⚽', name: 'Soccer Ball', rarity: 'common', value: 4, desc: 'Classic black and white pentagonal leather.' },
    { id: 'c5', emoji: '🚗', name: 'Red Sedan', rarity: 'common', value: 5, desc: 'Reliable 4-cylinder commuter vehicle.' },
    { id: 'c6', emoji: '🌲', name: 'Pine Tree', rarity: 'common', value: 3, desc: 'Smells of resin and crisp northern pine needles.' },
    { id: 'c7', emoji: '🍕', name: 'Pepperoni Slice', rarity: 'common', value: 4, desc: 'Stringy mozzarella stretching with pure bliss.' },
    { id: 'c8', emoji: '🎈', name: 'Red Balloon', rarity: 'common', value: 3, desc: 'Drifting gently upwards into the summer breeze.' },
    { id: 'c9', emoji: '☕', name: 'Steaming Mug', rarity: 'common', value: 4, desc: 'The sacred morning elixir that powers the mind.' },
    { id: 'c10', emoji: '🐶', name: 'Puppy Dog', rarity: 'common', value: 5, desc: 'Tail wagging at maximum frequency.' },
    { id: 'c11', emoji: '🍞', name: 'Warm Toast', rarity: 'common', value: 3, desc: 'Golden crust with a melting dollop of butter.' },
    { id: 'c12', emoji: '🚲', name: 'Classic Bike', rarity: 'common', value: 4, desc: 'Pedal-powered wind in your hair.' },
    { id: 'c13', emoji: '🐸', name: 'Ribbit Frog', rarity: 'common', value: 4, desc: 'Patiently waiting upon a tranquil lily pad.' },
    { id: 'c14', emoji: '🌮', name: 'Crunchy Taco', rarity: 'common', value: 4, desc: 'Packed with seasoned beef and pico de gallo.' },
    { id: 'c15', emoji: '🍩', name: 'Glazed Donut', rarity: 'common', value: 4, desc: 'Sweet pink frosting sprinkled with perfection.' },

    // UNCOMMONS (15)
    { id: 'u1', emoji: '🦊', name: 'Wild Fox', rarity: 'uncommon', value: 12, desc: 'Clever rust-coated scout of the moonlit forest.' },
    { id: 'u2', emoji: '🚀', name: 'Rocketship', rarity: 'uncommon', value: 15, desc: 'Piercing the stratosphere toward the cosmos.' },
    { id: 'u3', emoji: '🎸', name: 'Electric Guitar', rarity: 'uncommon', value: 14, desc: 'Blasting distorted riffs through cranked amplifiers.' },
    { id: 'u4', emoji: '🍣', name: 'Salmon Nigiri', rarity: 'uncommon', value: 13, desc: 'Fresh Atlantic salmon over vinegared master rice.' },
    { id: 'u5', emoji: '🎮', name: 'Gamepad', rarity: 'uncommon', value: 14, desc: 'Low input latency and tactile mechanical triggers.' },
    { id: 'u6', emoji: '🦄', name: 'Unicorn', rarity: 'uncommon', value: 18, desc: 'Spiraled horn glowing with subtle meadow starlight.' },
    { id: 'u7', emoji: '🌈', name: 'Double Rainbow', rarity: 'uncommon', value: 16, desc: 'Refracted prismatic spectrum across the sky.' },
    { id: 'u8', emoji: '⚡', name: 'Thunderbolt', rarity: 'uncommon', value: 15, desc: 'One billion volts discharging in microseconds.' },
    { id: 'u9', emoji: '🦁', name: 'Noble Lion', rarity: 'uncommon', value: 16, desc: 'Resplendent mane commanding the golden savannas.' },
    { id: 'u10', emoji: '🔮', name: 'Crystal Ball', rarity: 'uncommon', value: 17, desc: 'Swirling mists hinting at forgotten futures.' },
    { id: 'u11', emoji: '🍔', name: 'Double Burger', rarity: 'uncommon', value: 13, desc: 'Gourmet brioche bun dripping with secret sauce.' },
    { id: 'u12', emoji: '🏄', name: 'Wave Rider', rarity: 'uncommon', value: 14, desc: 'Carving a barrel on the North Shore swell.' },
    { id: 'u13', emoji: '🎨', name: 'Artist Palette', rarity: 'uncommon', value: 14, desc: 'Rich oil pigments ready to birth a masterpiece.' },
    { id: 'u14', emoji: '🍿', name: 'Movie Popcorn', rarity: 'uncommon', value: 12, desc: 'Movie theatre butter salt exploding in crunchy bites.' },
    { id: 'u15', emoji: '🔥', name: 'Blazing Campfire', rarity: 'uncommon', value: 15, desc: 'Cracking embers dancing beneath the midnight stars.' },

    // RARES (14)
    { id: 'r1', emoji: '🐉', name: 'Emerald Dragon', rarity: 'rare', value: 35, desc: 'Scales forged from jade, exhaling verdant flame.' },
    { id: 'r2', emoji: '🌋', name: 'Caldera Eruption', rarity: 'rare', value: 38, desc: 'Molten magma surging from the Earths deep mantle.' },
    { id: 'r3', emoji: '🛸', name: 'Star Voyager UFO', rarity: 'rare', value: 42, desc: 'Silent antigravity craft bending gravitational fields.' },
    { id: 'r4', emoji: '👾', name: '8-Bit Invader', rarity: 'rare', value: 36, desc: 'A nostalgic retro warrior from the arcade golden age.' },
    { id: 'r5', emoji: '👑', name: 'Monarch Crown', rarity: 'rare', value: 45, desc: 'Studded with cabochon rubies and velvet trim.' },
    { id: 'r6', emoji: '🎭', name: 'Drama Masks', rarity: 'rare', value: 34, desc: 'Tragedy and Comedy woven into an eternal performance.' },
    { id: 'r7', emoji: '🧬', name: 'Double Helix', rarity: 'rare', value: 40, desc: 'The fundamental architectural blueprint of biological life.' },
    { id: 'r8', emoji: '🏆', name: 'Champions Cup', rarity: 'rare', value: 44, desc: 'Heavy polished brass engraved with legendary names.' },
    { id: 'r9', emoji: '🪐', name: 'Ringed Saturn', rarity: 'rare', value: 42, desc: 'Magnificent icy rings spinning in silent celestial ballet.' },
    { id: 'r10', emoji: '🤖', name: 'Cybernetic Android', rarity: 'rare', value: 39, desc: 'Sentient neural network encased in titanium chassis.' },
    { id: 'r11', emoji: '🗡️', name: 'Rune Blade', rarity: 'rare', value: 40, desc: 'Forged in dragonfire with glowing ancient glyphs.' },
    { id: 'r12', emoji: '🧿', name: 'Nazar Ward', rarity: 'rare', value: 35, desc: 'Deep cobalt glass warding off misfortune and envy.' },
    { id: 'r13', emoji: '🐙', name: 'Abyssal Kraken', rarity: 'rare', value: 42, desc: 'Tentacled titan lurking in the midnight sea trench.' },
    { id: 'r14', emoji: '🏰', name: 'Cloud Fortress', rarity: 'rare', value: 45, desc: 'Soaring spires perched atop perpetual thunderheads.' },

    // EPICS (10)
    { id: 'e1', emoji: '🧙‍♂️', name: 'Grand Archmage', rarity: 'epic', value: 110, desc: 'Master of arcane geometry and chronomantic paradoxes.' },
    { id: 'e2', emoji: '🌌', name: 'Spiral Galaxy', rarity: 'epic', value: 125, desc: 'Trillions of stellar nurseries swirling in cosmic harmony.' },
    { id: 'e3', emoji: '🦅', name: 'Solar Phoenix', rarity: 'epic', value: 130, desc: 'Reborn from incandescent embers every ten thousand years.' },
    { id: 'e4', emoji: '🔱', name: 'Ocean Trident', rarity: 'epic', value: 115, desc: 'Commands tides, rogue waves, and oceanic vortexes.' },
    { id: 'e5', emoji: '🛡️', name: 'Aegis Shield', rarity: 'epic', value: 105, desc: 'Impenetrable barrier imbued with gorgon petrification.' },
    { id: 'e6', emoji: '🌠', name: 'Shooting Star', rarity: 'epic', value: 120, desc: 'A burning comet fragment carrying millions of wishes.' },
    { id: 'e7', emoji: '🧛', name: 'Vampire Lord', rarity: 'epic', value: 115, desc: 'Immortal sovereign cloaked in midnight velvet.' },
    { id: 'e8', emoji: '⏳', name: 'Hourglass of Aeons', rarity: 'epic', value: 125, desc: 'Golden sands flowing backward through shattered timelines.' },
    { id: 'e9', emoji: '☄️', name: 'Doomsday Comet', rarity: 'epic', value: 135, desc: 'Trailing frozen cyan methane across deep interstellar void.' },
    { id: 'e10', emoji: '💎', name: 'Heart of the Mountain', rarity: 'epic', value: 140, desc: 'Flawless 5,000-carat blue diamond resonating with pure frequency.' },

    // LEGENDARIES (6)
    { id: 'l1', emoji: '🐲', name: 'Imperial Wyrm', rarity: 'legendary', value: 350, desc: 'Ancient serpent god whose breath births mountain ranges.' },
    { id: 'l2', emoji: '🌟', name: 'Supernova Spark', rarity: 'legendary', value: 380, desc: 'The explosive flash that synthesizes all heavy elements in the universe.' },
    { id: 'l3', emoji: '💫', name: 'Hyperdrive Warp', rarity: 'legendary', value: 360, desc: 'Bends space-time into a singular point of instantaneous travel.' },
    { id: 'l4', emoji: '🦚', name: 'Prismatic Sovereign', rarity: 'legendary', value: 375, desc: 'Eyes of Argus glowing across iridescent holographic feathers.' },
    { id: 'l5', emoji: '👁️‍🗨️', name: 'The Void Eye', rarity: 'legendary', value: 420, desc: 'Sees simultaneously across all alternate branches of the multiverse.' },
    { id: 'l6', emoji: '💥', name: 'The Big Bang', rarity: 'legendary', value: 450, desc: 'T=0. Space, time, and matter erupting into existence.' },

    // MYTHICS (4)
    { id: 'm1', emoji: '✨', name: 'Celestial Divinity', rarity: 'mythic', value: 1100, desc: 'Pure unadulterated divine starlight woven into mortal form.' },
    { id: 'm2', emoji: '♾️', name: 'Eternal Ouroboros', rarity: 'mythic', value: 1350, desc: 'The infinite cycle of death, genesis, and eternal recurrence.' },
    { id: 'm3', emoji: '🖤', name: 'Singularity Black Hole', rarity: 'mythic', value: 1600, desc: 'An event horizon beyond which physics, light, and time collapse.' },
    { id: 'm4', emoji: '👑', name: 'Omnipresent Crown', rarity: 'mythic', value: 2000, desc: 'The final monarchic sigil granting absolute dominion over reality itself.' }
];

const PACK_CATALOG = [
    {
        id: 'pack_bronze',
        name: 'Starter Bronze Pack',
        tagline: 'Great for beginners!',
        cost: 15,
        cardsCount: 3,
        accentColor: '#b45309',
        borderGlow: 'hover:shadow-amber-700/50',
        badge: '🥉 Starter',
        description: 'Contains 3 Emojis. Mostly Commons with a solid chance for Uncommons and lucky Rares.',
        chances: {
            common: 0.70,
            uncommon: 0.24,
            rare: 0.05,
            epic: 0.009,
            legendary: 0.001,
            mythic: 0.000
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
        description: 'Contains 4 Emojis. Guaranteed at least 1 Uncommon or better! Boosted Rare rates.',
        chances: {
            common: 0.45,
            uncommon: 0.40,
            rare: 0.12,
            epic: 0.026,
            legendary: 0.004,
            mythic: 0.000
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
        description: 'Contains 5 Emojis. Guaranteed 1+ Rare! High chance for Epics & Legendary drops.',
        chances: {
            common: 0.25,
            uncommon: 0.45,
            rare: 0.22,
            epic: 0.065,
            legendary: 0.014,
            mythic: 0.001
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
        description: 'Contains 5 Emojis. Guaranteed 1+ Epic! Heavily boosted Legendary & Mythic odds.',
        chances: {
            common: 0.05,
            uncommon: 0.30,
            rare: 0.42,
            epic: 0.18,
            legendary: 0.045,
            mythic: 0.005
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
        description: 'Contains 6 Emojis! Guaranteed 1+ Legendary! Maximum chances for Godly Mythic treasures.',
        chances: {
            common: 0.00,
            uncommon: 0.10,
            rare: 0.40,
            epic: 0.35,
            legendary: 0.12,
            mythic: 0.03
        },
        guarantees: ['legendary']
    }
];

const ACHIEVEMENTS = [
    { id: 'first_open', title: 'First Unboxing', desc: 'Open your very first emoji pack', reward: 25, condition: (state) => state.stats.packsOpened >= 1 },
    { id: 'pack_10', title: 'Pack Addict', desc: 'Open 10 total packs', reward: 80, condition: (state) => state.stats.packsOpened >= 10 },
    { id: 'pack_50', title: 'High Roller', desc: 'Open 50 total packs', reward: 400, condition: (state) => state.stats.packsOpened >= 50 },
    { 
        id: 'first_rare', 
        title: 'Rare Discovery', 
        desc: 'Find your first Rare emoji', 
        reward: 30, 
        condition: (state) => {
            const highTiers = ['rare', 'epic', 'legendary', 'mythic'];
            return state.inventory.some(i => {
                const e = EMOJI_DATABASE.find(x => x.id === i.id);
                return (e && highTiers.includes(e.rarity)) || highTiers.includes(i.rarity);
            });
        } 
    },
    { 
        id: 'first_epic', 
        title: 'Epic Collector', 
        desc: 'Unearth an Epic rarity emoji', 
        reward: 75, 
        condition: (state) => {
            const highTiers = ['epic', 'legendary', 'mythic'];
            return state.inventory.some(i => {
                const e = EMOJI_DATABASE.find(x => x.id === i.id);
                return (e && highTiers.includes(e.rarity)) || highTiers.includes(i.rarity);
            });
        } 
    },
    { 
        id: 'first_legendary', 
        title: 'Golden God', 
        desc: 'Pull a Legendary emoji!', 
        reward: 200, 
        condition: (state) => {
            const highTiers = ['legendary', 'mythic'];
            return state.inventory.some(i => {
                const e = EMOJI_DATABASE.find(x => x.id === i.id);
                return (e && highTiers.includes(e.rarity)) || highTiers.includes(i.rarity);
            });
        } 
    },
    { 
        id: 'first_mythic', 
        title: 'Divine Multiverse', 
        desc: 'Pull a legendary Mythic emoji!', 
        reward: 750, 
        condition: (state) => {
            return state.inventory.some(i => {
                const e = EMOJI_DATABASE.find(x => x.id === i.id);
                return (e && e.rarity === 'mythic') || i.rarity === 'mythic';
            });
        } 
    },
    { id: 'unique_25', title: 'Quarter Index', desc: 'Discover 25 unique emojis', reward: 150, condition: (state) => new Set(state.inventory.map(i => i.id)).size >= 25 },
    { id: 'unique_50', title: 'Halfway Master', desc: 'Discover 50 unique emojis', reward: 500, condition: (state) => new Set(state.inventory.map(i => i.id)).size >= 50 },
    { id: 'millionaire', title: 'Empire Builder', desc: 'Amass $1,000 cash in bank', reward: 300, condition: (state) => state.money >= 1000 },
    { id: 'first_foil', title: 'Shiny Hunter', desc: 'Discover a Holo, Gold or Glitch foil edition', reward: 50, condition: (state) => state.inventory.some(i => i.foil && i.foil !== 'standard') },
    { id: 'view_3d', title: '3D Explorer', desc: 'Inspect an emoji in the interactive 3D Viewer', reward: 20, condition: (state) => state.stats.inspected3D >= 1 }
];

window.RARITY_CONFIG = RARITY_CONFIG;
window.FOIL_CONFIG = FOIL_CONFIG;
window.EMOJI_DATABASE = EMOJI_DATABASE;
window.PACK_CATALOG = PACK_CATALOG;
window.ACHIEVEMENTS = ACHIEVEMENTS;
