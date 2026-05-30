// ============================================================
// VIRONI — Canvas Renderer
// ============================================================

export class Renderer {
  constructor(ctx, canvasW, canvasH) {
    this.ctx = ctx;
    this.w = canvasW;
    this.h = canvasH;
    this.stars = this._generateStarfield(200);
    this.particles = [];
    this.screenShake = 0;
  }

  clear() {
    const ctx = this.ctx;

    // Apply screen shake
    if (this.screenShake > 0) {
      const sx = (Math.random() - 0.5) * this.screenShake * 8;
      const sy = (Math.random() - 0.5) * this.screenShake * 8;
      ctx.save();
      ctx.translate(sx, sy);
      this.screenShake *= 0.9;
      if (this.screenShake < 0.01) this.screenShake = 0;
    }

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 0, this.h);
    grad.addColorStop(0, '#050510');
    grad.addColorStop(0.5, '#0a0a1a');
    grad.addColorStop(1, '#080818');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.w, this.h);
  }

  drawStarfield(dt) {
    const ctx = this.ctx;
    this.stars.forEach(star => {
      star.twinklePhase += dt * star.twinkleSpeed;
      const alpha = 0.3 + Math.sin(star.twinklePhase) * 0.3;
      ctx.fillStyle = `rgba(${star.color}, ${alpha})`;
      ctx.fillRect(star.x, star.y, star.size, star.size);
    });
  }

  drawPlayer(player) {
    const ctx = this.ctx;
    const { x, y, radius } = player;

    // Trail
    player.trail.forEach((p, i) => {
      const alpha = (1 - i / player.trail.length) * 0.25;
      const size = radius * (1 - i / player.trail.length) * 0.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fillStyle = player.speedBoost
        ? `rgba(255, 107, 53, ${alpha})`
        : `rgba(0, 229, 255, ${alpha})`;
      ctx.fill();
    });

    // Thrust particles
    player.thrustParticles.forEach(p => {
      const alpha = p.life / 0.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.floor(alpha * 255).toString(16).padStart(2, '0');
      ctx.fill();
    });

    // Shield effect
    if (player.shield) {
      ctx.beginPath();
      ctx.arc(x, y, radius + 12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.5)';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#00E5FF';
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Player body — neon wolf-eye shape
    ctx.save();
    ctx.translate(x, y);

    // Invulnerability flash
    if (player.invulnerable && Math.floor(Date.now() / 100) % 2 === 0) {
      ctx.globalAlpha = 0.4;
    }

    // Outer glow
    ctx.shadowColor = player.speedBoost ? '#FF6B35' : '#00E5FF';
    ctx.shadowBlur = 15;

    // Main body
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    const bodyGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    bodyGrad.addColorStop(0, player.speedBoost ? '#FF6B35' : '#00E5FF');
    bodyGrad.addColorStop(0.6, player.speedBoost ? '#CC5500' : '#0088AA');
    bodyGrad.addColorStop(1, 'rgba(0,0,0,0.3)');
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Inner core
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = player.gravityFlipped ? '#9B59B6' : '#FFFFFF';
    ctx.globalAlpha = ctx.globalAlpha * 0.8;
    ctx.fill();

    // Eyes (wolf-like)
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 5;
    ctx.shadowColor = '#00E5FF';
    const eyeOffset = radius * 0.3;
    [-1, 1].forEach(side => {
      ctx.beginPath();
      ctx.arc(side * eyeOffset, -radius * 0.15, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#00E5FF';
      ctx.fill();
    });

    ctx.shadowBlur = 0;
    ctx.restore();
  }

  drawObstacle(obs) {
    const ctx = this.ctx;

    switch (obs.type) {
      case 'platform':
        this._drawPlatform(obs);
        break;
      case 'asteroid':
        this._drawAsteroid(obs);
        break;
      case 'laser':
        this._drawLaser(obs);
        break;
      case 'spinner':
        this._drawSpinner(obs);
        break;
    }
  }

  _drawPlatform(obs) {
    const ctx = this.ctx;
    ctx.save();
    ctx.shadowColor = obs.color;
    ctx.shadowBlur = 12;
    ctx.fillStyle = obs.color + '33';
    ctx.fillRect(obs.x, obs.y, obs.w, obs.h);
    ctx.strokeStyle = obs.color;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(obs.x, obs.y, obs.w, obs.h);
    ctx.shadowBlur = 0;

    // Circuit lines
    ctx.strokeStyle = obs.color + '55';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < obs.w; i += 15) {
      ctx.beginPath();
      ctx.moveTo(obs.x + i, obs.y);
      ctx.lineTo(obs.x + i, obs.y + obs.h);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawAsteroid(obs) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(obs.x, obs.y);
    ctx.rotate(obs.rotation);

    // Draw jagged asteroid
    ctx.beginPath();
    obs.vertices.forEach((v, i) => {
      const px = Math.cos(v.angle) * v.r;
      const py = Math.sin(v.angle) * v.r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();

    ctx.fillStyle = 'rgba(20, 60, 60, 0.6)';
    ctx.fill();
    ctx.shadowColor = obs.color;
    ctx.shadowBlur = 10;
    ctx.strokeStyle = obs.color;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.restore();
  }

  _drawLaser(obs) {
    const ctx = this.ctx;
    const pulse = Math.sin(obs.pulsePhase) * 0.4 + 0.6;

    ctx.save();
    ctx.globalAlpha = pulse;
    ctx.shadowColor = obs.color;
    ctx.shadowBlur = 20;
    ctx.fillStyle = obs.color;
    ctx.fillRect(obs.x, obs.y, obs.w, obs.h);

    // Wider glow
    ctx.globalAlpha = pulse * 0.3;
    if (obs.w > obs.h) {
      // horizontal
      ctx.fillRect(obs.x, obs.y - 4, obs.w, obs.h + 8);
    } else {
      // vertical
      ctx.fillRect(obs.x - 4, obs.y, obs.w + 8, obs.h);
    }

    ctx.shadowBlur = 0;
    ctx.restore();
  }

  _drawSpinner(obs) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(obs.x, obs.y);
    ctx.rotate(obs.rotation);

    // Center hub
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fillStyle = obs.color;
    ctx.shadowColor = obs.color;
    ctx.shadowBlur = 15;
    ctx.fill();

    // Arms
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate(i * Math.PI / 2);
      ctx.fillStyle = obs.color + 'AA';
      ctx.fillRect(-obs.armWidth / 2, 0, obs.armWidth, obs.armLength);
      ctx.restore();
    }

    ctx.shadowBlur = 0;
    ctx.restore();
  }

  drawPowerUp(pu) {
    const ctx = this.ctx;
    const bob = Math.sin(pu.bobPhase) * 4;
    const glow = Math.sin(pu.glowPhase) * 0.3 + 0.7;

    ctx.save();
    ctx.translate(pu.x, pu.y + bob);

    // Outer glow
    ctx.beginPath();
    ctx.arc(0, 0, pu.radius + 5, 0, Math.PI * 2);
    ctx.fillStyle = pu.color + Math.floor(glow * 40).toString(16).padStart(2, '0');
    ctx.fill();

    // Body
    ctx.beginPath();
    ctx.arc(0, 0, pu.radius, 0, Math.PI * 2);
    ctx.shadowColor = pu.color;
    ctx.shadowBlur = 15;
    ctx.fillStyle = pu.color + '44';
    ctx.fill();
    ctx.strokeStyle = pu.color;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Icon text
    ctx.shadowBlur = 0;
    ctx.font = `${pu.radius}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFF';
    const iconMap = { star: '★', speed: '⚡', shield: '◆', gravity: '◎' };
    ctx.fillText(iconMap[pu.type] || '?', 0, 1);

    ctx.restore();
  }

  addExplosion(x, y, color = '#FF006E', count = 12) {
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const speed = 80 + Math.random() * 150;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.4 + Math.random() * 0.5,
        maxLife: 0.4 + Math.random() * 0.5,
        size: 2 + Math.random() * 4,
        color,
      });
    }
  }

  addPickupEffect(x, y, color = '#FFD700') {
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * 60,
        vy: Math.sin(angle) * 60 - 40,
        life: 0.5,
        maxLife: 0.5,
        size: 3,
        color,
      });
    }
  }

  updateParticles(dt) {
    this.particles = this.particles.filter(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      return p.life > 0;
    });
  }

  drawParticles() {
    const ctx = this.ctx;
    this.particles.forEach(p => {
      const alpha = p.life / p.maxLife;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.floor(alpha * 255).toString(16).padStart(2, '0');
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 6;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }

  endFrame() {
    // Restore from screen shake
    if (this.screenShake > 0 || this._wasShaking) {
      this.ctx.restore();
      this._wasShaking = this.screenShake > 0;
    }
  }

  shake(intensity = 0.5) {
    this.screenShake = Math.max(this.screenShake, intensity);
  }

  _generateStarfield(count) {
    const stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        size: Math.random() < 0.8 ? 1 : 2,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.5 + Math.random() * 2,
        color: ['200,200,255', '100,200,255', '200,150,255'][Math.floor(Math.random() * 3)],
      });
    }
    return stars;
  }
}
