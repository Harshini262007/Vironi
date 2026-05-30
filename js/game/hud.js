// ============================================================
// VIRONI — Game HUD
// ============================================================

export class HUD {
  constructor() {
    this.container = null;
  }

  create() {
    this.container = document.createElement('div');
    this.container.className = 'game-hud';
    this.container.innerHTML = `
      <div class="hud-left">
        <div>
          <div class="hud-label">Health</div>
          <div class="health-bar-container">
            <div class="health-bar" id="hud-health-bar"></div>
          </div>
        </div>
        <div>
          <div class="hud-label">Lives</div>
          <div class="hud-lives" id="hud-lives"></div>
        </div>
        <div class="hud-powerups" id="hud-powerups"></div>
      </div>
      <div class="hud-center">
        <div class="hud-label">Score</div>
        <div class="hud-value hud-score" id="hud-score">0</div>
        <div style="display:flex;gap:var(--space-md);">
          <div style="text-align:center;">
            <div class="hud-label">Stars</div>
            <div class="hud-value" id="hud-stars" style="font-size:1rem;">0</div>
          </div>
          <div style="text-align:center;">
            <div class="hud-label">Multi</div>
            <div class="hud-value" id="hud-multi" style="font-size:1rem;color:var(--neon-gold);">x1</div>
          </div>
        </div>
      </div>
      <div class="hud-right">
        <div>
          <div class="hud-label">Time</div>
          <div class="hud-value" id="hud-time">0:00</div>
        </div>
        <div>
          <div class="hud-label">Difficulty</div>
          <div class="hud-value" id="hud-difficulty" style="font-size:1rem;">1</div>
        </div>
      </div>
    `;
    return this.container;
  }

  update(player, difficulty) {
    // Score
    const scoreEl = document.getElementById('hud-score');
    if (scoreEl) scoreEl.textContent = Math.floor(player.score).toLocaleString();

    // Health bar
    const healthBar = document.getElementById('hud-health-bar');
    if (healthBar) {
      const pct = (player.health / player.maxHealth) * 100;
      healthBar.style.width = pct + '%';
      healthBar.className = `health-bar${pct <= 30 ? ' low' : ''}`;
    }

    // Lives
    const livesEl = document.getElementById('hud-lives');
    if (livesEl) {
      let html = '';
      for (let i = 0; i < 3; i++) {
        html += `<div class="life-icon${i >= player.lives ? ' lost' : ''}"></div>`;
      }
      livesEl.innerHTML = html;
    }

    // Stars
    const starsEl = document.getElementById('hud-stars');
    if (starsEl) starsEl.textContent = player.starsCollected;

    // Multiplier
    const multiEl = document.getElementById('hud-multi');
    if (multiEl) multiEl.textContent = `x${player.starMultiplier.toFixed(1)}`;

    // Time
    const timeEl = document.getElementById('hud-time');
    if (timeEl) {
      const mins = Math.floor(player.survivalTime / 60);
      const secs = Math.floor(player.survivalTime % 60);
      timeEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // Difficulty
    const diffEl = document.getElementById('hud-difficulty');
    if (diffEl) diffEl.textContent = difficulty;

    // Power-up indicators
    const puEl = document.getElementById('hud-powerups');
    if (puEl) {
      let html = '';
      if (player.speedBoost) {
        const pct = (player.speedBoostTimer / 5) * 100;
        html += `<div class="powerup-indicator active"><span class="pu-icon pu-speed"></span><div class="powerup-timer"><div class="powerup-timer-fill" style="width:${pct}%"></div></div></div>`;
      }
      if (player.shield) {
        const pct = (player.shieldTimer / 3) * 100;
        html += `<div class="powerup-indicator active"><span class="pu-icon pu-shield"></span><div class="powerup-timer"><div class="powerup-timer-fill" style="width:${pct}%"></div></div></div>`;
      }
      if (player.gravityFlipped) {
        const pct = (player.gravityFlipTimer / 5) * 100;
        html += `<div class="powerup-indicator active"><span class="pu-icon pu-gravity"></span><div class="powerup-timer"><div class="powerup-timer-fill" style="width:${pct}%"></div></div></div>`;
      }
      puEl.innerHTML = html;
    }
  }

  destroy() {
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }
  }
}
