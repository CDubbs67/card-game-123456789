# 📦 Emoji Vault 3D

An addictive browser-based gacha collection game where you earn money, rip open booster packs, build your collection index, and inspect every emoji in interactive 360° 3D!

## 🌟 Key Features

### 💰 Economy & Cash Generation
- **Starting Capital**: Begin with **$100** to purchase your first packs.
- **⚡ Tap for Cash**: Quick-earner button that yields $2 to $5 per tap with floating animations.
- **🎁 Care Package**: Claim $50 free cash every 60 seconds.
- **♻️ Sell Duplicates**: Instant 1-click cash-out for all duplicate emojis in your collection.
- **Individual Sales**: Sell specific emoji copies directly from your index or while inspecting them in 3D.
- **🏆 12 Achievements**: Earn big cash milestones (e.g. "Pack Addict", "Shiny Hunter", "Golden God", "Divine Multiverse").
- **💾 Autosave**: Everything saves automatically to `localStorage`.

### 📦 5 Pack Tiers
1. 🥉 **Starter Bronze Pack** ($15): 3 cards. High commons, great for starting out.
2. 🥈 **Silver Collector Pack** ($45): 4 cards. Guaranteed 1+ Uncommon or better.
3. 🥇 **Gold Fortune Pack** ($120): 5 cards. Guaranteed 1+ Rare! Boosted Epic drops.
4. 💎 **Diamond Prestige Pack** ($320): 5 cards. Guaranteed 1+ Epic! Boosted Legendary & Mythic.
5. 🌌 **Cosmic God Pack** ($750): 6 cards. Guaranteed 1+ Legendary! Maximum chances for Godly Mythic drops.

### ✨ Foils & Editions
Every card has a chance to drop as a special edition with sell multipliers and custom glows:
- **Standard Edition** (1.0x)
- **Holo Foil** (1.6x multiplier, cyan holographic ring)
- **Golden Edition** (2.5x multiplier, radiant gold ring)
- **Prismatic Glitch** (5.0x multiplier, pulsing rainbow effect)

### 📖 Collection Index
- 64 unique emojis across 6 rarity tiers:
  - Common (15), Uncommon (15), Rare (14), Epic (10), Legendary (6), Mythic (4).
- Real-time search by emoji name or glyph.
- Filter by rarity or by status (All, Owned, Locked/Missing).
- Locked emojis show mysterious dark silhouettes and drop hints.

### 🧊 Interactive 3D Emoji Viewer (Three.js)
Click any unlocked emoji to open the 3D studio:
- **3 Dynamic Geometries**:
  - **3D Trophy Slab**: Luxury trading card encased in transparent acrylic slab with metallic beveled borders.
  - **3D Minted Coin**: Heavy grooved metallic medallion with 36 rim studs and minted crest.
  - **3D Holographic Crystal**: Floating multifaceted crystal prism with levitating emoji and spinning orbital rings.
- **Full Camera Controls**: Left-click drag to rotate 360°, scroll/pinch to zoom, right-click to pan.
- **Auto-Spin**: Smooth 360° turntable showcase.
- **4 Studio Lighting Presets**:
  - *Cyber Neon* (Cyan & Hot Magenta)
  - *Golden Vault* (Warm Amber & Gold)
  - *Deep Space* (Purple & Nebula Blue)
  - *Clean Studio* (Neutral daylight)
- **Rarity Particles**: Ambient sparkling dust orbiting each emoji matching its rarity color.
- **Previous / Next Navigation**: Seamlessly browse through all your unlocked emojis in 3D without leaving the modal.

---

## 🚀 How to Run & Play

Simply open [index.html](file:///c:/Users/cmwei/dev/workspace/card-emoji-later/index.html) in any modern web browser (Chrome, Edge, Firefox, Safari)!

Alternatively, you can run a local server:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.
