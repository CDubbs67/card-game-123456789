// 3D Emoji Viewer powered by Three.js & OrbitControls
class Emoji3DViewer {
    constructor() {
        this.container = null;
        this.canvas = null;
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.controls = null;
        this.animFrameId = null;

        this.currentEmojiData = null;
        this.currentFoil = 'standard';
        this.currentModelType = 'slab'; // 'slab' | 'coin'
        this.currentEnvPreset = 'cyber'; // 'cyber' | 'gold' | 'nebula' | 'studio'
        this.autoRotate = true;
        this.autoRotateSpeed = 1.8;

        this.modelGroup = null;
        this.particleSystem = null;
        this.lights = {};
        this.clock = new THREE.Clock();

        this.isInitialized = false;
        this.mousePosition = { x: 0, y: 0 };
    }

    init(containerElement) {
        this.container = containerElement;
        const width = this.container.clientWidth || 500;
        const height = this.container.clientHeight || 500;

        // Scene
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
        this.camera.position.set(0, 0, 5.2);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;

        this.container.appendChild(this.renderer.domElement);
        this.canvas = this.renderer.domElement;
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';

        // Controls
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.06;
        this.controls.minDistance = 2.5;
        this.controls.maxDistance = 8.5;
        this.controls.autoRotate = this.autoRotate;
        this.controls.autoRotateSpeed = this.autoRotateSpeed;

        // Lighting
        this.setupLights();

        // Model group
        this.modelGroup = new THREE.Group();
        this.scene.add(this.modelGroup);

        // Handle window resize
        window.addEventListener('resize', () => this.onResize());

        // Gentle interactive tilt on mouse hover
        this.container.addEventListener('mousemove', (e) => {
            const rect = this.container.getBoundingClientRect();
            this.mousePosition.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            this.mousePosition.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        });

        this.isInitialized = true;
        this.animate();
    }

    setupLights() {
        // Clear old lights if any
        Object.values(this.lights).forEach(l => {
            if (l) this.scene.remove(l);
        });

        // Ambient Light
        const ambient = new THREE.AmbientLight(0xffffff, 0.7);
        this.scene.add(ambient);
        this.lights.ambient = ambient;

        // Main Key Light
        const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
        keyLight.position.set(3, 4, 4);
        keyLight.castShadow = true;
        this.scene.add(keyLight);
        this.lights.key = keyLight;

        // Rim / Backlight
        const rimLight = new THREE.DirectionalLight(0x38bdf8, 2.0);
        rimLight.position.set(-3, -2, -3);
        this.scene.add(rimLight);
        this.lights.rim = rimLight;

        // Fill Light
        const fillLight = new THREE.PointLight(0xa855f7, 1.2, 12);
        fillLight.position.set(-3, 2, 2);
        this.scene.add(fillLight);
        this.lights.fill = fillLight;

        // Bottom Glow
        const bottomGlow = new THREE.PointLight(0xffffff, 0.8, 8);
        bottomGlow.position.set(0, -3, 0);
        this.scene.add(bottomGlow);
        this.lights.bottom = bottomGlow;
    }

    applyEnvironmentPreset(preset) {
        this.currentEnvPreset = preset;
        if (!this.lights.ambient) return;

        if (preset === 'cyber') {
            this.lights.ambient.color.setHex(0x1e1b4b);
            this.lights.ambient.intensity = 0.8;
            this.lights.key.color.setHex(0x06b6d4);
            this.lights.key.intensity = 2.2;
            this.lights.rim.color.setHex(0xec4899);
            this.lights.fill.color.setHex(0x8b5cf6);
        } else if (preset === 'gold') {
            this.lights.ambient.color.setHex(0x451a03);
            this.lights.ambient.intensity = 0.9;
            this.lights.key.color.setHex(0xfef08a);
            this.lights.key.intensity = 2.5;
            this.lights.rim.color.setHex(0xf59e0b);
            this.lights.fill.color.setHex(0xd97706);
        } else if (preset === 'nebula') {
            this.lights.ambient.color.setHex(0x2e1065);
            this.lights.ambient.intensity = 0.8;
            this.lights.key.color.setHex(0xc084fc);
            this.lights.key.intensity = 2.2;
            this.lights.rim.color.setHex(0x38bdf8);
            this.lights.fill.color.setHex(0xf43f5e);
        } else if (preset === 'studio') {
            this.lights.ambient.color.setHex(0xffffff);
            this.lights.ambient.intensity = 1.0;
            this.lights.key.color.setHex(0xffffff);
            this.lights.key.intensity = 1.8;
            this.lights.rim.color.setHex(0xe2e8f0);
            this.lights.fill.color.setHex(0x94a3b8);
        }
    }

