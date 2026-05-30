// ============================================================
// VIRONI — Player Entity
// ============================================================

import { PHYSICS, applyThrust, applyPhysics, constrainToCanvas } from './physics.js';

export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.radius = PHYSICS.PLAYER_SIZE;
    this.health = 100;
    this.maxHealth = 100;
    this.lives = 3;
    this.score = 0;
    this.starsCollected = 0;
    this.starMultiplier = 1;
    this.lastStarTime = 0;
    this.survivalTime = 0;
    this.knockouts = 0;

    // Power-up states
    this.speedBoost = false;
    this.speedBoostTimer = 0;
    this.shield = false;
    this.shieldTimer = 0;
    this.gravityFlipped = false;
    this.gravityFlipTimer = 0;

    // Visual
    this.thrustParticles = [];
    this.invulnerable = false;
    this.invulnerableTimer = 0;
    this.trail = [];
    this.angle = 0;
  }

  update(dt, input, canvasW, canvasH) {
    const speedMult = this.speedBoost ? 2.0 : 1.0;
    let isMoving = false;

    // === MOUSE / CURSOR FOLLOWING (primary control) ===
    if (input.mouseActive) {
      const dx = input.mouseX - this.x;
      const dy = input.mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 5) { // Dead zone to prevent jitter
        // Smooth follow — lerp toward cursor with speed scaling
        const followSpeed = 8.0 * speedMult;
        const factor = Math.min(1, followSpeed * dt);
        this.vx += dx * factor * 12;
        this.vy += dy * factor * 12;
        isMoving = true;
      }
    }

    // === KEYBOARD (fallback / additional control) ===
    const thrustDt = dt;
    if (input.left)  { applyThrust(this, -thrustDt, 0, speedMult); isMoving = true; }
    if (input.right) { applyThrust(this, thrustDt, 0, speedMult); isMoving = true; }
    if (input.up)    { applyThrust(this, 0, thrustDt, speedMult); isMoving = true; }
    if (input.down)  { applyThrust(this, 0, -thrustDt, speedMult); isMoving = true; }

    // Physics
    applyPhysics(this, dt, this.gravityFlipped);
    constrainToCanvas(this, canvasW, canvasH);

    // Angle based on velocity
    this.angle = Math.atan2(this.vy, this.vx);

    // Survival time
    this.survivalTime += dt;

    // Score from survival
    this.score += dt * 10;

    // Power-up timers
    if (this.speedBoost) {
      this.speedBoostTimer -= dt;
      if (this.speedBoostTimer <= 0) this.speedBoost = false;
    }
    if (this.shield) {
      this.shieldTimer -= dt;
      if (this.shieldTimer <= 0) this.shield = false;
    }
    if (this.gravityFlipped) {
      this.gravityFlipTimer -= dt;
      if (this.gravityFlipTimer <= 0) this.gravityFlipped = false;
    }
    if (this.invulnerable) {
      this.invulnerableTimer -= dt;
      if (this.invulnerableTimer <= 0) this.invulnerable = false;
    }

    // Star multiplier decay
    if (Date.now() - this.lastStarTime > 2000) {
      this.starMultiplier = 1;
    }

    // Trail
    this.trail.unshift({ x: this.x, y: this.y, age: 0 });
    if (this.trail.length > 15) this.trail.pop();
    this.trail.forEach(p => p.age += dt);

    // Thrust particles — emit when moving (mouse or keyboard)
    if (isMoving) {
      this._emitThrustParticleFromVelocity();
    }
    this.thrustParticles = this.thrustParticles.filter(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      return p.life > 0;
    });
  }

  takeDamage(amount) {
    if (this.shield || this.invulnerable) return false;
    this.health -= amount;
    if (this.health <= 0) {
      this.health = 0;
      this.lives--;
      if (this.lives > 0) {
        this.health = this.maxHealth;
        this.invulnerable = true;
        this.invulnerableTimer = 2.0; // 2s invulnerability after respawn
      }
      return true; // life lost
    }
    return false;
  }

  collectStar(points = 100) {
    const now = Date.now();
    if (now - this.lastStarTime < 2000) {
      this.starMultiplier = Math.min(this.starMultiplier + 0.5, 5);
    }
    this.lastStarTime = now;
    this.starsCollected++;
    this.score += points * this.starMultiplier;
  }

  activateSpeedBoost(duration = 5) {
    this.speedBoost = true;
    this.speedBoostTimer = duration;
  }

  activateShield(duration = 3) {
    this.shield = true;
    this.shieldTimer = duration;
  }

  activateGravityFlip(duration = 5) {
    this.gravityFlipped = true;
    this.gravityFlipTimer = duration;
  }

  get isAlive() {
    return this.lives > 0;
  }

  _emitThrustParticleFromVelocity() {
    const px = this.x + (Math.random() - 0.5) * 10;
    const py = this.y + (Math.random() - 0.5) * 10;
    const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    if (speed < 10) return; // only emit if actually moving

    // Emit particles opposite to movement direction
    const nx = -this.vx / speed;
    const ny = -this.vy / speed;
    const pvx = nx * (80 + Math.random() * 60) + (Math.random() - 0.5) * 40;
    const pvy = ny * (80 + Math.random() * 60) + (Math.random() - 0.5) * 40;

    this.thrustParticles.push({
      x: px, y: py,
      vx: pvx, vy: pvy,
      life: 0.3 + Math.random() * 0.3,
      size: 2 + Math.random() * 3,
      color: this.speedBoost ? '#FF6B35' : '#00E5FF',
    });
  }
}
