// ============================================================
// VIRONI — Cinematic Intro: Wolf Particle Morphing
// ============================================================
// Loads the actual logo.png, samples bright pixel positions,
// and morphs scattered neon particles into the exact wolf
// silhouette. Circuit traces, glowing eyes, energy burst.
// ============================================================

export class GameIntro {
  constructor(ctx, canvasW, canvasH, onComplete) {
    this.ctx = ctx;
    this.w = canvasW;
    this.h = canvasH;
    this.onComplete = onComplete;
    this.startTime = 0;
    this.elapsed = 0;
    this.finished = false;
    this.ready = false;

    // Timings (seconds)
    this.T = {
      scatter:   0.0,   // 0.0–1.8  particles swirl
      converge:  1.8,   // 1.8–4.2  particles morph into wolf
      solidify:  3.8,   // logo image starts fading in
      burst:     4.4,   // energy burst
      text:      4.8,   // VIRONI text
      hold:      6.2,   // hold
      end:       7.0,   // fade out → menu
    };

    this.particles = [];
    this.burstParticles = [];
    this.burstTriggered = false;
    this.shakeAmount = 0;
    this.flashAlpha = 0;
    this.logoImage = null;
    this.logoAlpha = 0;

    // Pre-load logo and sample points
    this._loadLogo();
  }

  // ─── Load logo & sample points ────────────────────────────

  _loadLogo() {
    const img = new Image();
    img.onload = () => {
      this.logoImage = img;
      this._sampleLogoPoints(img);
      this.ready = true;
    };
    img.onerror = () => {
      // Fallback: generate a basic scatter if logo fails
      this._generateFallbackPoints();
      this.ready = true;
    };
    img.src = 'logo.png';
  }

  _sampleLogoPoints(img) {
    // Draw logo onto an offscreen canvas to read pixel data
    const sampleW = 200;
    const sampleH = 200;
    const offCanvas = document.createElement('canvas');
    offCanvas.width = sampleW;
    offCanvas.height = sampleH;
    const offCtx = offCanvas.getContext('2d');
    offCtx.drawImage(img, 0, 0, sampleW, sampleH);
    const imageData = offCtx.getImageData(0, 0, sampleW, sampleH);
    const data = imageData.data;

    // Collect all bright pixels (non-background)
    const brightPixels = [];
    for (let y = 0; y < sampleH; y++) {
      for (let x = 0; x < sampleW; x++) {
        const idx = (y * sampleW + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];
        const brightness = (r + g + b) / 3;

        // Only sample pixels that are bright enough and not transparent
        if (a > 100 && brightness > 30) {
          brightPixels.push({
            x: x / sampleW,  // Normalized 0–1
            y: y / sampleH,
            r, g, b, brightness
          });
        }
      }
    }

    // Randomly sample ~600 particles from bright pixels
    const TARGET_COUNT = 600;
    const step = Math.max(1, Math.floor(brightPixels.length / TARGET_COUNT));
    
    // Shuffle for random sampling
    for (let i = brightPixels.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [brightPixels[i], brightPixels[j]] = [brightPixels[j], brightPixels[i]];
    }

    const sampled = brightPixels.slice(0, TARGET_COUNT);

    // Build the display area for the wolf — centered, large
    const displaySize = Math.min(this.w, this.h) * 0.7;
    const offsetX = (this.w - displaySize) / 2;
    const offsetY = (this.h - displaySize) / 2 - 20;

    this.logoRect = { x: offsetX, y: offsetY, w: displaySize, h: displaySize };

    sampled.forEach((px, i) => {
      // Target position (on-wolf)
      const tx = offsetX + px.x * displaySize;
      const ty = offsetY + px.y * displaySize;

      // Random starting position (scattered from center)
      const angle = Math.random() * Math.PI * 2;
      const dist = 250 + Math.random() * 400;
      const sx = this.w / 2 + Math.cos(angle) * dist;
      const sy = this.h / 2 + Math.sin(angle) * dist;

      // Determine color from the pixel — tint toward neon palette
      let color;
      if (px.b > px.r && px.b > px.g) {
        // Blueish → cyan
        color = `rgba(0, ${180 + Math.floor(Math.random() * 75)}, 255, 1)`;
      } else if (px.r > px.b && px.r > 100) {
        // Reddish/pinkish → purple
        color = `rgba(${130 + Math.floor(Math.random() * 50)}, 89, ${160 + Math.floor(Math.random() * 60)}, 1)`;
      } else if (px.g > px.r) {
        color = `rgba(0, ${200 + Math.floor(Math.random() * 55)}, ${200 + Math.floor(Math.random() * 55)}, 1)`;
      } else {
        color = Math.random() > 0.5 ? '#00e5ff' : '#9b59b6';
      }

      this.particles.push({
        x: sx, y: sy,
        sx, sy,       // start
        tx, ty,       // target (wolf position)
        vx: (Math.random() - 0.5) * 2.5,
        vy: (Math.random() - 0.5) * 2.5,
        orbitSpeed: 0.3 + Math.random() * 1.2,
        orbitPhase: Math.random() * Math.PI * 2,
        size: 1 + Math.random() * 2.5,
        color,
        alpha: 0.4 + Math.random() * 0.6,
        delay: Math.random() * 0.8,
        trail: [],
        idx: i,
      });
    });
  }