    loadEmoji(emojiData, foil = 'standard') {
        this.currentEmojiData = emojiData;
        this.currentFoil = foil;
        this.rebuildModel();
        this.createParticles(emojiData.rarity);
    }

    setModelType(modelType) {
        this.currentModelType = modelType;
        if (this.currentEmojiData) {
            this.rebuildModel();
        }
    }

    toggleAutoRotate() {
        this.autoRotate = !this.autoRotate;
        if (this.controls) {
            this.controls.autoRotate = this.autoRotate;
        }
        return this.autoRotate;
    }

    resetView() {
        if (!this.camera || !this.controls) return;
        this.camera.position.set(0, 0, 5.2);
        this.controls.target.set(0, 0, 0);
        this.controls.update();
        if (this.modelGroup) {
            this.modelGroup.rotation.set(0, 0, 0);
        }
    }

    rebuildModel() {
        if (!this.modelGroup || !this.currentEmojiData) return;

        // Clear existing children
        while (this.modelGroup.children.length > 0) {
            const obj = this.modelGroup.children[0];
            if (obj.geometry) obj.geometry.dispose();
            if (Array.isArray(obj.material)) {
                obj.material.forEach(m => {
                    if (m.map) m.map.dispose();
                    m.dispose();
                });
            } else if (obj.material) {
                if (obj.material.map) obj.material.map.dispose();
                obj.material.dispose();
            }
            this.modelGroup.remove(obj);
        }

        const rarityConfig = window.RARITY_CONFIG[this.currentEmojiData.rarity] || window.RARITY_CONFIG.common;
        const foilConfig = window.FOIL_CONFIG[this.currentFoil] || window.FOIL_CONFIG.standard;

        if (this.currentModelType === 'coin') {
            this.buildMintedCoin(rarityConfig, foilConfig);
        } else {
            this.buildTradingSlab(rarityConfig, foilConfig);
        }

        // Adjust light rim color to match rarity
        if (this.lights.rim) {
            this.lights.rim.color.setHex(rarityConfig.hexColor);
        }
    }

    // Helper to safely draw rounded rectangles with polyfill
    drawRoundRect(ctx, x, y, width, height, radius) {
        if (ctx.roundRect) {
            ctx.roundRect(x, y, width, height, radius);
        } else {
            ctx.moveTo(x + radius, y);
            ctx.lineTo(x + width - radius, y);
            ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
            ctx.lineTo(x + width, y + height - radius);
            ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
            ctx.lineTo(x + radius, y + height);
            ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
            ctx.lineTo(x, y + radius);
            ctx.quadraticCurveTo(x, y, x + radius, y);
            ctx.closePath();
        }
    }

