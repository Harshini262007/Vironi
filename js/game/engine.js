// ============================================================
// VIRONI — Game Engine (Main Game Loop) — ENHANCED
// ============================================================

import { InputHandler } from './input.js';
import { Player } from './player.js';
import { ObstacleManager } from './obstacles.js';
import { PowerUpManager } from './powerups.js';
import { Renderer } from './renderer.js';
import { HUD } from './hud.js';
import { checkCollisionCircle, checkCollisionRect } from './physics.js';
import { Sound } from './sound.js';
import { GameIntro } from './intro.js';

const CANVAS_W = 900;
const CANVAS_H = 600;

let gameInstance = null;

// ---------- High Score Persistence ----------
function getHighScore() {
  try { return parseInt(localStorage.getItem('vironi_highscore') || '0', 10); }
  catch { return 0; }
}
function setHighScore(score) {
  try { localStorage.setItem('vironi_highscore', String(score)); }
  catch {}
}
function getBestSurvival() {
  try { return parseFloat(localStorage.getItem('vironi_besttime') || '0'); }
  catch { return 0; }
}
function setBestSurvival(t) {
  try { localStorage.setItem('vironi_besttime', String(t)); }
  catch {}
}
function getGamesPlayed() {
  try { return parseInt(localStorage.getItem('vironi_games') || '0', 10); }
  catch { return 0; }
}
function incGamesPlayed() {
  try { localStorage.setItem('vironi_games', String(getGamesPlayed() + 1)); }
  catch {}
}

// ---------- Rank System ----------
function getRank(score) {
  if (score >= 8000) return { title: 'Don', icon: '👑', color: '#FFD700', badge: 'badge-gold' };
  if (score >= 4000) return { title: 'Capo', icon: '🐺', color: '#9B59B6', badge: 'badge-purple' };
  if (score >= 1500) return { title: 'Soldier', icon: '⚔️', color: '#00E5FF', badge: 'badge-turquoise' };
  return { title: 'Associate', icon: '🔰', color: '#8888aa', badge: 'badge-purple' };
}

// ---------- Floating Text Manager ----------
class FloatingTextManager {
  constructor() {
    this.texts = [];
  }

  add(text, x, y, color = '#FFD700', size = 16) {
    this.texts.push({ text, x, y, color, size, life: 1.2, maxLife: 1.2 });
  }

  update(dt) {
    this.texts = this.texts.filter(t => {
      t.y -= 40 * dt;
      t.life -= dt;
      return t.life > 0;
    });
  }

  draw(ctx) {
    this.texts.forEach(t => {
      const alpha = t.life / t.maxLife;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `bold ${t.size}px 'Orbitron', sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = t.color;
      ctx.shadowColor = t.color;
      ctx.shadowBlur = 10;
      ctx.fillText(t.text, t.x, t.y);
      ctx.shadowBlur = 0;
      ctx.restore();
    });
  }
}

// ---------- Wave Announcement ----------
class WaveAnnouncement {
  constructor() {
    this.text = '';
    this.timer = 0;
    this.duration = 2.0;
  }

  show(wave) {
    this.text = `WAVE ${wave}`;
    this.timer = this.duration;
    Sound.waveAlert();
  }

  update(dt) {
    if (this.timer > 0) this.timer -= dt;
  }

  draw(ctx, canvasW, canvasH) {
    if (this.timer <= 0) return;
    const alpha = Math.min(1, this.timer / 0.5) * Math.min(1, (this.duration - (this.duration - this.timer)) / 0.3);
    const scale = 1 + (1 - Math.min(1, (this.duration - this.timer) / 0.3)) * 0.5;
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.font = `900 ${48 * scale}px 'Orbitron', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FF006E';
    ctx.shadowColor = '#FF006E';
    ctx.shadowBlur = 30;
    ctx.fillText(this.text, canvasW / 2, canvasH / 2);

    ctx.font = `600 ${16 * scale}px 'Orbitron', sans-serif`;
    ctx.fillStyle = '#00E5FF';
    ctx.shadowColor = '#00E5FF';
    ctx.fillText('DIFFICULTY INCREASED', canvasW / 2, canvasH / 2 + 35);

    ctx.shadowBlur = 0;
    ctx.restore();
  }
}

// ---------- CRT / Scanline Overlay ----------
function drawCRTOverlay(ctx, w, h) {
  // Scanlines
  ctx.save();
  ctx.globalAlpha = 0.04;
  for (let y = 0; y < h; y += 3) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, y, w, 1);
  }

