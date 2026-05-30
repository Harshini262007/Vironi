// ============================================================
// VIRONI — Power-ups System
// ============================================================

export class PowerUpManager {
  constructor(canvasW, canvasH) {
    this.canvasW = canvasW;
    this.canvasH = canvasH;
    this.powerups = [];
    this.spawnTimer = 3;
  }

  update(dt) {
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawn();
      this.spawnTimer = 6 + Math.random() * 8;
    }

    this.powerups.forEach(pu => {
      pu.age += dt;
      pu.bobPhase += dt * 2;
      pu.glowPhase += dt * 3;

      // Gentle floating motion
      pu.y += Math.sin(pu.bobPhase) * 0.5;
      pu.x += pu.vx * dt;
      pu.y += pu.vy * dt;
    });

    // Remove old power-ups (30s lifetime)
    this.powerups = this.powerups.filter(pu => pu.age < 30);
  }

  spawn() {
    const types = ['star', 'star', 'star', 'speed', 'shield', 'gravity'];
    const type = types[Math.floor(Math.random() * types.length)];

    const margin = 60;
    const x = margin + Math.random() * (this.canvasW - margin * 2);
    const y = margin + Math.random() * (this.canvasH - margin * 2);

    let color, icon, radius;
    switch (type) {
      case 'star':
        color = '#FFD700';
        icon = '⭐';
        radius = 12;
        break;
      case 'speed':
        color = '#FF6B35';
        icon = '⚡';
        radius = 15;
        break;
      case 'shield':
        color = '#00E5FF';
        icon = '🛡';
        radius = 15;
        break;
      case 'gravity':
        color = '#9B59B6';
        icon = '🌀';
        radius = 15;
        break;
    }

    this.powerups.push({
      type,
      x, y,
      vx: (Math.random() - 0.5) * 15,
      vy: (Math.random() - 0.5) * 15,
      radius,
      color,
      icon,
      age: 0,
      bobPhase: Math.random() * Math.PI * 2,
      glowPhase: Math.random() * Math.PI * 2,
    });
  }

  collect(index) {
    this.powerups.splice(index, 1);
  }

  getPowerups() {
    return this.powerups;
  }

  reset() {
    this.powerups = [];
    this.spawnTimer = 3;
  }
}