  _generateFallbackPoints() {
    // If logo fails to load, create a simple circle of points
    const cx = this.w / 2;
    const cy = this.h / 2;
    this.logoRect = { x: cx - 150, y: cy - 150, w: 300, h: 300 };
    for (let i = 0; i < 300; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * 120;
      const tx = cx + Math.cos(angle) * r;
      const ty = cy + Math.sin(angle) * r;
      const sa = Math.random() * Math.PI * 2;
      const sd = 250 + Math.random() * 300;
      this.particles.push({
        x: cx + Math.cos(sa) * sd,
        y: cy + Math.sin(sa) * sd,
        sx: cx + Math.cos(sa) * sd,
        sy: cy + Math.sin(sa) * sd,
        tx, ty,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        orbitSpeed: 0.5 + Math.random(),
        orbitPhase: Math.random() * Math.PI * 2,
        size: 1.5 + Math.random() * 2,
        color: Math.random() > 0.5 ? '#00e5ff' : '#9b59b6',
        alpha: 0.5 + Math.random() * 0.5,
        delay: Math.random() * 0.6,
        trail: [],
        idx: i,
      });
    }
  }

  // ─── Lifecycle ────────────────────────────────────────────

  start() {
    this.startTime = performance.now();
    this._animate();
  }

  _animate() {
    if (this.finished) return;
    this.elapsed = (performance.now() - this.startTime) / 1000;

    if (!this.ready) {
      // Still loading logo — draw black screen
      this.ctx.fillStyle = '#000';
      this.ctx.fillRect(0, 0, this.w, this.h);
      requestAnimationFrame(() => this._animate());
      return;
    }

    this._update();
    this._draw();

    if (this.elapsed > this.T.end) {
      this.finished = true;
      this.onComplete();
      return;
    }
    requestAnimationFrame(() => this._animate());
  }

  // ─── Update ───────────────────────────────────────────────