    // --- High Resolution Procedural Textures ---
    generateCardTexture(isBack = false) {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 1440;
        const ctx = canvas.getContext('2d');
        const rarity = this.currentEmojiData.rarity;
        const rarityCfg = window.RARITY_CONFIG[rarity];
        const foil = this.currentFoil;

        if (!isBack) {
            // Front Card Texture
            // Background gradient
            const grad = ctx.createLinearGradient(0, 0, 1024, 1440);
            if (rarity === 'master') {
                grad.addColorStop(0, '#fda4af');
                grad.addColorStop(0.25, '#f43f5e');
                grad.addColorStop(0.65, '#6b21a8');
                grad.addColorStop(1, '#05030a');
            } else if (rarity === 'god') {
                grad.addColorStop(0, '#fef08a');
                grad.addColorStop(0.25, '#ec4899');
                grad.addColorStop(0.6, '#8b5cf6');
                grad.addColorStop(1, '#090d16');
            } else if (rarity === 'mythic') {
                grad.addColorStop(0, '#311042');
                grad.addColorStop(0.5, '#1e1035');
                grad.addColorStop(1, '#0c071e');
            } else if (rarity === 'legendary') {
                grad.addColorStop(0, '#422006');
                grad.addColorStop(0.5, '#291102');
                grad.addColorStop(1, '#0d0401');
            } else if (rarity === 'epic') {
                grad.addColorStop(0, '#3b0764');
                grad.addColorStop(0.5, '#1e0836');
                grad.addColorStop(1, '#090214');
            } else if (rarity === 'rare') {
                grad.addColorStop(0, '#172554');
                grad.addColorStop(0.5, '#0f172a');
                grad.addColorStop(1, '#020617');
            } else if (rarity === 'uncommon') {
                grad.addColorStop(0, '#064e3b');
                grad.addColorStop(0.5, '#062b21');
                grad.addColorStop(1, '#02120d');
            } else {
                grad.addColorStop(0, '#334155');
                grad.addColorStop(0.5, '#1e293b');
                grad.addColorStop(1, '#0f172a');
            }
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 1024, 1440);

            // Foil shimmer pattern
            if (foil !== 'standard') {
                const foilGrad = ctx.createLinearGradient(0, 0, 1024, 1440);
                foilGrad.addColorStop(0, 'rgba(255, 0, 128, 0.15)');
                foilGrad.addColorStop(0.25, 'rgba(0, 255, 255, 0.2)');
                foilGrad.addColorStop(0.5, 'rgba(255, 255, 0, 0.2)');
                foilGrad.addColorStop(0.75, 'rgba(0, 255, 128, 0.15)');
                foilGrad.addColorStop(1, 'rgba(147, 51, 234, 0.25)');
                ctx.fillStyle = foilGrad;
                ctx.fillRect(0, 0, 1024, 1440);
            }

            // Decorative outer border
            ctx.lineWidth = 28;
            ctx.strokeStyle = rarityCfg.color;
            ctx.strokeRect(36, 36, 952, 1368);

            ctx.lineWidth = 6;
            ctx.strokeStyle = 'rgba(255,255,255,0.4)';
            ctx.strokeRect(56, 56, 912, 1328);

            // Header Banner
            ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
            ctx.beginPath();
            this.drawRoundRect(ctx, 80, 75, 864, 120, 24);
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = rarityCfg.color;
            ctx.stroke();

            // Right-side Rarity Badge Pill
            const rarityText = rarityCfg.name.toUpperCase();
            ctx.font = 'bold 30px "Outfit", sans-serif';
            const badgeW = ctx.measureText(rarityText).width + 36;
            const badgeH = 56;
            const badgeX = 920 - badgeW;
            const badgeY = 135 - badgeH / 2;

            ctx.fillStyle = rarityCfg.color;
            ctx.beginPath();
            this.drawRoundRect(ctx, badgeX, badgeY, badgeW, badgeH, 16);
            ctx.fill();

            // Text inside rarity badge pill (centered)
            ctx.fillStyle = (rarity === 'common' || rarity === 'god') ? '#0f172a' : '#ffffff';
            ctx.font = 'bold 28px "Outfit", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(rarityText, badgeX + badgeW / 2, 135);

            // Left-aligned Monster Name with dynamic auto-scaling to ALWAYS fit without overflowing!
            const maxNameWidth = badgeX - 110 - 24;
            const monsterName = this.currentEmojiData.name;
            let nameFontSize = 46;
            ctx.font = `bold ${nameFontSize}px "Outfit", "Plus Jakarta Sans", sans-serif`;
            while (ctx.measureText(monsterName).width > maxNameWidth && nameFontSize > 22) {
                nameFontSize -= 2;
                ctx.font = `bold ${nameFontSize}px "Outfit", "Plus Jakarta Sans", sans-serif`;
            }

            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = 'rgba(0,0,0,0.85)';
            ctx.shadowBlur = 6;
            ctx.fillText(monsterName, 110, 135);
            ctx.shadowBlur = 0;

            // Center Emoji Display Port
            const portGrad = ctx.createRadialGradient(512, 570, 50, 512, 570, 360);
            portGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
            portGrad.addColorStop(0.7, 'rgba(0, 0, 0, 0.4)');
            portGrad.addColorStop(1, 'rgba(0, 0, 0, 0.85)');
            ctx.fillStyle = portGrad;
            ctx.beginPath();
            this.drawRoundRect(ctx, 110, 230, 804, 680, 32);
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = rarityCfg.color;
            ctx.stroke();

            // Character Monster Art
            if (this.currentEmojiData.image) {
                const img = new Image();
                img.onload = () => {
                    const aspect = img.width / img.height;
                    let drawW = 540;
                    let drawH = 540;
                    if (aspect > 1) {
                        drawH = drawW / aspect;
                    } else {
                        drawW = drawH * aspect;
                    }
                    ctx.drawImage(img, 512 - drawW / 2, 570 - drawH / 2, drawW, drawH);
                    texture.needsUpdate = true;
                };
                img.src = this.currentEmojiData.image;
            } else if (this.currentEmojiData.emoji) {
                ctx.font = '320px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(this.currentEmojiData.emoji, 512, 570);
            }

            // Foil Edition Pill
            if (foil !== 'standard') {
                ctx.fillStyle = foil === 'glitch' ? '#ec4899' : foil === 'gold' ? '#f59e0b' : '#06b6d4';
                ctx.beginPath();
                this.drawRoundRect(ctx, 330, 860, 364, 60, 30);
                ctx.fill();
                ctx.fillStyle = '#000000';
                ctx.font = 'bold 26px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(`✨ ${window.FOIL_CONFIG[foil].name.toUpperCase()} ✨`, 512, 890);
            }

            // Description Box
            ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
            ctx.beginPath();
            this.drawRoundRect(ctx, 110, 950, 804, 260, 24);
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.stroke();

            // Description text wrap
            ctx.fillStyle = '#e2e8f0';
            ctx.font = '32px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            this.wrapText(ctx, `"${this.currentEmojiData.desc}"`, 512, 985, 720, 44);

            // Stats footer
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.beginPath();
            this.drawRoundRect(ctx, 110, 1250, 804, 110, 24);
            ctx.fill();

            const calculatedVal = Math.round(this.currentEmojiData.value * window.FOIL_CONFIG[foil].multiplier);
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#facc15';
            ctx.font = 'bold 40px "Outfit", sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(`💰 Value: $${calculatedVal}`, 150, 1305);

            ctx.fillStyle = '#94a3b8';
            ctx.font = 'bold 32px sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(`ID: #${this.currentEmojiData.id.toUpperCase()}`, 870, 1305);

        } else {
            // Back of Card Texture (Luxury Vault Crest)
            const bgGrad = ctx.createRadialGradient(512, 720, 100, 512, 720, 800);
            bgGrad.addColorStop(0, '#1e293b');
            bgGrad.addColorStop(0.7, '#0f172a');
            bgGrad.addColorStop(1, '#020617');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, 1024, 1440);

