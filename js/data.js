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
    }
};

const FOIL_CONFIG = {
    standard: { name: 'Standard', multiplier: 1.0, chance: 0.82, glow: '' },
    holo: { name: 'Holo Foil', multiplier: 1.6, chance: 0.12, glow: 'ring-2 ring-cyan-400 shadow-cyan-500/50' },
    gold: { name: 'Golden Edition', multiplier: 2.5, chance: 0.05, glow: 'ring-2 ring-amber-400 shadow-amber-500/60' },
    glitch: { name: 'Prismatic Glitch', multiplier: 5.0, chance: 0.01, glow: 'ring-2 ring-pink-500 shadow-pink-500/80 animate-pulse' }
};

// EXACTLY 100 UNIQUE EMOJIS:
// 25 Commons + 25 Uncommons + 20 Rares + 15 Epics + 10 Legendaries + 4 Mythics + 1 God = 100 TOTAL
const EMOJI_DATABASE = [
    // --- 25 COMMONS ---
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
    { id: 'c16', emoji: '🍌', name: 'Ripe Banana', rarity: 'common', value: 3, desc: 'High potassium curve with easy peel packaging.' },
    { id: 'c17', emoji: '🏀', name: 'Basketball', rarity: 'common', value: 4, desc: 'Bouncing rhythmically on smooth asphalt.' },
    { id: 'c18', emoji: '🍉', name: 'Watermelon', rarity: 'common', value: 3, desc: 'Cool summer hydration packed with black seeds.' },
    { id: 'c19', emoji: '🍓', name: 'Sweet Berry', rarity: 'common', value: 4, desc: 'Sun-ripened red goodness covered in tiny seeds.' },
    { id: 'c20', emoji: '🐥', name: 'Baby Chick', rarity: 'common', value: 4, desc: 'Yellow fluff freshly hatched in the morning coop.' },
    { id: 'c21', emoji: '🧀', name: 'Swiss Cheese', rarity: 'common', value: 3, desc: 'Aged wedge with unmistakable holey pockets.' },
    { id: 'c22', emoji: '🍦', name: 'Soft Ice Cream', rarity: 'common', value: 4, desc: 'Swirled dairy soft-serve perched on a wafer cone.' },
    { id: 'c23', emoji: '🍪', name: 'Choc Chip Cookie', rarity: 'common', value: 4, desc: 'Still warm from the oven with gooey chocolate morsels.' },
    { id: 'c24', emoji: '🐼', name: 'Lazy Panda', rarity: 'common', value: 5, desc: 'Chewing sweet bamboo without a single care in the world.' },
    { id: 'c25', emoji: '🥕', name: 'Garden Carrot', rarity: 'common', value: 3, desc: 'Crunchy orange root straight from moist garden soil.' },

    // --- 25 UNCOMMONS ---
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
    { id: 'u16', emoji: '🐬', name: 'Ocean Dolphin', rarity: 'uncommon', value: 16, desc: 'Leaping through cresting waves with acrobatic grace.' },
    { id: 'u17', emoji: '🚁', name: 'Rescue Chopper', rarity: 'uncommon', value: 17, desc: 'Twin rotors spinning with aerodynamic precision.' },
    { id: 'u18', emoji: '🏎️', name: 'Formula Racer', rarity: 'uncommon', value: 18, desc: 'Downforce aerodynamics cornering at 200 mph.' },
    { id: 'u19', emoji: '💎', name: 'Polished Gem', rarity: 'uncommon', value: 19, desc: 'Cut with 58 facets to maximize internal refraction.' },
    { id: 'u20', emoji: '🎳', name: 'Strike Bowling', rarity: 'uncommon', value: 13, desc: 'Polished urethane ball smashing ten wooden pins.' },
    { id: 'u21', emoji: '🎯', name: 'Bulls Eye', rarity: 'uncommon', value: 15, desc: 'Steel tip arrow dead center in the red ring.' },
    { id: 'u22', emoji: '🏹', name: 'Hunters Bow', rarity: 'uncommon', value: 16, desc: 'Yew wood flexed under high tension bowstring.' },
    { id: 'u23', emoji: '⛵', name: 'Sea Sailboat', rarity: 'uncommon', value: 15, desc: 'Catching the coastal trade winds under full canvas.' },
    { id: 'u24', emoji: '🧲', name: 'Neodymium Magnet', rarity: 'uncommon', value: 14, desc: 'Invisible magnetic flux pulling ferrous metals.' },
    { id: 'u25', emoji: '🥊', name: 'Boxing Glove', rarity: 'uncommon', value: 14, desc: 'Heavy leather stitched for knockout combinations.' },

    // --- 20 RARES ---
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
    { id: 'r15', emoji: '🦂', name: 'Desert Scorpion', rarity: 'rare', value: 38, desc: 'Chitinous armor armed with lethal venomous stinger.' },
    { id: 'r16', emoji: '🦅', name: 'Sky Gryphon', rarity: 'rare', value: 44, desc: 'Razor talons diving at terminal velocity from the peaks.' },
    { id: 'r17', emoji: '⚓', name: 'Leviathans Anchor', rarity: 'rare', value: 36, desc: 'Encrusted with barnacles from the Marianas floor.' },
    { id: 'r18', emoji: '🧪', name: 'Alchemical Elixir', rarity: 'rare', value: 39, desc: 'Bubbling phosphor that transmutes lead into gold.' },
    { id: 'r19', emoji: '🪓', name: 'Berserker Battleaxe', rarity: 'rare', value: 41, desc: 'Double-bitted steel that split northern shields.' },
    { id: 'r20', emoji: '🧭', name: 'Cosmic Compass', rarity: 'rare', value: 43, desc: 'Its enchanted needle points directly toward destiny.' },

    // --- 15 EPICS ---
    { id: 'e1', emoji: '🧙‍♂️', name: 'Grand Archmage', rarity: 'epic', value: 110, desc: 'Master of arcane geometry and chronomantic paradoxes.' },
    { id: 'e2', emoji: '🌌', name: 'Spiral Galaxy', rarity: 'epic', value: 125, desc: 'Trillions of stellar nurseries swirling in cosmic harmony.' },
    { id: 'e3', emoji: '🔥', name: 'Solar Phoenix', rarity: 'epic', value: 130, desc: 'Reborn from incandescent embers every ten thousand years.' },
    { id: 'e4', emoji: '🔱', name: 'Ocean Trident', rarity: 'epic', value: 115, desc: 'Commands tides, rogue waves, and oceanic vortexes.' },
    { id: 'e5', emoji: '🛡️', name: 'Aegis Shield', rarity: 'epic', value: 105, desc: 'Impenetrable barrier imbued with gorgon petrification.' },
    { id: 'e6', emoji: '🌠', name: 'Shooting Star', rarity: 'epic', value: 120, desc: 'A burning comet fragment carrying millions of wishes.' },
    { id: 'e7', emoji: '🧛', name: 'Vampire Lord', rarity: 'epic', value: 115, desc: 'Immortal sovereign cloaked in midnight velvet.' },
    { id: 'e8', emoji: '⏳', name: 'Hourglass of Aeons', rarity: 'epic', value: 125, desc: 'Golden sands flowing backward through shattered timelines.' },
    { id: 'e9', emoji: '☄️', name: 'Doomsday Comet', rarity: 'epic', value: 135, desc: 'Trailing frozen cyan methane across deep interstellar void.' },
    { id: 'e10', emoji: '💎', name: 'Heart of the Mountain', rarity: 'epic', value: 140, desc: 'Flawless 5,000-carat blue diamond resonating with pure frequency.' },
    { id: 'e11', emoji: '🧝‍♀️', name: 'Astral Elf Priestess', rarity: 'epic', value: 120, desc: 'Weaving starlight threads into divine protective wards.' },
    { id: 'e12', emoji: '🐺', name: 'Fenrir Direwolf', rarity: 'epic', value: 125, desc: 'Fabled frost beast prophesied to swallow the northern sun.' },
    { id: 'e13', emoji: '🪞', name: 'Mirror of Souls', rarity: 'epic', value: 110, desc: 'Shows true karmic form across past and future incarnations.' },
    { id: 'e14', emoji: '⛩️', name: 'Shrine of the Kami', rarity: 'epic', value: 115, desc: 'Sacred scarlet portal bridging mortal soil and spirit realm.' },
    { id: 'e15', emoji: '🪽', name: 'Seraphim Wings', rarity: 'epic', value: 130, desc: 'Six incandescent wings vibrating with heavenly harmony.' },

    // --- 10 LEGENDARIES ---
    { id: 'l1', emoji: '🐲', name: 'Imperial Wyrm', rarity: 'legendary', value: 350, desc: 'Ancient serpent god whose breath births mountain ranges.' },
    { id: 'l2', emoji: '🌟', name: 'Supernova Spark', rarity: 'legendary', value: 380, desc: 'The explosive flash that synthesizes all heavy elements in the universe.' },
    { id: 'l3', emoji: '💫', name: 'Hyperdrive Warp', rarity: 'legendary', value: 360, desc: 'Bends space-time into a singular point of instantaneous travel.' },
    { id: 'l4', emoji: '🦚', name: 'Prismatic Sovereign', rarity: 'legendary', value: 375, desc: 'Eyes of Argus glowing across iridescent holographic feathers.' },
    { id: 'l5', emoji: '💥', name: 'The Big Bang', rarity: 'legendary', value: 450, desc: 'T=0. Space, time, and matter erupting into existence.' },
    { id: 'l6', emoji: '⚡', name: 'Zeus Thunderforge', rarity: 'legendary', value: 400, desc: 'Master lightning bolts forged by Cyclopes deep beneath Olympus.' },
    { id: 'l7', emoji: '🕊️', name: 'Genesis Dove', rarity: 'legendary', value: 370, desc: 'Bore the olive branch of cosmic peace over primeval floods.' },
    { id: 'l8', emoji: '🔮', name: 'Chronos Orb', rarity: 'legendary', value: 410, desc: 'Contains the past, present, and future in a single crystalline shell.' },
    { id: 'l9', emoji: '☀️', name: 'Helios Chariot', rarity: 'legendary', value: 420, desc: 'Golden solar carriage pulling the day star across the heavens.' },
    { id: 'l10', emoji: '🌌', name: 'Singularity Vortex', rarity: 'legendary', value: 440, desc: 'Infinite density twisting the cosmic fabric beyond return.' },

    // --- 4 MYTHICS ---
    { id: 'm1', emoji: '✨', name: 'Celestial Divinity', rarity: 'mythic', value: 1100, desc: 'Pure unadulterated divine starlight woven into mortal form.' },
    { id: 'm2', emoji: '♾️', name: 'Eternal Ouroboros', rarity: 'mythic', value: 1350, desc: 'The infinite cycle of death, genesis, and eternal recurrence.' },
    { id: 'm3', emoji: '🖤', name: 'Singularity Black Hole', rarity: 'mythic', value: 1600, desc: 'An event horizon beyond which physics, light, and time collapse.' },
    { id: 'm4', emoji: '👑', name: 'Omnipresent Crown', rarity: 'mythic', value: 2000, desc: 'The final monarchic sigil granting absolute dominion over reality itself.' },

    // --- 1 GOD CLASS (0.000001% DROP RATE!) ---
    { id: 'g1', emoji: '👁️', name: 'THE PRIMORDIAL GOD', rarity: 'god', value: 100000, desc: 'The Alpha and Omega. Beyond time, space, and reality. The rarest entity in existence (0.000001% chance).' }
];