  _update() {
    const t = this.elapsed;
    const T = this.T;

    // ── Particle positions ──
    this.particles.forEach(p => {
      if (t < T.converge) {
        // Scatter phase — orbit / drift
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.997;
        p.vy *= 0.997;
        const orbitT = t * p.orbitSpeed + p.orbitPhase;
        p.x += Math.cos(orbitT) * 0.6;
        p.y += Math.sin(orbitT) * 0.6;
        p.sx = p.x;
        p.sy = p.y;
      } else {
        // Converge toward wolf position
        const raw = (t - T.converge - p.delay) / (T.burst - T.converge - p.delay);
        const progress = Math.max(0, Math.min(1, raw));
        const ease = this._easeOutExpo(progress);
        p.x = p.sx + (p.tx - p.sx) * ease;
        p.y = p.sy + (p.ty - p.sy) * ease;
      }

      // Trail
      if (t > T.converge * 0.8 && t < T.burst + 0.3) {
        p.trail.push({ x: p.x, y: p.y, life: 1.0 });
        if (p.trail.length > 8) p.trail.shift();
      }
      p.trail.forEach(tr => tr.life -= 0.08);
      p.trail = p.trail.filter(tr => tr.life > 0);
    });

    // ── Logo fade-in (actual image) ──
    if (t > T.solidify) {
      this.logoAlpha = Math.min(1, (t - T.solidify) / 1.2);
    }

    // ── Energy burst ──
    if (t > T.burst && !this.burstTriggered) {
      this._triggerBurst();
      this.burstTriggered = true;
    }
    if (t > T.burst) {
      const bp = Math.min(1, (t - T.burst) / 0.8);
      this.shakeAmount = Math.max(0, (1 - bp) * 8);
      this.flashAlpha = Math.max(0, (1 - bp * 2.5) * 0.5);
    }

    // Update burst particles
    this.burstParticles.forEach(bp => {
      bp.x += bp.vx;
      bp.y += bp.vy;
      bp.vx *= 0.96;
      bp.vy *= 0.96;
      bp.life -= 0.014;
    });
    this.burstParticles = this.burstParticles.filter(bp => bp.life > 0);
  }

  _easeOutExpo(x) {
    return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
  }