            // Intricate border
            ctx.lineWidth = 24;
            ctx.strokeStyle = '#e2e8f0';
            ctx.strokeRect(36, 36, 952, 1368);

            // Center Medallion
            ctx.beginPath();
            ctx.arc(512, 720, 320, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
            ctx.fill();
            ctx.lineWidth = 12;
            ctx.strokeStyle = rarityCfg.color;
            ctx.stroke();

            ctx.font = '160px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('⚡', 512, 650);

            ctx.font = 'bold 54px "Orbitron", "Outfit", sans-serif';
            ctx.fillStyle = '#ffffff';
            ctx.fillText('MONSTER VAULT', 512, 800);

            ctx.font = '32px sans-serif';
            ctx.fillStyle = '#94a3b8';
            ctx.fillText('GENUINE COLLECTIBLE CERTIFICATE', 512, 860);
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.anisotropy = 8;
        return texture;
    }

    generateCoinTexture(isBack = false) {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');
        const rarityCfg = window.RARITY_CONFIG[this.currentEmojiData.rarity];

        // Metallic radial gradient
        const grad = ctx.createRadialGradient(512, 512, 100, 512, 512, 500);
        if (this.currentEmojiData.rarity === 'master') {
            grad.addColorStop(0, '#ffffff');
            grad.addColorStop(0.2, '#fda4af');
            grad.addColorStop(0.5, '#f43f5e');
            grad.addColorStop(0.8, '#581c87');
            grad.addColorStop(1, '#020617');
        } else if (this.currentEmojiData.rarity === 'god') {
            grad.addColorStop(0, '#ffffff');
            grad.addColorStop(0.2, '#fef08a');
            grad.addColorStop(0.5, '#ec4899');
            grad.addColorStop(0.8, '#8b5cf6');
            grad.addColorStop(1, '#0f172a');
        } else if (this.currentFoil === 'gold' || this.currentEmojiData.rarity === 'legendary') {
            grad.addColorStop(0, '#fef08a');
            grad.addColorStop(0.4, '#eab308');
            grad.addColorStop(0.8, '#a16207');
            grad.addColorStop(1, '#451a03');
        } else if (this.currentEmojiData.rarity === 'mythic' || this.currentFoil === 'glitch') {
            grad.addColorStop(0, '#fbcfe8');
            grad.addColorStop(0.4, '#db2777');
            grad.addColorStop(0.8, '#701a75');
            grad.addColorStop(1, '#3b0764');
        } else {
            grad.addColorStop(0, '#f8fafc');
            grad.addColorStop(0.4, '#94a3b8');
            grad.addColorStop(0.8, '#475569');
            grad.addColorStop(1, '#1e293b');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1024, 1024);

        // Circular rim rings
        ctx.beginPath();
        ctx.arc(512, 512, 480, 0, Math.PI * 2);
        ctx.lineWidth = 20;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(512, 512, 440, 0, Math.PI * 2);
        ctx.lineWidth = 8;
        ctx.strokeStyle = 'rgba(0,0,0,0.4)';
        ctx.stroke();

        // 36 small circular studs along the rim
        for (let i = 0; i < 36; i++) {
            const angle = (i / 36) * Math.PI * 2;
            const sx = 512 + Math.cos(angle) * 460;
            const sy = 512 + Math.sin(angle) * 460;
            ctx.beginPath();
            ctx.arc(sx, sy, 8, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.fill();
        }

        if (!isBack) {
            // Front Coin Face
            if (this.currentEmojiData.image) {
                const img = new Image();
                img.onload = () => {
                    const aspect = img.width / img.height;
                    let drawW = 440;
                    let drawH = 440;
                    if (aspect > 1) {
                        drawH = drawW / aspect;
                    } else {
                        drawW = drawH * aspect;
                    }
                    ctx.drawImage(img, 512 - drawW / 2, 512 - drawH / 2, drawW, drawH);
                    texture.needsUpdate = true;
                };
                img.src = this.currentEmojiData.image;
            } else if (this.currentEmojiData.emoji) {
                ctx.font = '380px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(this.currentEmojiData.emoji, 512, 512);
            }

            // Arc text top: Monster Name (Centered & Auto-Scaled)
            const monsterName = this.currentEmojiData.name.toUpperCase();
            const maxCoinTextWidth = 500;
            let coinFontSize = 42;
            ctx.font = `bold ${coinFontSize}px "Outfit", sans-serif`;
            while (ctx.measureText(monsterName).width > maxCoinTextWidth && coinFontSize > 18) {
                coinFontSize -= 2;
                ctx.font = `bold ${coinFontSize}px "Outfit", sans-serif`;
            }

            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
            ctx.shadowBlur = 8;
            ctx.fillText(monsterName, 512, 205);

            // Arc text bottom: Rarity (Centered & Auto-Scaled)
            const rarityLine = `★ ${rarityCfg.name.toUpperCase()} EDITION ★`;
            let rarityFontSize = 34;
            ctx.font = `bold ${rarityFontSize}px "Outfit", sans-serif`;
            while (ctx.measureText(rarityLine).width > maxCoinTextWidth && rarityFontSize > 18) {
                rarityFontSize -= 2;
                ctx.font = `bold ${rarityFontSize}px "Outfit", sans-serif`;
            }

            ctx.fillStyle = rarityCfg.color;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(rarityLine, 512, 820);
            ctx.shadowBlur = 0;
        } else {
            // Back Coin Face
            ctx.font = '180px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('👑', 512, 410);

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 50px "Outfit", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('MONSTER COIN', 512, 610);

            ctx.fillStyle = '#fbbf24';
            ctx.font = 'bold 38px "Outfit", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`$${this.currentEmojiData.value.toLocaleString()} MINT VALUE`, 512, 690);
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.anisotropy = 8;
        return texture;
    }

    wrapText(ctx, text, x, y, maxWidth, lineHeight) {
        const words = text.split(' ');
        let line = '';
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            const metrics = ctx.measureText(testLine);
            const testWidth = metrics.width;
            if (testWidth > maxWidth && n > 0) {
                ctx.fillText(line, x, y);
                line = words[n] + ' ';
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, x, y);
    }

    // --- 3D Geometries & Materials ---
    buildTradingSlab(rarityCfg, foilCfg) {
        // High quality rounded beveled slab
        const width = 2.4;
        const height = 3.36;
        const depth = 0.12;

        const frontTex = this.generateCardTexture(false);
        const backTex = this.generateCardTexture(true);

        const isMetallicFoil = this.currentFoil !== 'standard';

        const edgeMaterial = new THREE.MeshStandardMaterial({
            color: rarityCfg.hexColor,
            metalness: isMetallicFoil ? 0.95 : 0.65,
            roughness: isMetallicFoil ? 0.15 : 0.35,
            emissive: rarityCfg.hexColor,
            emissiveIntensity: 0.15
        });

        const frontMaterial = new THREE.MeshStandardMaterial({
            map: frontTex,
            metalness: isMetallicFoil ? 0.85 : 0.2,
            roughness: isMetallicFoil ? 0.1 : 0.45,
            clearcoat: 0.8,
            clearcoatRoughness: 0.1
        });

        const backMaterial = new THREE.MeshStandardMaterial({
            map: backTex,
            metalness: 0.4,
            roughness: 0.4
        });

        // Box with face materials: [right, left, top, bottom, front, back]
        const materials = [
            edgeMaterial,
            edgeMaterial,
            edgeMaterial,
            edgeMaterial,
            frontMaterial,
            backMaterial
        ];

        const geometry = new THREE.BoxGeometry(width, height, depth, 4, 4, 2);
        const cardMesh = new THREE.Mesh(geometry, materials);
        cardMesh.castShadow = true;
        cardMesh.receiveShadow = true;
        this.modelGroup.add(cardMesh);

        // Add a transparent acrylic slab protector around the card!
        const casingGeo = new THREE.BoxGeometry(width + 0.18, height + 0.18, depth + 0.08);
        const casingMat = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            metalness: 0.1,
            roughness: 0.05,
            transmission: 0.9,
            transparent: true,
            opacity: 0.35,
            reflectivity: 0.9
        });
        const casingMesh = new THREE.Mesh(casingGeo, casingMat);
        this.modelGroup.add(casingMesh);

        // Pedestal base
        const baseGeo = new THREE.CylinderGeometry(1.6, 1.8, 0.2, 32);
        const baseMat = new THREE.MeshStandardMaterial({
            color: 0x0f172a,
            metalness: 0.8,
            roughness: 0.2
        });
        const baseMesh = new THREE.Mesh(baseGeo, baseMat);
        baseMesh.position.y = -2.1;
        this.modelGroup.add(baseMesh);

        // Light ring on pedestal
        const ringGeo = new THREE.TorusGeometry(1.5, 0.04, 16, 64);
        const ringMat = new THREE.MeshBasicMaterial({
            color: rarityCfg.hexColor
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.position.y = -2.0;
        this.modelGroup.add(ringMesh);
    }

    buildMintedCoin(rarityCfg, foilCfg) {
        const radius = 1.6;
        const thickness = 0.24;

        const frontTex = this.generateCoinTexture(false);
        const backTex = this.generateCoinTexture(true);

        const edgeMat = new THREE.MeshStandardMaterial({
            color: rarityCfg.hexColor,
            metalness: 0.95,
            roughness: 0.2,
            bumpScale: 0.05
        });

        const frontMat = new THREE.MeshStandardMaterial({
            map: frontTex,
            metalness: 0.88,
            roughness: 0.18
        });

        const backMat = new THREE.MeshStandardMaterial({
            map: backTex,
            metalness: 0.88,
            roughness: 0.18
        });

        const materials = [edgeMat, frontMat, backMat];
        const coinGeo = new THREE.CylinderGeometry(radius, radius, thickness, 64);
        // Rotate so flat faces face the camera
        coinGeo.rotateX(Math.PI / 2);

        const coinMesh = new THREE.Mesh(coinGeo, materials);
        coinMesh.castShadow = true;
        this.modelGroup.add(coinMesh);

        // Pedestal stand
        const baseGeo = new THREE.CylinderGeometry(1.5, 1.8, 0.25, 32);
        const baseMat = new THREE.MeshStandardMaterial({
            color: 0x1e293b,
            metalness: 0.9,
            roughness: 0.15
        });
        const baseMesh = new THREE.Mesh(baseGeo, baseMat);
        baseMesh.position.y = -2.0;
        this.modelGroup.add(baseMesh);
    }

    buildHoloCrystal(rarityCfg, foilCfg) {
        // Holographic floating faceted crystal with floating emoji core
        const prismGeo = new THREE.OctahedronGeometry(1.8, 0);
        const crystalMat = new THREE.MeshPhysicalMaterial({
            color: rarityCfg.hexColor,
            metalness: 0.1,
            roughness: 0.05,
            transmission: 0.85,
            transparent: true,
            opacity: 0.65,
            ior: 1.52,
            reflectivity: 0.8,
            clearcoat: 1.0
        });

        const crystalMesh = new THREE.Mesh(prismGeo, crystalMat);
        crystalMesh.castShadow = true;
        this.modelGroup.add(crystalMesh);

        // Inner glowing emoji sphere/sprite
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        ctx.font = '260px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.currentEmojiData.emoji, 256, 256);

        const spriteTex = new THREE.CanvasTexture(canvas);
        const spriteMat = new THREE.SpriteMaterial({
            map: spriteTex,
            color: 0xffffff,
            transparent: true
        });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.scale.set(1.7, 1.7, 1.7);
        this.modelGroup.add(sprite);

        // Orbiting rings
        const ringGeo = new THREE.TorusGeometry(2.3, 0.03, 16, 64);
        const ringMat = new THREE.MeshBasicMaterial({ color: rarityCfg.hexColor });
        const ring1 = new THREE.Mesh(ringGeo, ringMat);
        ring1.rotation.x = Math.PI / 3;
        ring1.name = 'rotatingRing1';
        this.modelGroup.add(ring1);

        const ring2 = new THREE.Mesh(ringGeo, ringMat);
        ring2.rotation.y = Math.PI / 4;
        ring2.name = 'rotatingRing2';
        this.modelGroup.add(ring2);
    }

    createParticles(rarity) {
        if (this.particleSystem) {
            this.scene.remove(this.particleSystem);
            this.particleSystem.geometry.dispose();
            this.particleSystem.material.dispose();
            this.particleSystem = null;
        }

        const rarityCfg = window.RARITY_CONFIG[rarity] || window.RARITY_CONFIG.common;
        const count = (rarity === 'master' || rarity === 'god') ? 350 : rarity === 'mythic' ? 180 : rarity === 'legendary' ? 120 : rarity === 'epic' ? 80 : 40;

        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const scales = new Float32Array(count);

        for (let i = 0; i < count; i++) {
            const r = 2.0 + Math.random() * 2.2;
            const theta = Math.random() * Math.PI * 2;
            const phi = (Math.random() - 0.5) * Math.PI;

            positions[i * 3] = r * Math.cos(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi);
            positions[i * 3 + 2] = r * Math.cos(phi) * Math.sin(theta);

            scales[i] = Math.random() * 0.08 + 0.02;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            color: rarityCfg.hexColor,
            size: 0.08,
            transparent: true,
            opacity: 0.7,
            blending: THREE.AdditiveBlending
        });

        this.particleSystem = new THREE.Points(geometry, material);
        this.scene.add(this.particleSystem);
    }

    animate() {
        this.animFrameId = requestAnimationFrame(() => this.animate());

        const delta = this.clock.getDelta();
        const elapsedTime = this.clock.getElapsedTime();

        if (this.controls) {
            this.controls.update();
        }

        // Float / Bobbing animation for the model
        if (this.modelGroup) {
            this.modelGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.1;

            // Extra rotation for crystal rings
            const r1 = this.modelGroup.getObjectByName('rotatingRing1');
            const r2 = this.modelGroup.getObjectByName('rotatingRing2');
            if (r1) r1.rotation.z += delta * 0.8;
            if (r2) r2.rotation.x += delta * 0.6;
        }

        // Rotate particles slowly
        if (this.particleSystem) {
            this.particleSystem.rotation.y += delta * 0.15;
            this.particleSystem.rotation.x += delta * 0.05;
        }

        this.renderer.render(this.scene, this.camera);
    }

    onResize() {
        if (!this.container || !this.renderer || !this.camera) return;
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        if (width === 0 || height === 0) return;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    destroy() {
        if (this.animFrameId) {
            cancelAnimationFrame(this.animFrameId);
        }
        if (this.renderer && this.renderer.domElement && this.renderer.domElement.parentNode) {
            this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
        }
    }
}

window.Emoji3DViewer = Emoji3DViewer;
