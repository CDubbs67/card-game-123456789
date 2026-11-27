// Core Game Engine for Emoji Gacha 3D
class EmojiGame {
    constructor() {
        this.STORAGE_KEY = 'emoji_vault_save_v1';
        this.state = this.loadState();

        this.currentPackOpening = null; // cards, currentPack, revealedCount
        this.currentFilterRarity = 'all';
        this.searchQuery = '';
        this.currentViewMode = 'all'; // 'all' | 'owned' | 'missing'

        this.viewer3D = null;
        this.currentInspectedIndex = -1; // index within unlocked list
        this.unlockedList = [];

        this.initDOM();
        this.init3D();
        this.bindEvents();
        this.checkAchievements();
        this.checkGameCompletion();
        this.renderAll();
        this.startEventWatcher();

        // Auto-save every 10 seconds
        setInterval(() => this.saveState(), 10000);
    }

    getDefaultState() {
        return {
            money: 100,
            inventory: [], // [{ id, foil, count, firstObtained }]
            stats: {
                packsOpened: 0,
                totalEarned: 100,
                duplicatesSold: 0,
                inspected3D: 0,
                tapsDone: 0
            },
            unlockedAchievements: [],
            lastCarePackageTime: 0
        };
    }

    loadState() {
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                return Object.assign(this.getDefaultState(), parsed);
            }
        } catch (e) {
            console.error('Failed to load save state', e);
        }
        return this.getDefaultState();
    }

    saveState() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state));
        } catch (e) {
            console.error('Failed to save state', e);
        }
    }

    resetSave() {
        if (confirm('Are you sure you want to reset all game data and start fresh with $100?')) {
            localStorage.removeItem(this.STORAGE_KEY);
            this.state = this.getDefaultState();
            this.renderAll();
            this.showToast('Game progress has been reset!', 'info');
        }
    }

    initDOM() {
        // Cached elements
        this.dom = {
            moneyDisplay: document.getElementById('money-display'),
            moneyDisplayHeader: document.getElementById('money-display-header'),
            packsGrid: document.getElementById('packs-grid'),
            indexGrid: document.getElementById('index-grid'),
            statsOverview: document.getElementById('stats-overview'),
            packOpeningModal: document.getElementById('pack-opening-modal'),
            packOpeningStage: document.getElementById('pack-opening-stage'),
            packOpeningSummary: document.getElementById('pack-opening-summary'),
            viewer3DModal: document.getElementById('viewer-3d-modal'),
            threeContainer: document.getElementById('three-canvas-container'),
            achievementsModal: document.getElementById('achievements-modal'),
            achievementsList: document.getElementById('achievements-list'),
            achievementsBadge: document.getElementById('achievements-badge'),
            toastContainer: document.getElementById('toast-container'),
            sellDuplicatesBtn: document.getElementById('sell-duplicates-btn'),
            searchInput: document.getElementById('search-input'),
            rarityFilterBtns: document.querySelectorAll('.filter-rarity-btn'),
            viewModeBtns: document.querySelectorAll('.view-mode-btn')
        };
    }

    init3D() {
        if (this.dom.threeContainer && window.Emoji3DViewer) {
            this.viewer3D = new window.Emoji3DViewer();
            this.viewer3D.init(this.dom.threeContainer);
        }
    }

    bindEvents() {
        // Sell duplicates
        if (this.dom.sellDuplicatesBtn) {
            this.dom.sellDuplicatesBtn.addEventListener('click', () => this.sellAllDuplicates());
        }

        // Search input
        if (this.dom.searchInput) {
            this.dom.searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.toLowerCase().trim();
                this.renderIndex();
            });
        }

        // Rarity filters
        this.dom.rarityFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.dom.rarityFilterBtns.forEach(b => b.classList.remove('active', 'bg-blue-600', 'text-white'));
                btn.classList.add('active', 'bg-blue-600', 'text-white');
                this.currentFilterRarity = btn.dataset.rarity;
                this.renderIndex();
            });
        });

        // View mode tabs (All / Owned / Missing)
        this.dom.viewModeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.dom.viewModeBtns.forEach(b => b.classList.remove('active', 'border-b-2', 'border-blue-500', 'text-blue-400'));
                btn.classList.add('active', 'border-b-2', 'border-blue-500', 'text-blue-400');
                this.currentViewMode = btn.dataset.mode;
                this.renderIndex();
            });
        });

        // 3D Viewer controls
        document.getElementById('close-3d-btn')?.addEventListener('click', () => this.close3DViewer());
        this.dom.viewer3DModal?.addEventListener('click', (e) => {
            if (e.target === this.dom.viewer3DModal) this.close3DViewer();
        });
        document.getElementById('prev-3d-btn')?.addEventListener('click', () => this.navigate3D(-1));
        document.getElementById('next-3d-btn')?.addEventListener('click', () => this.navigate3D(1));

        // Global keyboard shortcuts
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.close3DViewer();
                this.closeAchievements();
                this.closeOddsModal();
                if (this.currentPackOpening && this.currentPackOpening.revealedCount === this.currentPackOpening.cards.length) {
                    this.closePackModal();
                }
            } else if (!this.dom.viewer3DModal?.classList.contains('hidden')) {
                if (e.key === 'ArrowLeft') this.navigate3D(-1);
                if (e.key === 'ArrowRight') this.navigate3D(1);
            }
        });
        document.getElementById('auto-rotate-3d-btn')?.addEventListener('click', (e) => {
            const active = this.viewer3D.toggleAutoRotate();
            e.currentTarget.classList.toggle('bg-blue-600', active);
        });
        document.getElementById('reset-cam-3d-btn')?.addEventListener('click', () => {
            this.viewer3D.resetView();
        });

        // Model Type buttons
        document.querySelectorAll('.model-type-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.model-type-btn').forEach(b => b.classList.remove('bg-blue-600', 'text-white'));
                btn.classList.add('bg-blue-600', 'text-white');
                this.viewer3D.setModelType(btn.dataset.type);
            });
        });

        // Lighting preset buttons
        document.querySelectorAll('.env-preset-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.env-preset-btn').forEach(b => b.classList.remove('border-blue-400', 'text-blue-400'));
                btn.classList.add('border-blue-400', 'text-blue-400');
                this.viewer3D.applyEnvironmentPreset(btn.dataset.env);
            });
        });

        // Mute button
        document.getElementById('mute-toggle-btn')?.addEventListener('click', (e) => {
            const muted = window.soundManager.toggleMute();
            e.currentTarget.innerHTML = muted ? '🔇 Muted' : '🔊 Sound';
            e.currentTarget.classList.toggle('text-rose-400', muted);
        });

        // Achievements modal
        document.getElementById('open-achievements-btn')?.addEventListener('click', () => this.openAchievements());
        document.getElementById('close-achievements-btn')?.addEventListener('click', () => this.closeAchievements());

        // Odds & Percentages modal
        document.getElementById('open-odds-btn')?.addEventListener('click', () => this.openOddsModal());
        document.getElementById('close-odds-btn')?.addEventListener('click', () => this.closeOddsModal());
        document.getElementById('odds-search-input')?.addEventListener('input', (e) => {
            this.renderOddsTable(e.target.value);
        });

        // Reset game button
        document.getElementById('reset-game-btn')?.addEventListener('click', () => this.resetSave());

        // Navigation links (smooth scroll / switch view)
        document.querySelectorAll('[data-nav-target]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.getElementById(link.dataset.navTarget);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    isGodEventActive() {
        const now = new Date();
        const is245Daily = (now.getHours() === 14 && now.getMinutes() === 45);
        const isManualAdmin = (this.manualGodEventEndTime && Date.now() < this.manualGodEventEndTime);
        return Boolean(is245Daily || isManualAdmin);
    }

    getGodEventSecondsRemaining() {
        if (this.manualGodEventEndTime && Date.now() < this.manualGodEventEndTime) {
            return Math.max(0, Math.ceil((this.manualGodEventEndTime - Date.now()) / 1000));
        }
        const now = new Date();
        if (now.getHours() === 14 && now.getMinutes() === 45) {
            return 60 - now.getSeconds();
        }
        return 0;
    }

    triggerAdminGodEvent(durationSeconds = 60) {
        this.manualGodEventEndTime = Date.now() + durationSeconds * 1000;
        this.godEventNotified = false; // ensure immediate fanfare & confetti
        if (window.soundManager && window.soundManager.playGodFanfare) {
            window.soundManager.playGodFanfare();
        }
        this.triggerGodEventConfetti();
        this.showToast('⚡ [ADMIN] God Event summoned for 60 seconds! All pack cards are GOD cards! ⚡', 'god');
    }

    startEventWatcher() {
        this.godEventNotified = false;
        this.godConfettiInterval = null;

        setInterval(() => {
            const active = this.isGodEventActive();
            const bannerEl = document.getElementById('god-event-banner');

            if (active) {
                const secondsLeft = this.getGodEventSecondsRemaining();
                if (!this.godEventNotified) {
                    this.godEventNotified = true;
                    if (window.soundManager && window.soundManager.playGodFanfare) {
                        window.soundManager.playGodFanfare();
                    }
                    this.triggerGodEventConfetti();
                    this.showToast('⚡ GOD EVENT ACTIVE! Every card pulled is the GOD CARD! ⚡', 'god');
                }

                if (bannerEl) {
                    bannerEl.classList.remove('hidden');
                    const timerEl = document.getElementById('god-event-timer');
                    if (timerEl) timerEl.textContent = `${secondsLeft}s`;
                }

                // Periodic burst of confetti every 3 seconds during the event
                if (!this.godConfettiInterval) {
                    this.godConfettiInterval = setInterval(() => {
                        if (this.isGodEventActive() && window.confetti) {
                            window.confetti({ particleCount: 60, spread: 100, origin: { y: 0.1 } });
                        }
                    }, 3000);
                }
            } else {
                if (this.godEventNotified) {
                    this.godEventNotified = false;
                    if (this.godConfettiInterval) {
                        clearInterval(this.godConfettiInterval);
                        this.godConfettiInterval = null;
                    }
                    this.showToast('⚡ The God Event has ended! Normal pack odds restored.', 'info');
                }
                if (bannerEl) {
                    bannerEl.classList.add('hidden');
                }
            }
        }, 500);
    }

    triggerGodEventConfetti() {
        if (!window.confetti) return;
        const duration = 12 * 1000;
        const end = Date.now() + duration;

        const frame = () => {
            window.confetti({
                particleCount: 5,
                angle: 60,
                spread: 60,
                origin: { x: 0, y: 0.15 },
                colors: ['#ffd700', '#ff007f', '#00ffff', '#a855f7']
            });
            window.confetti({
                particleCount: 5,
                angle: 120,
                spread: 60,
                origin: { x: 1, y: 0.15 },
                colors: ['#ffd700', '#ff007f', '#00ffff', '#a855f7']
            });

            if (Date.now() < end && this.isGodEventActive()) {
                requestAnimationFrame(frame);
            }
        };
        frame();
    }

    // --- Progression & Economy ---
    addMoney(amount) {
        this.state.money += amount;
        this.state.stats.totalEarned += amount;
        this.renderMoney();
        this.saveState();
        this.checkAchievements();
    }

    spendMoney(amount) {
        if (this.state.money >= amount) {
            this.state.money -= amount;
            this.renderMoney();
            this.saveState();
            return true;
        }
        return false;
    }

    // --- Pack Unboxing Engine ---
    buyPack(packId) {
        const pack = window.PACK_CATALOG.find(p => p.id === packId);
        if (!pack) return;

        if (this.state.money < pack.cost) {
            window.soundManager.playClick();
            this.showToast(`Not enough money! You need $${pack.cost}`, 'error');
            return;
        }

        window.soundManager.playCoin();
        this.spendMoney(pack.cost);
        this.state.stats.packsOpened++;

        // Roll cards
        const generatedCards = this.rollPackCards(pack);
        this.startPackOpeningFlow(pack, generatedCards);
        this.checkAchievements();
    }

    rollPackCards(pack) {
        const cards = [];
        const cardCount = pack.cardsCount;

        for (let i = 0; i < cardCount; i++) {
            // Check for 2:45 PM God Event OR regular 0.000001% God Class pull!
            if (this.isGodEventActive() || Math.random() < 0.00000001) {
                const god = window.EMOJI_DATABASE.find(e => e.rarity === 'god');
                if (god) {
                    // During God Event, give exciting special foils
                    const eventFoil = Math.random() < 0.4 ? 'glitch' : (Math.random() < 0.5 ? 'gold' : 'holo');
                    cards.push({
                        emojiData: god,
                        foil: this.isGodEventActive() ? eventFoil : 'glitch',
                        isRevealed: false,
                        isNew: !this.hasEmoji(god.id)
                    });
                    continue;
                }
            }

            let rarity = null;

            // Check guarantees for the last card
            if (i === cardCount - 1 && pack.guarantees.length > 0) {
                const guaranteedTier = pack.guarantees[0];
                rarity = this.rollRarityWithMinimum(pack.chances, guaranteedTier);
            } else {
                rarity = this.rollRarity(pack.chances);
            }

            // Pick random emoji from matching rarity
            const pool = window.EMOJI_DATABASE.filter(e => e.rarity === rarity);
            const chosen = pool[Math.floor(Math.random() * pool.length)];

            // Roll Foil
            const foil = this.rollFoil();

            cards.push({
                emojiData: chosen,
                foil: foil,
                isRevealed: false,
                isNew: !this.hasEmoji(chosen.id)
            });
        }

        return cards;
    }

    rollRarity(chances) {
        const rand = Math.random();
        let cumulative = 0;
        const tiers = ['mythic', 'legendary', 'epic', 'rare', 'uncommon', 'common'];

        for (const tier of tiers) {
            cumulative += (chances[tier] || 0);
            if (rand <= cumulative) {
                return tier;
            }
        }
        return 'common';
    }

    rollRarityWithMinimum(chances, minimumTier) {
        const order = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];
        const minIndex = order.indexOf(minimumTier);

        // Filter chances to only include minimumTier or higher
        let totalWeight = 0;
        const validTiers = {};
        for (let i = minIndex; i < order.length; i++) {
            const t = order[i];
            const weight = chances[t] || 0;
            validTiers[t] = weight;
            totalWeight += weight;
        }

        if (totalWeight <= 0) return minimumTier;

        const rand = Math.random() * totalWeight;
        let cumulative = 0;
        for (let i = order.length - 1; i >= minIndex; i--) {
            const t = order[i];
            cumulative += validTiers[t];
            if (rand <= cumulative) {
                return t;
            }
        }
        return minimumTier;
    }

    rollFoil() {
        const rand = Math.random();
        let cumulative = 0;
        const foils = ['glitch', 'gold', 'holo', 'standard'];
        for (const f of foils) {
            cumulative += window.FOIL_CONFIG[f].chance;
            if (rand <= cumulative) {
                return f;
            }
        }
        return 'standard';
    }

    startPackOpeningFlow(pack, cards) {
        this.currentPackOpening = {
            pack,
            cards,
            revealedCount: 0
        };

        const modal = this.dom.packOpeningModal;
        const stage = this.dom.packOpeningStage;
        const summary = this.dom.packOpeningSummary;

        modal.classList.remove('hidden');
        summary.classList.add('hidden');
        stage.innerHTML = '';

        // Render unopened pack wrapper
        const unopenedEl = document.createElement('div');
        unopenedEl.className = 'text-center flex flex-col items-center justify-center p-8';
        unopenedEl.innerHTML = `
            <div class="relative group cursor-pointer pack-wrapper-shake mb-6" id="unopened-pack-art">
                <div class="w-64 h-96 rounded-2xl bg-gradient-to-br ${this.getPackGradient(pack.id)} p-1 shadow-2xl border-4 border-amber-400/50 flex flex-col justify-between items-center relative overflow-hidden transition-all duration-300 transform group-hover:scale-105">
                    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent pointer-events-none"></div>
                    <div class="w-full text-center py-4 bg-black/40 backdrop-blur-sm border-b border-white/20">
                        <span class="text-xs uppercase tracking-widest text-amber-300 font-bold font-mono">${pack.badge}</span>
                        <h3 class="text-xl font-black text-white tracking-wide">${pack.name}</h3>
                    </div>
                    <div class="text-7xl animate-pulse">📦</div>
                    <div class="w-full text-center py-4 bg-black/60 backdrop-blur-sm border-t border-white/20">
                        <p class="text-xs text-slate-300 font-bold uppercase tracking-wider">${pack.cardsCount} COLLECTIBLE MONSTERS</p>
                        <span class="inline-block mt-2 px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-black text-sm rounded-full uppercase shadow-lg tracking-wider animate-bounce">
                            CLICK TO RIP OPEN!
                        </span>
                    </div>
                </div>
            </div>
            <p class="text-slate-400 text-sm">Click the pack or hit Enter to rip it open!</p>
        `;

        stage.appendChild(unopenedEl);

        const packArt = document.getElementById('unopened-pack-art');
        packArt.addEventListener('click', () => {
            window.soundManager.playPackRip();
            this.revealPackDeck(stage, cards);
        });
    }

    getPackGradient(packId) {
        if (packId === 'pack_cosmic') return 'from-pink-900 via-purple-900 to-indigo-950';
        if (packId === 'pack_diamond') return 'from-cyan-900 via-blue-900 to-slate-900';
        if (packId === 'pack_gold') return 'from-amber-800 via-yellow-700 to-slate-900';
        if (packId === 'pack_silver') return 'from-slate-600 via-slate-700 to-slate-900';
        return 'from-amber-950 via-stone-800 to-slate-900';
    }

    revealPackDeck(stage, cards) {
        stage.innerHTML = `
            <div class="w-full flex flex-col items-center">
                <div class="flex items-center justify-between w-full max-w-4xl px-4 mb-4">
                    <span class="text-slate-300 font-medium">Click each card to reveal:</span>
                    <button id="reveal-all-btn" class="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-bold shadow-md transition-all">
                        ⚡ Reveal All
                    </button>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 justify-center items-center w-full max-w-5xl px-4" id="cards-carousel"></div>
            </div>
        `;

        const carousel = document.getElementById('cards-carousel');
        document.getElementById('reveal-all-btn')?.addEventListener('click', () => this.revealAllCards());

        cards.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = 'perspective-1000 w-full aspect-[2.4/3.4] cursor-pointer';
            cardEl.id = `pack-card-${index}`;

            const rarityCfg = window.RARITY_CONFIG[card.emojiData.rarity];
            const foilCfg = window.FOIL_CONFIG[card.foil];
            const calcVal = Math.round(card.emojiData.value * foilCfg.multiplier);

            cardEl.innerHTML = `
                <div class="card-inner relative w-full h-full duration-500 transform-style-preserve-3d">
                    <!-- Face Down Back -->
                    <div class="card-face-back absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 border-2 border-slate-700 p-2 flex flex-col items-center justify-between shadow-xl backface-hidden hover:border-blue-400 transition-all hover:scale-105">
                        <div class="w-full flex justify-between items-center text-xs text-slate-500 font-mono">
                            <span>#${index + 1}</span>
                            <span>VAULT</span>
                        </div>
                        <div class="text-5xl opacity-40">✨</div>
                        <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-800/80 px-2 py-0.5 rounded">
                            CLICK TO FLIP
                        </div>
                    </div>

                    <!-- Face Up Front -->
                    <div class="card-face-front absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-b ${rarityCfg.bg} border-2 ${rarityCfg.border} p-3 flex flex-col justify-between shadow-2xl backface-hidden rotate-y-180 ${card.foil !== 'standard' ? foilCfg.glow : ''}">
                        <div class="flex justify-between items-center">
                            <span class="text-[11px] font-black uppercase tracking-wider ${rarityCfg.textColor}">${rarityCfg.name}</span>
                            ${card.isNew ? '<span class="px-1.5 py-0.5 bg-emerald-500 text-black text-[9px] font-black rounded-full animate-bounce">NEW!</span>' : ''}
                        </div>

                        <div class="my-auto text-center w-full px-1 flex flex-col items-center justify-center">
                            <img src="${card.emojiData.image}" class="h-20 max-w-[90px] mx-auto object-contain drop-shadow-lg transform transition-transform hover:scale-110">
                            <div class="text-xs sm:text-sm font-bold text-white mt-2 truncate w-full text-center" title="${card.emojiData.name}">${card.emojiData.name}</div>
                            ${card.foil !== 'standard' ? `<div class="text-[10px] font-bold text-cyan-300 mt-0.5 text-center">${foilCfg.name}</div>` : ''}
                        </div>

                        <div class="flex justify-between items-center pt-2 border-t border-white/10 text-xs">
                            <span class="text-amber-400 font-bold">$${calcVal}</span>
                            <button class="inspect-mini-btn text-[10px] bg-white/20 hover:bg-white/30 text-white px-2 py-0.5 rounded-full" data-index="${index}">
                                3D View
                            </button>
                        </div>
                    </div>
                </div>
            `;

            cardEl.addEventListener('click', (e) => {
                if (e.target.closest('.inspect-mini-btn')) {
                    e.stopPropagation();
                    this.open3DViewerByEmoji(card.emojiData, card.foil);
                    return;
                }
                this.revealCard(index);
            });

            carousel.appendChild(cardEl);
        });
    }

    revealCard(index) {
        const card = this.currentPackOpening.cards[index];
        if (card.isRevealed) return;

        card.isRevealed = true;
        this.currentPackOpening.revealedCount++;

        const cardEl = document.getElementById(`pack-card-${index}`);
        const inner = cardEl?.querySelector('.card-inner');
        if (inner) {
            inner.classList.add('rotate-y-180');
        }

        window.soundManager.playCardFlip();
        setTimeout(() => {
            window.soundManager.playReveal(card.emojiData.rarity);
        }, 150);

        // High rarity fireworks/confetti
        if (card.emojiData.rarity === 'legendary' || card.emojiData.rarity === 'mythic') {
            if (window.confetti) {
                window.confetti({
                    particleCount: 80,
                    spread: 80,
                    origin: { y: 0.6 }
                });
            }
        }

        // Add to player inventory
        this.addEmojiToInventory(card.emojiData, card.foil);
        this.checkGameCompletion();

        // If all cards revealed, show summary after a brief delay
        if (this.currentPackOpening.revealedCount === this.currentPackOpening.cards.length) {
            setTimeout(() => this.showPackSummary(), 800);
        }
    }

    revealAllCards() {
        this.currentPackOpening.cards.forEach((card, i) => {
            if (!card.isRevealed) {
                setTimeout(() => this.revealCard(i), i * 160);
            }
        });
    }

    showPackSummary() {
        const summary = this.dom.packOpeningSummary;
        const stage = this.dom.packOpeningStage;
        if (!summary) return;

        summary.classList.remove('hidden');

        let totalValue = 0;
        let newCount = 0;
        this.currentPackOpening.cards.forEach(c => {
            const fCfg = window.FOIL_CONFIG[c.foil];
            totalValue += Math.round(c.emojiData.value * fCfg.multiplier);
            if (c.isNew) newCount++;
        });

        summary.innerHTML = `
            <div class="mt-6 p-4 rounded-xl bg-slate-900/90 border border-slate-700 text-center max-w-lg mx-auto">
                <h4 class="text-xl font-black text-white mb-1">🎉 Pack Opened!</h4>
                <p class="text-slate-300 text-sm mb-3">Discovered <span class="text-emerald-400 font-bold">${newCount} new</span> monsters. Total Pack Value: <span class="text-amber-400 font-bold">$${totalValue}</span></p>
                <div class="flex flex-wrap gap-2 justify-center">
                    <button id="open-another-pack-btn" class="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-black font-black rounded-lg text-sm shadow-md transition-all">
                        Buy Another (${this.currentPackOpening.pack.name})
                    </button>
                    <button id="close-pack-modal-btn" class="px-5 py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg text-sm transition-all">
                        View in Index
                    </button>
                </div>
            </div>
        `;

        document.getElementById('open-another-pack-btn')?.addEventListener('click', () => {
            const packId = this.currentPackOpening.pack.id;
            this.buyPack(packId);
        });

        document.getElementById('close-pack-modal-btn')?.addEventListener('click', () => {
            this.closePackModal();
            const indexSection = document.getElementById('collection-index');
            indexSection?.scrollIntoView({ behavior: 'smooth' });
        });

        this.renderAll();
    }

    closePackModal() {
        this.dom.packOpeningModal?.classList.add('hidden');
        this.currentPackOpening = null;
    }

    addEmojiToInventory(emojiData, foil = 'standard') {
        const existing = this.state.inventory.find(item => item.id === emojiData.id && item.foil === foil);
        if (existing) {
            existing.count = (existing.count || 1) + 1;
        } else {
            this.state.inventory.push({
                id: emojiData.id,
                rarity: emojiData.rarity,
                foil: foil,
                count: 1,
                firstObtained: Date.now()
            });
        }
        this.saveState();
        this.checkAchievements();
    }

    hasEmoji(id) {
        return this.state.inventory.some(i => i.id === id);
    }

    getEmojiCount(id) {
        return this.state.inventory.reduce((sum, item) => item.id === id ? sum + item.count : sum, 0);
    }

    sellEmoji(id, foil = 'standard') {
        const itemIdx = this.state.inventory.findIndex(i => i.id === id && i.foil === foil);
        if (itemIdx === -1) return;

        const emojiData = window.EMOJI_DATABASE.find(e => e.id === id);
        if (!emojiData) return;

        const foilMultiplier = window.FOIL_CONFIG[foil]?.multiplier || 1.0;
        const sellValue = Math.round(emojiData.value * foilMultiplier);

        this.state.inventory[itemIdx].count--;
        if (this.state.inventory[itemIdx].count <= 0) {
            this.state.inventory.splice(itemIdx, 1);
        }

        this.addMoney(sellValue);
        window.soundManager.playCoin();
        this.showToast(`Sold 1x ${emojiData.name} for +$${sellValue}!`, 'success');
        this.renderAll();
    }

    sellAllDuplicates() {
        let totalCash = 0;
        let countSold = 0;

        // Group inventory by emoji ID to catch duplicates across foils and counts
        const foilRank = { glitch: 4, gold: 3, holo: 2, standard: 1 };
        const groups = {};

        this.state.inventory.forEach(item => {
            if (!groups[item.id]) groups[item.id] = [];
            groups[item.id].push(item);
        });

        const newInventory = [];

        Object.keys(groups).forEach(id => {
            const items = groups[id];
            const emojiData = window.EMOJI_DATABASE.find(e => e.id === id);
            const totalCopies = items.reduce((sum, it) => sum + (it.count || 1), 0);

            if (totalCopies <= 1) {
                // Keep the single owned item intact
                newInventory.push(...items);
                return;
            }

            // More than 1 copy owned! Sort so best foil comes first
            items.sort((a, b) => (foilRank[b.foil] || 1) - (foilRank[a.foil] || 1));

            // Keep exactly 1 copy of the best edition
            const bestItem = items[0];
            newInventory.push({ ...bestItem, count: 1 });

            // Sell all excess copies of this best item (if count > 1)
            if (bestItem.count > 1) {
                const soldBest = bestItem.count - 1;
                const foilMult = window.FOIL_CONFIG[bestItem.foil]?.multiplier || 1.0;
                const val = Math.round((emojiData?.value || 5) * foilMult * soldBest);
                totalCash += val;
                countSold += soldBest;
            }

            // Sell all other lower-tier foil copies entirely
            for (let i = 1; i < items.length; i++) {
                const other = items[i];
                const count = other.count || 1;
                const foilMult = window.FOIL_CONFIG[other.foil]?.multiplier || 1.0;
                const val = Math.round((emojiData?.value || 5) * foilMult * count);
                totalCash += val;
                countSold += count;
            }
        });

        this.state.inventory = newInventory;

        if (countSold > 0) {
            this.addMoney(totalCash);
            this.state.stats.duplicatesSold += countSold;
            window.soundManager.playCoin();
            if (window.confetti) {
                window.confetti({ particleCount: 50, spread: 60 });
            }
            this.showToast(`Sold ${countSold} duplicate monsters for +$${totalCash}!`, 'success');
            this.renderAll();
        } else {
            this.showToast('No duplicates to sell right now!', 'info');
        }
    }

    // --- 3D Viewer Integration ---
    open3DViewerByEmoji(emojiData, foil = 'standard') {
        if (!this.viewer3D) return;

        // Build list of all currently unlocked emojis for quick navigation
        const unlockedIds = [...new Set(this.state.inventory.map(i => i.id))];
        this.unlockedList = window.EMOJI_DATABASE.filter(e => unlockedIds.includes(e.id));
        this.currentInspectedIndex = this.unlockedList.findIndex(e => e.id === emojiData.id);

        this.update3DViewerDisplay(emojiData, foil);
        this.dom.viewer3DModal?.classList.remove('hidden');

        // Allow layout to compute container dimensions before resizing 3D canvas
        setTimeout(() => {
            if (this.viewer3D) {
                this.viewer3D.onResize();
            }
        }, 50);

        this.state.stats.inspected3D++;
        this.checkAchievements();
    }

    update3DViewerDisplay(emojiData, foil = 'standard') {
        this.viewer3D.loadEmoji(emojiData, foil);

        const rarityCfg = window.RARITY_CONFIG[emojiData.rarity];
        const foilCfg = window.FOIL_CONFIG[foil];
        const calcVal = Math.round(emojiData.value * foilCfg.multiplier);
        const count = this.getEmojiCount(emojiData.id);

        document.getElementById('viewer-emoji-name').textContent = emojiData.name;
        document.getElementById('viewer-emoji-rarity').textContent = `${rarityCfg.name} • ${foilCfg.name}`;
        document.getElementById('viewer-emoji-rarity').style.color = rarityCfg.color;
        document.getElementById('viewer-emoji-desc').textContent = `"${emojiData.desc}"`;
        document.getElementById('viewer-emoji-val').textContent = `$${calcVal}`;
        document.getElementById('viewer-emoji-count').textContent = `${count} owned`;

        // Update Odds
        const odds = window.calculateEmojiDropChance(emojiData.id);
        const oddsEl = document.getElementById('viewer-emoji-odds');
        if (oddsEl) {
            if (emojiData.rarity === 'god') {
                oddsEl.textContent = '0.000001% (All Packs)';
                oddsEl.className = 'text-yellow-300 font-mono font-bold animate-pulse';
            } else {
                const parts = [];
                if (odds.bronze > 0) parts.push(`Bronze ${odds.bronze.toFixed(1)}%`);
                if (odds.silver > 0) parts.push(`Silver ${odds.silver.toFixed(1)}%`);
                if (odds.gold > 0) parts.push(`Gold ${odds.gold.toFixed(1)}%`);
                if (odds.diamond > 0) parts.push(`Diamond ${odds.diamond.toFixed(1)}%`);
                if (odds.cosmic > 0) parts.push(`Cosmic ${odds.cosmic.toFixed(1)}%`);
                oddsEl.textContent = parts.slice(0, 2).join(' • ');
                oddsEl.className = 'text-cyan-400 font-mono font-bold';
            }
        }

        // Update Sell Button
        const sellBtn = document.getElementById('viewer-sell-btn');
        if (sellBtn) {
            sellBtn.onclick = () => {
                this.sellEmoji(emojiData.id, foil);
                if (!this.hasEmoji(emojiData.id)) {
                    this.close3DViewer();
                } else {
                    this.update3DViewerDisplay(emojiData, foil);
                }
            };
        }
    }

    navigate3D(direction) {
        if (this.unlockedList.length === 0) return;
        this.currentInspectedIndex = (this.currentInspectedIndex + direction + this.unlockedList.length) % this.unlockedList.length;
        const nextEmoji = this.unlockedList[this.currentInspectedIndex];
        const ownedItem = this.state.inventory.find(i => i.id === nextEmoji.id);
        const foil = ownedItem ? ownedItem.foil : 'standard';
        this.update3DViewerDisplay(nextEmoji, foil);
        window.soundManager.playClick();
    }

    close3DViewer() {
        this.dom.viewer3DModal?.classList.add('hidden');
    }

    // --- Achievements ---
    checkAchievements() {
        let newlyUnlocked = 0;
        window.ACHIEVEMENTS.forEach(ach => {
            if (!this.state.unlockedAchievements.includes(ach.id) && ach.condition(this.state)) {
                this.state.unlockedAchievements.push(ach.id);
                this.addMoney(ach.reward);
                newlyUnlocked++;
                this.showToast(`🏆 Achievement: "${ach.title}"! (+$${ach.reward})`, 'achievement');
                window.soundManager.playCoin();
            }
        });

        if (newlyUnlocked > 0) {
            this.saveState();
            this.renderAchievementsBadge();
        }

        // Check if user has beaten the game (all 100 cards & all 100 achievements)
        this.checkGameCompletion();
    }

    openAchievements() {
        const modal = this.dom.achievementsModal;
        const list = this.dom.achievementsList;
        if (!modal || !list) return;

        list.innerHTML = '';
        window.ACHIEVEMENTS.forEach(ach => {
            const isDone = this.state.unlockedAchievements.includes(ach.id);
            const item = document.createElement('div');
            item.className = `p-3 rounded-xl border flex items-center justify-between ${isDone ? 'bg-emerald-950/40 border-emerald-500/50 text-white' : 'bg-slate-800/40 border-slate-700/60 text-slate-400'}`;
            item.innerHTML = `
                <div class="flex items-center space-x-3">
                    <span class="text-2xl">${isDone ? '✅' : '🔒'}</span>
                    <div>
                        <h4 class="font-bold text-sm ${isDone ? 'text-emerald-400' : 'text-slate-300'}">${ach.title}</h4>
                        <p class="text-xs text-slate-400">${ach.desc}</p>
                    </div>
                </div>
                <div class="text-right">
                    <span class="text-xs font-mono font-bold ${isDone ? 'text-emerald-400' : 'text-amber-400'}">+$${ach.reward}</span>
                    <div class="text-[10px] ${isDone ? 'text-emerald-500' : 'text-slate-500'}">${isDone ? 'COMPLETED' : 'LOCKED'}</div>
                </div>
            `;
            list.appendChild(item);
        });

        modal.classList.remove('hidden');
    }

    closeAchievements() {
        this.dom.achievementsModal?.classList.add('hidden');
    }

    openOddsModal() {
        const modal = document.getElementById('odds-modal');
        if (!modal) return;
        this.renderOddsTable('');
        modal.classList.remove('hidden');
    }

    closeOddsModal() {
        document.getElementById('odds-modal')?.classList.add('hidden');
    }

    renderOddsTable(search = '') {
        const tbody = document.getElementById('odds-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';

        const q = search.toLowerCase().trim();
        let list = window.EMOJI_DATABASE.filter(e => e.id !== 'secret_master_1');
        if (q) {
            list = list.filter(e => 
                (e.name && e.name.toLowerCase().includes(q)) || 
                (e.desc && e.desc.toLowerCase().includes(q)) ||
                (e.rarity && e.rarity.toLowerCase().includes(q))
            );
        }

        list.forEach((emoji, idx) => {
            const odds = window.calculateEmojiDropChance(emoji.id);
            const rCfg = window.RARITY_CONFIG[emoji.rarity];
            const isGod = emoji.rarity === 'god';
            const tr = document.createElement('tr');
            tr.className = isGod 
                ? 'bg-gradient-to-r from-amber-950/40 via-purple-950/40 to-slate-900 border-2 border-yellow-400/60 font-bold text-yellow-200 animate-pulse' 
                : 'hover:bg-slate-800/40 transition-colors';

            tr.innerHTML = `
                <td class="p-3 text-slate-500">#${idx + 1}</td>
                <td class="p-3"><img src="${emoji.image}" class="w-10 h-10 object-contain mx-auto"></td>
                <td class="p-3 font-bold text-white">${emoji.name}</td>
                <td class="p-3">
                    <span class="px-2 py-0.5 rounded-full text-[10px] uppercase font-black ${rCfg.badgeBg} ${rCfg.textColor}">
                        ${rCfg.name}
                    </span>
                </td>
                <td class="p-3 ${isGod ? 'text-yellow-300 font-black' : odds.bronze > 0 ? 'text-slate-300' : 'text-slate-600'}">${isGod ? '0.000001%' : odds.bronze > 0 ? odds.bronze.toFixed(3) + '%' : '—'}</td>
                <td class="p-3 ${isGod ? 'text-yellow-300 font-black' : odds.silver > 0 ? 'text-slate-300' : 'text-slate-600'}">${isGod ? '0.000001%' : odds.silver > 0 ? odds.silver.toFixed(3) + '%' : '—'}</td>
                <td class="p-3 ${isGod ? 'text-yellow-300 font-black' : odds.gold > 0 ? 'text-amber-300' : 'text-slate-600'}">${isGod ? '0.000001%' : odds.gold > 0 ? odds.gold.toFixed(3) + '%' : '—'}</td>
                <td class="p-3 ${isGod ? 'text-yellow-300 font-black' : odds.diamond > 0 ? 'text-cyan-300' : 'text-slate-600'}">${isGod ? '0.000001%' : odds.diamond > 0 ? odds.diamond.toFixed(3) + '%' : '—'}</td>
                <td class="p-3 ${isGod ? 'text-yellow-300 font-black' : odds.cosmic > 0 ? 'text-pink-300' : 'text-slate-600'}">${isGod ? '0.000001%' : odds.cosmic > 0 ? odds.cosmic.toFixed(3) + '%' : '—'}</td>
            `;

            tbody.appendChild(tr);
        });
    }

    getPrimaryOddsString(emojiId) {
        const odds = window.calculateEmojiDropChance(emojiId);
        if (odds.isGod) return '0.000001%';
        const maxPct = Math.max(odds.bronze || 0, odds.silver || 0, odds.gold || 0, odds.diamond || 0, odds.cosmic || 0);
        return `${maxPct.toFixed(2)}%`;
    }

    renderAchievementsBadge() {
        if (!this.dom.achievementsBadge) return;
        const total = window.ACHIEVEMENTS.length;
        const done = this.state.unlockedAchievements.length;
        this.dom.achievementsBadge.textContent = `${done}/${total}`;
    }

    // --- Renderers ---
    renderAll() {
        this.renderMoney();
        this.renderPacks();
        this.renderIndex();
        this.renderStats();
        this.renderAchievementsBadge();
    }

    renderMoney() {
        const formatted = this.state.money.toLocaleString();
        if (this.dom.moneyDisplay) this.dom.moneyDisplay.textContent = `$${formatted}`;
        if (this.dom.moneyDisplayHeader) this.dom.moneyDisplayHeader.textContent = `$${formatted}`;
    }

    renderStats() {
        const uniqueBaseDiscovered = new Set((this.state.inventory || []).filter(i => i.id !== 'secret_master_1').map(i => i.id)).size;
        const totalBase = 100;
        const hasSecret = this.hasEmoji('secret_master_1');
        const pct = Math.min(100, Math.round((uniqueBaseDiscovered / totalBase) * 100));

        let totalInventoryValue = 0;
        this.state.inventory.forEach(item => {
            const data = window.EMOJI_DATABASE.find(e => e.id === item.id);
            if (data) {
                const mult = window.FOIL_CONFIG[item.foil]?.multiplier || 1.0;
                totalInventoryValue += Math.round(data.value * mult * item.count);
            }
        });

        document.getElementById('stat-unique-count').textContent = hasSecret 
            ? `${uniqueBaseDiscovered} / ${totalBase} (+1 Secret 👑)` 
            : `${uniqueBaseDiscovered} / ${totalBase}`;
        document.getElementById('stat-completion-pct').textContent = `${pct}%`;
        document.getElementById('stat-progress-bar').style.width = `${pct}%`;
        document.getElementById('stat-net-worth').textContent = `$${(this.state.money + totalInventoryValue).toLocaleString()}`;
        document.getElementById('stat-packs-opened').textContent = this.state.stats.packsOpened;
    }

    renderPacks() {
        const grid = this.dom.packsGrid;
        if (!grid) return;
        grid.innerHTML = '';

        window.PACK_CATALOG.forEach(pack => {
            const canAfford = this.state.money >= pack.cost;
            const card = document.createElement('div');
            card.className = `relative rounded-2xl bg-slate-800/80 backdrop-blur border border-slate-700/80 p-5 flex flex-col justify-between shadow-xl transition-all duration-300 hover:-translate-y-1 ${pack.borderGlow}`;

            card.innerHTML = `
                <div>
                    <div class="flex justify-between items-start mb-3">
                        <span class="px-2.5 py-1 text-[11px] font-black rounded-full bg-slate-700/80 text-white font-mono uppercase tracking-wider">
                            ${pack.badge}
                        </span>
                        <span class="text-xl font-black text-amber-400 font-mono">$${pack.cost}</span>
                    </div>

                    <h3 class="text-lg font-black text-white mb-1">${pack.name}</h3>
                    <p class="text-xs text-slate-400 mb-3">${pack.description}</p>

                    <!-- Odds Breakdown Preview -->
                    <div class="bg-slate-900/60 rounded-xl p-2.5 mb-4 text-[11px] space-y-1">
                        <div class="flex justify-between text-slate-400">
                            <span>Cards Count:</span>
                            <span class="text-white font-bold">${pack.cardsCount} Monsters</span>
                        </div>
                        <div class="flex justify-between text-slate-400">
                            <span>Top Rarity Chance:</span>
                            <span class="text-pink-400 font-bold">${(pack.chances.mythic * 100).toFixed(1)}% Mythic</span>
                        </div>
                    </div>
                </div>

                <button class="buy-pack-btn w-full py-2.5 px-4 rounded-xl font-black text-sm uppercase tracking-wider transition-all shadow-lg ${canAfford ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black cursor-pointer' : 'bg-slate-700 text-slate-400 cursor-not-allowed'}" data-pack-id="${pack.id}">
                    ${canAfford ? `Open Pack ($${pack.cost})` : `Need $${pack.cost}`}
                </button>
            `;

            card.querySelector('.buy-pack-btn')?.addEventListener('click', () => {
                this.buyPack(pack.id);
            });

            grid.appendChild(card);
        });
    }

    renderIndex() {
        const grid = this.dom.indexGrid;
        if (!grid) return;
        grid.innerHTML = '';

        let list = window.EMOJI_DATABASE;

        // Filter by Rarity
        if (this.currentFilterRarity !== 'all') {
            list = list.filter(e => e.rarity === this.currentFilterRarity);
        }

        // Filter by View Mode
        if (this.currentViewMode === 'owned') {
            list = list.filter(e => this.hasEmoji(e.id));
        } else if (this.currentViewMode === 'missing') {
            list = list.filter(e => !this.hasEmoji(e.id));
        }

        // Search Query
        if (this.searchQuery) {
            list = list.filter(e => 
                (e.name && e.name.toLowerCase().includes(this.searchQuery)) || 
                (e.desc && e.desc.toLowerCase().includes(this.searchQuery)) ||
                (e.rarity && e.rarity.toLowerCase().includes(this.searchQuery))
            );
        }

        if (list.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full py-16 text-center text-slate-400">
                    <span class="text-4xl block mb-2">🔍</span>
                    No monsters match your current filter or search!
                </div>
            `;
            return;
        }

        list.forEach(emojiData => {
            const isOwned = this.hasEmoji(emojiData.id);
            const rarityCfg = window.RARITY_CONFIG[emojiData.rarity];
            const ownedItems = this.state.inventory.filter(i => i.id === emojiData.id);
            const totalCount = ownedItems.reduce((acc, i) => acc + i.count, 0);

            // Best foil owned
            let topFoil = 'standard';
            if (ownedItems.some(i => i.foil === 'glitch')) topFoil = 'glitch';
            else if (ownedItems.some(i => i.foil === 'gold')) topFoil = 'gold';
            else if (ownedItems.some(i => i.foil === 'holo')) topFoil = 'holo';

            const card = document.createElement('div');
            card.className = `relative rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 ${isOwned ? `bg-slate-800/90 border border-slate-700 hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 cursor-pointer group` : `bg-slate-900/60 border border-slate-800/60 opacity-60`}`;

            if (isOwned) {
                const foilCfg = window.FOIL_CONFIG[topFoil];
                const calcVal = Math.round(emojiData.value * foilCfg.multiplier);

                card.innerHTML = `
                    <div class="flex justify-between items-start mb-2">
                        <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${rarityCfg.badgeBg} ${rarityCfg.textColor}">
                            ${rarityCfg.name}
                        </span>
                        <div class="flex items-center space-x-1">
                            ${topFoil !== 'standard' ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">✨ ${foilCfg.name}</span>` : ''}
                            <span class="text-xs font-mono font-bold bg-slate-900 px-2 py-0.5 rounded-full text-slate-300">x${totalCount}</span>
                        </div>
                    </div>

                    <div class="my-3 text-center flex flex-col items-center">
                        <div class="h-20 flex items-center justify-center my-2">
                            <img src="${emojiData.image}" class="max-h-20 max-w-[85px] object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-md">
                        </div>
                        <h4 class="text-sm font-bold text-white mt-1 w-full text-center truncate px-1" title="${emojiData.name}">${emojiData.name}</h4>
                        <p class="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-tight text-center px-1">"${emojiData.desc}"</p>
                        ${emojiData.rarity === 'master'
                            ? `<div class="mt-2 text-[10px] bg-rose-500/20 text-rose-300 border border-rose-500/50 rounded-full px-2.5 py-0.5 font-bold animate-pulse text-center">🏆 Game Beaten Reward</div>`
                            : emojiData.rarity === 'god' 
                                ? `<div class="mt-2 text-[10px] bg-yellow-400/20 text-yellow-300 border border-yellow-400/50 rounded-full px-2.5 py-0.5 font-bold animate-pulse text-center">Odds: 0.000001%</div>`
                                : `<div class="mt-2 text-[10px] bg-slate-900/80 text-cyan-400 rounded-full px-2.5 py-0.5 font-mono text-center">Odds: ${this.getPrimaryOddsString(emojiData.id)}</div>`
                        }
                    </div>

                    <div class="pt-2 border-t border-slate-700/60 flex items-center justify-between text-xs">
                        <span class="text-amber-400 font-bold">$${calcVal}</span>
                        <button class="open-3d-btn px-2.5 py-1 bg-blue-600/80 hover:bg-blue-500 text-white font-bold rounded-lg text-[11px] flex items-center space-x-1 shadow transition-all">
                            <span>🧊 3D View</span>
                        </button>
                    </div>
                `;

                // Clicking the card or 3D view button opens 3D Viewer
                card.addEventListener('click', () => {
                    this.open3DViewerByEmoji(emojiData, topFoil);
                });

            } else {
                // Locked Silhouette
                card.innerHTML = `
                    <div class="flex justify-between items-start mb-2">
                        <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-500">
                            ${rarityCfg.name}
                        </span>
                        <span class="text-xs font-mono text-slate-600">LOCKED</span>
                    </div>

                    <div class="my-5 text-center flex flex-col items-center">
                        <div class="h-20 flex items-center justify-center my-2">
                            <img src="${emojiData.image}" class="max-h-20 max-w-[85px] object-contain filter grayscale brightness-0 opacity-20">
                        </div>
                        <h4 class="text-sm font-bold text-slate-500 mt-1 w-full text-center truncate px-1">${emojiData.rarity === 'master' ? 'SECRET MASTER CARD' : emojiData.rarity === 'god' ? 'THE GOD CLASS' : '???'}</h4>
                        <p class="text-[11px] text-slate-600 mt-1 text-center">${emojiData.rarity === 'master' ? 'Beat the game to reveal' : 'Open packs to unlock'}</p>
                        ${emojiData.rarity === 'master'
                            ? `<div class="mt-2 text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/30 rounded-full px-2.5 py-0.5 font-bold animate-pulse text-center">🏆 100% Completion Reward</div>`
                            : emojiData.rarity === 'god'
                                ? `<div class="mt-2 text-[10px] bg-yellow-400/10 text-yellow-300 border border-yellow-500/30 rounded-full px-2.5 py-0.5 font-bold animate-pulse text-center">Odds: 0.000001%</div>`
                                : `<div class="mt-2 text-[10px] bg-slate-900/60 text-cyan-500 rounded-full px-2.5 py-0.5 font-mono text-center">Odds: ${this.getPrimaryOddsString(emojiData.id)}</div>`
                        }
                    </div>

                    <div class="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-600">
                        <span>Base: $${emojiData.value}</span>
                        <span>🔒</span>
                    </div>
                `;
            }

            grid.appendChild(card);
        });
    }

    // --- Utility Toast & Floating Text ---
    showToast(message, type = 'info') {
        const container = this.dom.toastContainer;
        if (!container) return;

        const toast = document.createElement('div');
        const bg = type === 'god' ? 'bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 border-yellow-300 text-white shadow-[0_0_25px_rgba(250,204,21,0.6)] animate-pulse' :
                   type === 'success' ? 'bg-emerald-600 border-emerald-400' :
                   type === 'error' ? 'bg-rose-600 border-rose-400' :
                   type === 'achievement' ? 'bg-amber-600 border-yellow-300' :
                   type === 'warning' ? 'bg-amber-500 border-amber-300 text-black' :
                   'bg-slate-800 border-slate-600';

        toast.className = `px-4 py-2.5 rounded-xl border text-white text-sm font-bold shadow-2xl flex items-center space-x-2 transition-all duration-300 transform translate-y-2 opacity-0 ${bg}`;
        toast.innerHTML = `<span>${message}</span>`;

        container.appendChild(toast);

        // Animate in
        requestAnimationFrame(() => {
            toast.classList.remove('translate-y-2', 'opacity-0');
        });

        setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-x-4');
            setTimeout(() => toast.remove(), 300);
        }, 3200);
    }

    showFloatingText(text, x, y) {
        const el = document.createElement('div');
        el.className = 'fixed font-black text-amber-400 text-lg pointer-events-none z-50 transition-all duration-700 transform -translate-x-1/2';
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.textContent = text;
        document.body.appendChild(el);

        requestAnimationFrame(() => {
            el.style.transform = 'translate(-50%, -40px) scale(1.2)';
            el.style.opacity = '0';
        });

        setTimeout(() => el.remove(), 700);
    }

    // --- 100% Game Completion (Master Card Collector) ---
    checkGameCompletion() {
        if (this.state.gameBeaten) return;

        // Base 100 monsters
        const baseMonsters = window.EMOJI_DATABASE.filter(e => e.id !== 'secret_master_1');
        const ownedBaseIds = new Set((this.state.inventory || []).filter(i => i.id !== 'secret_master_1').map(i => i.id));
        const allCardsCollected = baseMonsters.length >= 100 && baseMonsters.every(m => ownedBaseIds.has(m.id));

        // 100 achievements
        const allAchievementsDone = (this.state.unlockedAchievements || []).length >= 100;

        if (allCardsCollected && allAchievementsDone) {
            this.state.gameBeaten = true;
            this.saveState();

            // Bestow Secret Master Card
            const secretCard = window.SECRET_CARD || window.EMOJI_DATABASE.find(e => e.id === 'secret_master_1');
            if (secretCard && !this.hasEmoji(secretCard.id)) {
                this.addEmojiToInventory(secretCard, 'glitch');
            }

            setTimeout(() => {
                this.showMasterVictoryScreen();
            }, 600);
        }
    }

    showMasterVictoryScreen() {
        const modal = document.getElementById('master-victory-modal');
        if (!modal) return;
        modal.classList.remove('hidden');

        // Bestow Secret Card if not already in inventory
        const secretCard = window.SECRET_CARD || window.EMOJI_DATABASE.find(e => e.id === 'secret_master_1');
        if (secretCard && !this.hasEmoji(secretCard.id)) {
            this.addEmojiToInventory(secretCard, 'glitch');
        }

        if (window.soundManager && window.soundManager.playGodFanfare) {
            window.soundManager.playGodFanfare();
        }

        if (window.confetti) {
            const end = Date.now() + 8 * 1000;
            const frame = () => {
                window.confetti({ particleCount: 6, angle: 60, spread: 65, origin: { x: 0 } });
                window.confetti({ particleCount: 6, angle: 120, spread: 65, origin: { x: 1 } });
                if (Date.now() < end) requestAnimationFrame(frame);
            };
            frame();
        }

        const inspectBtn = document.getElementById('master-3d-inspect-btn');
        if (inspectBtn) {
            inspectBtn.onclick = () => {
                modal.classList.add('hidden');
                if (secretCard) {
                    this.open3DViewerByEmoji(secretCard, 'glitch');
                }
            };
        }

        const closeBtn = document.getElementById('close-master-modal-btn');
        if (closeBtn) {
            closeBtn.onclick = () => {
                modal.classList.add('hidden');
            };
        }

        this.renderAll();
    }

    // Helper for testing game completion directly
    beatGameForTesting() {
        const baseMonsters = window.EMOJI_DATABASE.filter(e => e.id !== 'secret_master_1');
        baseMonsters.forEach(m => {
            if (!this.hasEmoji(m.id)) {
                this.addEmojiToInventory(m, 'standard');
            }
        });
        window.ACHIEVEMENTS.forEach(a => {
            if (!this.state.unlockedAchievements.includes(a.id)) {
                this.state.unlockedAchievements.push(a.id);
            }
        });
        this.saveState();
        this.renderAchievementsBadge();
        this.checkGameCompletion();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.game = new EmojiGame();
    window.summonGodEvent = (seconds = 60) => window.game.triggerAdminGodEvent(seconds);
    window.testBeatGame = () => window.game.showMasterVictoryScreen();
    window.beatGameNow = () => window.game.beatGameForTesting();
});