  // Vignette
  const vignette = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.75);
  vignette.addColorStop(0, 'transparent');
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.4)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

// ---------- Damage Flash Overlay ----------
class DamageFlash {
  constructor() {
    this.timer = 0;
  }

  trigger() {
    this.timer = 0.3;
  }

  update(dt) {
    if (this.timer > 0) this.timer -= dt;
  }

  draw(ctx, w, h) {
    if (this.timer <= 0) return;
    const alpha = (this.timer / 0.3) * 0.25;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#FF006E';
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
}

// ==========================================================
// GAME CLASS
// ==========================================================
class Game {
  constructor() {
    this.state = 'menu';
    this.input = new InputHandler();
    this.player = null;
    this.obstacles = null;
    this.powerups = null;
    this.renderer = null;
    this.hud = null;
    this.canvas = null;
    this.ctx = null;
    this.lastTime = 0;
    this.animFrame = null;
    this.wrapper = null;
    this.damageCooldown = 0;

    // New systems
    this.floatingText = new FloatingTextManager();
    this.waveAnnounce = new WaveAnnouncement();
    this.damageFlash = new DamageFlash();
    this.lastDifficulty = 1;
    this.thrustSoundCooldown = 0;
  }

  init() {
    this.wrapper = document.createElement('div');
    this.wrapper.className = 'game-wrapper';

    const backBtn = document.createElement('button');
    backBtn.className = 'game-back-btn';
    backBtn.textContent = '← EXIT';
    backBtn.addEventListener('click', () => { Sound.click(); this.destroy(); });
    this.wrapper.appendChild(backBtn);

    const canvasContainer = document.createElement('div');
    canvasContainer.className = 'game-canvas-container';
    canvasContainer.id = 'game-canvas-container';

    this.canvas = document.createElement('canvas');
    this.canvas.id = 'game-canvas';
    this.canvas.width = CANVAS_W;
    this.canvas.height = CANVAS_H;
    this.ctx = this.canvas.getContext('2d');

    canvasContainer.appendChild(this.canvas);
    this.wrapper.appendChild(canvasContainer);

    // Controls help
    const controls = document.createElement('div');
    controls.className = 'controls-help';
    controls.innerHTML = `
      <span>🖱️ Move cursor to control</span>
      <span><span class="control-key">W</span><span class="control-key">A</span><span class="control-key">S</span><span class="control-key">D</span> Alt. Move</span>
      <span><span class="control-key">P</span> Pause</span>
      <span><span class="control-key">ESC</span> Exit</span>
    `;
    this.wrapper.appendChild(controls);

    document.body.appendChild(this.wrapper);

    // Responsive canvas sizing
    this._resizeCanvas();
    this._resizeHandler = () => this._resizeCanvas();
    window.addEventListener('resize', this._resizeHandler);

    this.renderer = new Renderer(this.ctx, CANVAS_W, CANVAS_H);
    this.hud = new HUD();
    
    // Play Intro first
    this.state = 'intro';
    this.intro = new GameIntro(this.ctx, CANVAS_W, CANVAS_H, () => {
      this.showMenu();
    });
    this.intro.start();

    this.input.enable(this.canvas);

    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  _resizeCanvas() {
    const container = document.getElementById('game-canvas-container');
    if (!container) return;
    const maxW = window.innerWidth - 40;
    const maxH = window.innerHeight - 120;
    const scaleX = maxW / CANVAS_W;
    const scaleY = maxH / CANVAS_H;
    const scale = Math.min(scaleX, scaleY, 1.2); // cap at 1.2x
    this.canvas.style.width = `${CANVAS_W * scale}px`;
    this.canvas.style.height = `${CANVAS_H * scale}px`;
  }

  showMenu() {
    this.state = 'menu';
    this._removeOverlay();
    const hs = getHighScore();
    const gp = getGamesPlayed();
    const bs = getBestSurvival();
    const overlay = document.createElement('div');
    overlay.className = 'game-menu-overlay';
    overlay.id = 'game-overlay';
    overlay.innerHTML = `
      <div>
        <img src="logo.png" alt="Vironi" style="width:100px;margin:0 auto var(--space-md);display:block;filter:drop-shadow(0 0 20px rgba(0,229,255,0.5));" />
      </div>
      <div class="game-menu-title">Antigravity Arena</div>
      <div class="game-menu-subtitle">Defy gravity. Survive the chaos. Rise through the ranks.</div>
      <div class="game-menu-actions">
        <button class="btn btn-primary btn-lg" id="game-start-btn">▶ START GAME</button>
      </div>
      <div style="margin-top:var(--space-xl);text-align:center;">
        <p style="color:var(--text-dim);font-size:0.8rem;">Move your <b>cursor</b> over the arena to control the player</p>
        <p style="color:var(--text-dim);font-size:0.8rem;margin-top:4px;">Or use <span class="control-key">W</span><span class="control-key">A</span><span class="control-key">S</span><span class="control-key">D</span> keys · Collect ★ stars, grab power-ups, dodge obstacles!</p>
      </div>
      ${hs > 0 ? `
        <div class="game-menu-stats" style="margin-top:var(--space-lg);">
          <div class="stat-box">
            <div class="stat-value" style="font-size:1.2rem;">${hs.toLocaleString()}</div>
            <div class="stat-label">High Score</div>
          </div>
          <div class="stat-box">
            <div class="stat-value" style="font-size:1.2rem;">${Math.floor(bs)}s</div>
            <div class="stat-label">Best Time</div>
          </div>
          <div class="stat-box">
            <div class="stat-value" style="font-size:1.2rem;">${gp}</div>
            <div class="stat-label">Games</div>
          </div>
        </div>
      ` : ''}
    `;
    this.wrapper.querySelector('.game-canvas-container').appendChild(overlay);
    document.getElementById('game-start-btn').addEventListener('click', () => {
      Sound.click();
      this.startPlaying();
    });
  }

  showPauseMenu() {
    this.state = 'paused';
    this._removeOverlay();
    Sound.click();
    const overlay = document.createElement('div');
    overlay.className = 'game-menu-overlay';
    overlay.id = 'game-overlay';
    overlay.innerHTML = `
      <div class="game-menu-title" style="font-size:2rem;">PAUSED</div>
      <div class="game-menu-actions">
        <button class="btn btn-primary" id="game-resume-btn">▶ RESUME</button>
        <button class="btn btn-secondary" id="game-restart-btn">↻ RESTART</button>
        <button class="btn btn-secondary" id="game-quit-btn" style="border-color:var(--neon-pink);color:var(--neon-pink);">✕ QUIT</button>
      </div>
    `;
    this.wrapper.querySelector('.game-canvas-container').appendChild(overlay);

    document.getElementById('game-resume-btn').addEventListener('click', () => { Sound.click(); this.resume(); });
    document.getElementById('game-restart-btn').addEventListener('click', () => { Sound.click(); this.startPlaying(); });
    document.getElementById('game-quit-btn').addEventListener('click', () => { Sound.click(); this.destroy(); });
  }

  showGameOver() {
    this.state = 'gameover';
    this._removeOverlay();
    Sound.gameOver();
    const p = this.player;
    const finalScore = Math.floor(p.score);
    const rank = getRank(finalScore);

    // Save high scores
    incGamesPlayed();
    const isNewHighScore = finalScore > getHighScore();
    if (isNewHighScore) setHighScore(finalScore);
    if (p.survivalTime > getBestSurvival()) setBestSurvival(p.survivalTime);

    const overlay = document.createElement('div');
    overlay.className = 'game-menu-overlay';
    overlay.id = 'game-overlay';
    overlay.innerHTML = `
      <div class="game-over-title">GAME OVER</div>
      <div class="game-final-score">${finalScore.toLocaleString()} PTS</div>
      ${isNewHighScore ? '<div style="font-family:var(--font-heading);font-size:0.8rem;color:var(--neon-green);letter-spacing:0.15em;margin-bottom:var(--space-md);animation:pulse-neon 1s ease infinite;">★ NEW HIGH SCORE ★</div>' : ''}
      <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-md);">
        <span style="font-size:1.5rem;">${rank.icon}</span>
        <span style="font-family:var(--font-heading);font-size:1.1rem;color:${rank.color};letter-spacing:0.1em;">RANK: ${rank.title.toUpperCase()}</span>
      </div>
      <div class="game-menu-stats">
        <div class="stat-box">
          <div class="stat-value" style="font-size:1.4rem;">${Math.floor(p.survivalTime)}s</div>
          <div class="stat-label">Survived</div>
        </div>
        <div class="stat-box">
          <div class="stat-value" style="font-size:1.4rem;">${p.starsCollected}</div>
          <div class="stat-label">Stars</div>
        </div>
        <div class="stat-box">
          <div class="stat-value" style="font-size:1.4rem;">Wave ${this.obstacles ? this.obstacles.difficulty : 1}</div>
          <div class="stat-label">Reached</div>
        </div>
      </div>
      <div style="font-size:0.75rem;color:var(--text-dim);margin-top:var(--space-md);font-family:var(--font-mono);">
        Best: ${getHighScore().toLocaleString()} pts · ${Math.floor(getBestSurvival())}s · ${getGamesPlayed()} games played
      </div>
      <div class="game-menu-actions" style="margin-top:var(--space-lg);">
        <button class="btn btn-primary btn-lg" id="game-retry-btn">↻ PLAY AGAIN</button>
        <button class="btn btn-secondary" id="game-exit-btn">← BACK TO SITE</button>
      </div>
    `;
    this.wrapper.querySelector('.game-canvas-container').appendChild(overlay);

    document.getElementById('game-retry-btn').addEventListener('click', () => { Sound.click(); this.startPlaying(); });
    document.getElementById('game-exit-btn').addEventListener('click', () => { Sound.click(); this.destroy(); });
  }

  startPlaying() {
    this._removeOverlay();
    this.state = 'playing';
    this.player = new Player(CANVAS_W / 2, CANVAS_H / 2);
    this.obstacles = new ObstacleManager(CANVAS_W, CANVAS_H);
    this.powerups = new PowerUpManager(CANVAS_W, CANVAS_H);
    this.renderer = new Renderer(this.ctx, CANVAS_W, CANVAS_H);
    this.floatingText = new FloatingTextManager();
    this.waveAnnounce = new WaveAnnouncement();
    this.damageFlash = new DamageFlash();
    this.lastDifficulty = 1;
    this.damageCooldown = 0;
    this.thrustSoundCooldown = 0;

    this.hud.destroy();
    const hudEl = this.hud.create();
    this.wrapper.querySelector('.game-canvas-container').appendChild(hudEl);
  }

  resume() {
    this._removeOverlay();
    this.state = 'playing';
    this.lastTime = performance.now();
  }

  loop(timestamp) {
    this.animFrame = requestAnimationFrame((t) => this.loop(t));

    const dt = Math.min((timestamp - this.lastTime) / 1000, 0.05);
    this.lastTime = timestamp;

    if (this.state === 'playing') {
      this.update(dt);
    }

    if (this.state !== 'intro') {
      this.render(dt);
    }
    
    this.handleGlobalInput();
  }

  update(dt) {
    const player = this.player;
    const input = this.input;

    player.update(dt, input, CANVAS_W, CANVAS_H);

    // Thrust sound (throttled)
    if (input.mouseActive || input.left || input.right || input.up || input.down) {
      this.thrustSoundCooldown -= dt;
      if (this.thrustSoundCooldown <= 0) {
        Sound.thrust();
        this.thrustSoundCooldown = 0.15;
      }
    }

    this.obstacles.update(dt);
    this.powerups.update(dt);
    this.renderer.updateParticles(dt);
    this.floatingText.update(dt);
    this.waveAnnounce.update(dt);
    this.damageFlash.update(dt);

    // Wave announcement
    if (this.obstacles.difficulty > this.lastDifficulty) {
      this.lastDifficulty = this.obstacles.difficulty;
      this.waveAnnounce.show(this.lastDifficulty);
    }

    // Damage cooldown
    if (this.damageCooldown > 0) this.damageCooldown -= dt;

    // Collision: player vs obstacles
    if (this.damageCooldown <= 0) {
      for (const obs of this.obstacles.getObstacles()) {
        let hit = false;

        if (obs.isRect) {
          hit = checkCollisionRect(player, obs);
        } else if (obs.type === 'spinner') {
          const dx = player.x - obs.x;
          const dy = player.y - obs.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < obs.armLength + player.radius) {
            hit = checkCollisionCircle(player, { x: obs.x, y: obs.y, radius: obs.armLength });
          }
        } else {
          hit = checkCollisionCircle(player, obs);
        }

        if (hit) {
          const lifeLost = player.takeDamage(obs.damage);
          this.damageCooldown = 0.5;
          this.renderer.shake(0.5);
          this.damageFlash.trigger();
          this.renderer.addExplosion(player.x, player.y, '#FF006E', 8);
          this.floatingText.add(`-${obs.damage} HP`, player.x, player.y - 30, '#FF006E', 14);

          if (lifeLost) {
            Sound.lifeLost();
          } else {
            Sound.damage();
          }

          if (!player.isAlive) {
            this.renderer.addExplosion(player.x, player.y, '#FF006E', 25);
            this.showGameOver();
            return;
          }
          break;
        }
      }
    }

    // Collision: player vs power-ups
    const pus = this.powerups.getPowerups();
    for (let i = pus.length - 1; i >= 0; i--) {
      if (checkCollisionCircle(player, pus[i])) {
        const pu = pus[i];
        switch (pu.type) {
          case 'star': {
            const pts = Math.floor(100 * player.starMultiplier);
            player.collectStar(100);
            Sound.starPickup();
            this.renderer.addPickupEffect(pu.x, pu.y, '#FFD700');
            const multiTxt = player.starMultiplier > 1 ? ` x${player.starMultiplier.toFixed(1)}` : '';
            this.floatingText.add(`+${pts}${multiTxt}`, pu.x, pu.y - 15, '#FFD700', 16);
            break;
          }
          case 'speed':
            player.activateSpeedBoost(5);
            Sound.powerUp();
            this.renderer.addPickupEffect(pu.x, pu.y, '#FF6B35');
            this.floatingText.add('⚡ SPEED BOOST!', pu.x, pu.y - 15, '#FF6B35', 14);
            break;
          case 'shield':
            player.activateShield(3);
            Sound.powerUp();
            this.renderer.addPickupEffect(pu.x, pu.y, '#00E5FF');
            this.floatingText.add('🛡 SHIELD!', pu.x, pu.y - 15, '#00E5FF', 14);
            break;
          case 'gravity':
            player.activateGravityFlip(5);
            Sound.powerUp();
            this.renderer.addPickupEffect(pu.x, pu.y, '#9B59B6');
            this.floatingText.add('🌀 GRAVITY FLIP!', pu.x, pu.y - 15, '#9B59B6', 14);
            break;
        }
        this.powerups.collect(i);
      }
    }

    // Update HUD
    this.hud.update(player, this.obstacles.difficulty);
  }