  _triggerBurst() {
    const cx = this.w / 2;
    const cy = this.h / 2 - 20;
    for (let i = 0; i < 100; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 10;
      this.burstParticles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        color: Math.random() > 0.4 ? '#00e5ff' : '#9b59b6',
        size: 1 + Math.random() * 3,
      });
    }
  }

  // ─── Draw ─────────────────────────────────────────────────

  _draw() {
    const ctx = this.ctx;
    const t = this.elapsed;
    const T = this.T;

    ctx.save();

    // Screen shake
    if (this.shakeAmount > 0) {
      ctx.translate(
        (Math.random() - 0.5) * this.shakeAmount,
        (Math.random() - 0.5) * this.shakeAmount
      );
    }

    // ── Background ──
    const bgGrad = ctx.createRadialGradient(
      this.w / 2, this.h / 2, 0,
      this.w / 2, this.h / 2, this.w * 0.7
    );
    bgGrad.addColorStop(0, '#08081a');
    bgGrad.addColorStop(0.5, '#050510');
    bgGrad.addColorStop(1, '#000000');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(-10, -10, this.w + 20, this.h + 20);

    // ── Ambient glow behind wolf ──
    if (t > T.converge) {
      const glowProg = Math.min(1, (t - T.converge) / 2);
      const cx = this.w / 2;
      const cy = this.h / 2 - 20;
      const aGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 200);
      aGrad.addColorStop(0, `rgba(0, 229, 255, ${0.08 * glowProg})`);
      aGrad.addColorStop(0.4, `rgba(155, 89, 182, ${0.04 * glowProg})`);
      aGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = aGrad;
      ctx.fillRect(0, 0, this.w, this.h);
    }

    // ── Particle trails ──
    this.particles.forEach(p => {
      p.trail.forEach(tr => {
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, p.size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = tr.life * 0.2;
        ctx.fill();
      });
    });
    ctx.globalAlpha = 1;

    // ── Particles ──
    this.particles.forEach(p => {
      const pulse = 0.7 + Math.sin(t * 5 + p.idx * 0.3) * 0.3;
      const sz = p.size * pulse;

      // Soft glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz * 4, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.03 * p.alpha;
      ctx.fill();

      // Core particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, sz, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha * pulse;
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
    ctx.globalAlpha = 1;

    // ── Connecting lines between nearby particles (during converge) ──
    if (t > T.converge && t < T.burst + 0.5) {
      const lineProg = Math.min(1, (t - T.converge) / 1.5);
      ctx.save();
      ctx.lineWidth = 0.4;
      const ps = this.particles;
      // Only check a subset for performance
      for (let i = 0; i < ps.length; i += 3) {
        for (let j = i + 3; j < ps.length; j += 3) {
          const dx = ps[i].x - ps[j].x;
          const dy = ps[i].y - ps[j].y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 2000) {
            ctx.globalAlpha = (1 - dist2 / 2000) * 0.1 * lineProg;
            ctx.strokeStyle = ps[i].color;
            ctx.beginPath();
            ctx.moveTo(ps[i].x, ps[i].y);
            ctx.lineTo(ps[j].x, ps[j].y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // ── Actual logo image fading in on top ──
    if (this.logoAlpha > 0 && this.logoImage && this.logoRect) {
      ctx.save();
      ctx.globalAlpha = this.logoAlpha * 0.9;

      // Draw with a glow effect
      ctx.shadowBlur = 30;
      ctx.shadowColor = 'rgba(0, 229, 255, 0.5)';
      ctx.drawImage(
        this.logoImage,
        this.logoRect.x, this.logoRect.y,
        this.logoRect.w, this.logoRect.h
      );

      // Second pass for extra glow
      ctx.globalAlpha = this.logoAlpha * 0.15;
      ctx.shadowBlur = 60;
      ctx.shadowColor = 'rgba(155, 89, 182, 0.6)';
      ctx.drawImage(
        this.logoImage,
        this.logoRect.x, this.logoRect.y,
        this.logoRect.w, this.logoRect.h
      );

      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // ── Burst particles ──
    this.burstParticles.forEach(bp => {
      // Streak
      ctx.beginPath();
      ctx.moveTo(bp.x, bp.y);
      ctx.lineTo(bp.x - bp.vx * 4, bp.y - bp.vy * 4);
      ctx.strokeStyle = bp.color;
      ctx.lineWidth = bp.size * 0.8;
      ctx.globalAlpha = bp.life * 0.6;
      ctx.shadowBlur = 8;
      ctx.shadowColor = bp.color;
      ctx.stroke();

      // Dot
      ctx.beginPath();
      ctx.arc(bp.x, bp.y, bp.size, 0, Math.PI * 2);
      ctx.fillStyle = bp.color;
      ctx.globalAlpha = bp.life;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
    ctx.globalAlpha = 1;

    // ── Flash overlay ──
    if (this.flashAlpha > 0) {
      ctx.fillStyle = `rgba(0, 229, 255, ${this.flashAlpha})`;
      ctx.fillRect(0, 0, this.w, this.h);
    }

    // ── "VIRONI" text (from logo already has it, but add subtitle) ──
    if (t > T.text) {
      const textProg = Math.min(1, (t - T.text) / 1.0);
      ctx.save();
      ctx.globalAlpha = textProg;

      // Subtitle under the logo
      ctx.font = "500 13px 'Rajdhani', sans-serif";
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(155, 89, 182, 0.7)';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#9b59b6';
      ctx.fillText(
        'D E F Y   G R A V I T Y  ·  D O M I N A T E   T H E   A R E N A',
        this.w / 2,
        this.logoRect.y + this.logoRect.h + 20
      );
      ctx.shadowBlur = 0;
      ctx.restore();
    }

    // ── Fade out ──
    if (t > T.hold) {
      const fadeOut = Math.min(1, (t - T.hold) / (T.end - T.hold));
      ctx.fillStyle = `rgba(0, 0, 0, ${fadeOut})`;
      ctx.fillRect(0, 0, this.w, this.h);
    }

    // ── Scanlines + vignette ──
    this._drawOverlay(ctx);

    ctx.restore();
  }

  _drawOverlay(ctx) {
    ctx.save();
    // Scanlines
    ctx.globalAlpha = 0.025;
    ctx.fillStyle = '#000';
    for (let y = 0; y < this.h; y += 3) {
      ctx.fillRect(0, y, this.w, 1);
    }
    // Vignette
    const vig = ctx.createRadialGradient(
      this.w / 2, this.h / 2, this.w * 0.2,
      this.w / 2, this.h / 2, this.w * 0.7
    );
    vig.addColorStop(0, 'transparent');
    vig.addColorStop(1, 'rgba(0, 0, 0, 0.45)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, this.w, this.h);
    ctx.restore();
  }
}