// Pack Configurations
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
        description: 'Contains 4 Emojis. Guaranteed at least 1 Uncommon or better! Boosted Rare rates.',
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
        description: 'Contains 5 Emojis. Guaranteed 1+ Rare! High chance for Epics & Legendary drops.',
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
        description: 'Contains 5 Emojis. Guaranteed 1+ Epic! Heavily boosted Legendary & Mythic odds.',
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
        description: 'Contains 6 Emojis! Guaranteed 1+ Legendary! Maximum chances for Godly Mythic treasures.',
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

// Helper to calculate exact drop percentages for any emoji
function calculateEmojiDropChance(emojiId) {
    const emoji = EMOJI_DATABASE.find(e => e.id === emojiId);
    if (!emoji) return { bronze: 0, silver: 0, gold: 0, diamond: 0, cosmic: 0 };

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
        // Chance per card = tierChance / count in tier * 100%
        result[key] = (tierChance / rarityCount) * 100;
    });

    return result;
}

// EXACTLY 100 ACHIEVEMENTS
function generate100Achievements() {
    const list = [];
    const getRarity = (item) => item.rarity || EMOJI_DATABASE.find(e => e.id === item.id)?.rarity;
    const countUnique = (state) => new Set(state.inventory.map(i => i.id)).size;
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

    // 13-25: Unique Emoji Discoveries (13)
    const uniqueTiers = [1, 5, 10, 15, 20, 25, 35, 50, 65, 75, 85, 95, 100];
    uniqueTiers.forEach((num, idx) => {
        list.push({
            id: `ach_unique_${num}`,
            title: num === 100 ? 'Ultimate Completionist' : `Index Curator ${idx + 1}`,
            desc: `Discover ${num} unique emojis in your collection`,
            reward: num === 100 ? 5000 : 30 + num * 8,
            condition: (s) => countUnique(s) >= num
        });
    });

    // 26-38: Wealth & Money Milestones (13)
    const cashTiers = [150, 300, 500, 1000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];
    cashTiers.forEach((amt, idx) => {
        list.push({
            id: `ach_cash_${amt}`,
            title: amt >= 1000000 ? 'Emoji Billionaire' : `Tycoon Rank ${idx + 1}`,
            desc: `Amass $${amt.toLocaleString()} in your cash balance`,
            reward: Math.max(50, Math.floor(amt * 0.1)),
            condition: (s) => s.money >= amt
        });
    });

    // 39-50: Quick Cash Taps (12)
    const tapTiers = [1, 5, 15, 25, 50, 75, 100, 150, 200, 300, 400, 500];
    tapTiers.forEach((num, idx) => {
        list.push({
            id: `ach_tap_${num}`,
            title: `Speed Clicker ${idx + 1}`,
            desc: `Tap for Cash ${num} times`,
            reward: 15 + num * 3,
            condition: (s) => (s.stats.tapsDone || 0) >= num
        });
    });

    // 51-60: Selling Duplicates (10)
    const dupTiers = [1, 5, 10, 20, 35, 50, 75, 100, 150, 200];
    dupTiers.forEach((num, idx) => {
        list.push({
            id: `ach_dup_${num}`,
            title: `Recycle Tycoon ${idx + 1}`,
            desc: `Sell ${num} duplicate emojis for cash`,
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
            desc: `Inspect emojis in the 3D Viewer ${num} times`,
            reward: 20 + num * 4,
            condition: (s) => (s.stats.inspected3D || 0) >= num
        });
    });

    // 71-84: Rarity Firsts & Tier Completions (14)
    list.push({ id: 'ach_r_c1', title: 'First Common', desc: 'Find your first Common emoji', reward: 15, condition: (s) => hasRarity(s, ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_c10', title: 'Common Novice', desc: 'Own at least 10 Common emojis', reward: 35, condition: (s) => countInRarity(s, 'common') >= 10 });
    list.push({ id: 'ach_r_call', title: 'Common Master', desc: 'Collect all 25 Common emojis', reward: 120, condition: (s) => countInRarity(s, 'common') >= 25 });

    list.push({ id: 'ach_r_u1', title: 'Uncommon Spark', desc: 'Find your first Uncommon emoji', reward: 25, condition: (s) => hasRarity(s, ['uncommon', 'rare', 'epic', 'legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_u10', title: 'Uncommon Adept', desc: 'Own at least 10 Uncommon emojis', reward: 60, condition: (s) => countInRarity(s, 'uncommon') >= 10 });
    list.push({ id: 'ach_r_uall', title: 'Uncommon Master', desc: 'Collect all 25 Uncommon emojis', reward: 200, condition: (s) => countInRarity(s, 'uncommon') >= 25 });

    list.push({ id: 'ach_r_r1', title: 'Rare Discoverer', desc: 'Find your first Rare emoji', reward: 40, condition: (s) => hasRarity(s, ['rare', 'epic', 'legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_r10', title: 'Rare Connoisseur', desc: 'Own at least 10 Rare emojis', reward: 100, condition: (s) => countInRarity(s, 'rare') >= 10 });
    list.push({ id: 'ach_r_rall', title: 'Rare Master', desc: 'Collect all 20 Rare emojis', reward: 350, condition: (s) => countInRarity(s, 'rare') >= 20 });

    list.push({ id: 'ach_r_e1', title: 'Epic Awakening', desc: 'Find your first Epic emoji', reward: 80, condition: (s) => hasRarity(s, ['epic', 'legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_eall', title: 'Epic Master', desc: 'Collect all 15 Epic emojis', reward: 600, condition: (s) => countInRarity(s, 'epic') >= 15 });

    list.push({ id: 'ach_r_l1', title: 'Golden God Pull', desc: 'Find your first Legendary emoji!', reward: 250, condition: (s) => hasRarity(s, ['legendary', 'mythic', 'god']) });
    list.push({ id: 'ach_r_lall', title: 'Legendary Master', desc: 'Collect all 10 Legendary emojis', reward: 1200, condition: (s) => countInRarity(s, 'legendary') >= 10 });

    list.push({ id: 'ach_r_m1', title: 'Mythic Multiverse', desc: 'Find your first Mythic emoji!', reward: 800, condition: (s) => hasRarity(s, ['mythic', 'god']) });

    // 85: THE GOD EMOJI PULL!
    list.push({
        id: 'ach_r_god',
        title: '🌟 TOUCHED BY GOD 🌟',
        desc: 'Pull THE PRIMORDIAL GOD (0.000001% chance)!',
        reward: 50000,
        condition: (s) => hasRarity(s, ['god'])
    });

    // 86-93: Foils & Special Editions (8)
    list.push({ id: 'ach_foil_holo', title: 'Shiny Sparkle', desc: 'Pull your first Holo Foil emoji', reward: 50, condition: (s) => s.inventory.some(i => i.foil === 'holo') });
    list.push({ id: 'ach_foil_gold', title: 'Midas Touch', desc: 'Pull your first Golden Edition emoji', reward: 100, condition: (s) => s.inventory.some(i => i.foil === 'gold') });
    list.push({ id: 'ach_foil_glitch', title: 'Reality Glitch', desc: 'Pull your first Prismatic Glitch emoji (1% foil chance)', reward: 300, condition: (s) => s.inventory.some(i => i.foil === 'glitch') });
    list.push({ id: 'ach_foil_3holo', title: 'Holo Enthusiast', desc: 'Own 3 or more Holo Foil emojis', reward: 100, condition: (s) => s.inventory.filter(i => i.foil === 'holo').length >= 3 });
    list.push({ id: 'ach_foil_5holo', title: 'Holo Collector', desc: 'Own 5 or more Holo Foil emojis', reward: 180, condition: (s) => s.inventory.filter(i => i.foil === 'holo').length >= 5 });
    list.push({ id: 'ach_foil_3gold', title: 'Golden Hoard', desc: 'Own 3 or more Golden Edition emojis', reward: 250, condition: (s) => s.inventory.filter(i => i.foil === 'gold').length >= 3 });
    list.push({ id: 'ach_foil_all_tiers', title: 'Foil Royalty', desc: 'Own at least one of every foil tier (Holo, Gold, Glitch)', reward: 500, condition: (s) => s.inventory.some(i => i.foil === 'holo') && s.inventory.some(i => i.foil === 'gold') && s.inventory.some(i => i.foil === 'glitch') });
    list.push({ id: 'ach_foil_rare_holo', title: 'Rare Hologram', desc: 'Own a Rare or higher emoji in Holo, Gold or Glitch foil', reward: 150, condition: (s) => s.inventory.some(i => i.foil !== 'standard' && ['rare', 'epic', 'legendary', 'mythic', 'god'].includes(getRarity(i))) });

    // 94-100: Grand Milestones & Special Feats (7)
    list.push({ id: 'ach_earn_5k', title: 'Total Revenue $5,000', desc: 'Earn a lifetime total of $5,000 cash', reward: 250, condition: (s) => (s.stats.totalEarned || 0) >= 5000 });
    list.push({ id: 'ach_earn_25k', title: 'Total Revenue $25,000', desc: 'Earn a lifetime total of $25,000 cash', reward: 1000, condition: (s) => (s.stats.totalEarned || 0) >= 25000 });
    list.push({ id: 'ach_earn_100k', title: 'Total Revenue $100,000', desc: 'Earn a lifetime total of $100,000 cash', reward: 5000, condition: (s) => (s.stats.totalEarned || 0) >= 100000 });
    list.push({ id: 'ach_mythic_all', title: 'Pantheon of Mythics', desc: 'Collect all 4 Mythic tier emojis', reward: 3000, condition: (s) => countInRarity(s, 'mythic') >= 4 });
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
    list.push({ id: 'ach_vault_god_ruler', title: 'DIVINE VAULT RULER', desc: 'Own 95+ emojis and have over $100,000 in cash', reward: 25000, condition: (s) => countUnique(s) >= 95 && s.money >= 100000 });

    return list;
}

const ACHIEVEMENTS = generate100Achievements();

window.RARITY_CONFIG = RARITY_CONFIG;
window.FOIL_CONFIG = FOIL_CONFIG;
window.EMOJI_DATABASE = EMOJI_DATABASE;
window.PACK_CATALOG = PACK_CATALOG;
window.ACHIEVEMENTS = ACHIEVEMENTS;
window.calculateEmojiDropChance = calculateEmojiDropChance;