  render(dt) {
    const ctx = this.ctx;
    this.renderer.clear();
    this.renderer.drawStarfield(dt);

    if (this.state === 'playing' || this.state === 'paused') {
      for (const pu of this.powerups.getPowerups()) {
        this.renderer.drawPowerUp(pu);
      }
      for (const obs of this.obstacles.getObstacles()) {
        this.renderer.drawObstacle(obs);
      }
      this.renderer.drawPlayer(this.player);
      this.renderer.drawParticles();

      // Floating text
      this.floatingText.draw(ctx);

      // Wave announcement
      this.waveAnnounce.draw(ctx, CANVAS_W, CANVAS_H);

      // Damage flash
      this.damageFlash.draw(ctx, CANVAS_W, CANVAS_H);

      // CRT scanline overlay
      drawCRTOverlay(ctx, CANVAS_W, CANVAS_H);
    }

    this.renderer.endFrame();
  }

  handleGlobalInput() {
    if (this.input.pause) {
      if (this.state === 'playing') this.showPauseMenu();
      else if (this.state === 'paused') this.resume();
    }
    if (this.input.escape) {
      if (this.state === 'playing') this.showPauseMenu();
      else if (this.state === 'paused' || this.state === 'menu') this.destroy();
    }
  }

  _removeOverlay() {
    const overlay = document.getElementById('game-overlay');
    if (overlay) overlay.remove();
  }

  destroy() {
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    this.input.disable();
    this.hud.destroy();
    window.removeEventListener('resize', this._resizeHandler);
    if (this.wrapper && this.wrapper.parentNode) {
      this.wrapper.parentNode.removeChild(this.wrapper);
    }
    gameInstance = null;
  }
}

export function startGame() {
  if (gameInstance) return;
  gameInstance = new Game();
  gameInstance.init();
}
