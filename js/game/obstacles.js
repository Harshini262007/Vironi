// ============================================================
// VIRONI — Obstacles System
// ============================================================

export class ObstacleManager {
  constructor(canvasW, canvasH) {
    this.canvasW = canvasW;
    this.canvasH = canvasH;
    this.obstacles = [];
    this.spawnTimer = 0;
    this.difficulty = 1;
    this.difficultyTimer = 0;
  }

  update(dt) {
    this.difficultyTimer += dt;
    this.difficulty = 1 + Math.floor(this.difficultyTimer / 15); // Increase every 15s

    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawn();
      this.spawnTimer = Math.max(0.8, 3.0 - this.difficulty * 0.3);
    }

    // Update obstacles
    this.obstacles.forEach(obs => {
      obs.x += obs.vx * dt;
      obs.y += obs.vy * dt;
      obs.age += dt;
      if (obs.type === 'asteroid') {
        obs.rotation += obs.rotSpeed * dt;
      }
      if (obs.type === 'laser') {
        obs.pulsePhase += dt * 4;
      }
      if (obs.type === 'spinner') {
        obs.rotation += obs.rotSpeed * dt;
      }
    });

    // Remove out-of-bounds
    this.obstacles = this.obstacles.filter(obs =>
      obs.x > -100 && obs.x < this.canvasW + 100 &&
      obs.y > -100 && obs.y < this.canvasH + 100
    );
  }

  spawn() {
    const types = ['platform', 'asteroid', 'asteroid'];
    if (this.difficulty >= 2) types.push('laser', 'asteroid');
    if (this.difficulty >= 3) types.push('spinner', 'laser');

    const type = types[Math.floor(Math.random() * types.length)];

    switch (type) {
      case 'platform':
        this._spawnPlatform();
        break;
      case 'asteroid':
        this._spawnAsteroid();
        break;
      case 'laser':
        this._spawnLaser();
        break;
      case 'spinner':
        this._spawnSpinner();
        break;
    }
  }

  _spawnPlatform() {
    const w = 80 + Math.random() * 120;
    const h = 12 + Math.random() * 8;
    const side = Math.random() < 0.5 ? 'left' : 'right';
    this.obstacles.push({
      type: 'platform',
      x: side === 'left' ? -w : this.canvasW,
      y: 50 + Math.random() * (this.canvasH - 100),
      w: w,
      h: h,
      vx: (side === 'left' ? 1 : -1) * (40 + Math.random() * 60),
      vy: (Math.random() - 0.5) * 20,
      radius: 0, // uses rect collision
      isRect: true,
      color: `hsl(${280 + Math.random() * 40}, 70%, 50%)`,
      age: 0,
      damage: 15,
    });
  }

  _spawnAsteroid() {
    const r = 12 + Math.random() * 20;
    const side = Math.floor(Math.random() * 4); // 0=top, 1=right, 2=bottom, 3=left
    let x, y, vx, vy;

    switch (side) {
      case 0: // top
        x = Math.random() * this.canvasW;
        y = -r;
        vx = (Math.random() - 0.5) * 80;
        vy = 50 + Math.random() * 80;
        break;
      case 1: // right
        x = this.canvasW + r;
        y = Math.random() * this.canvasH;
        vx = -(50 + Math.random() * 80);
        vy = (Math.random() - 0.5) * 80;
        break;
      case 2: // bottom
        x = Math.random() * this.canvasW;
        y = this.canvasH + r;
        vx = (Math.random() - 0.5) * 80;
        vy = -(50 + Math.random() * 80);
        break;
      case 3: // left
        x = -r;
        y = Math.random() * this.canvasH;
        vx = 50 + Math.random() * 80;
        vy = (Math.random() - 0.5) * 80;
        break;
    }

    this.obstacles.push({
      type: 'asteroid',
      x, y, vx, vy,
      radius: r,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 3,
      vertices: this._generateAsteroidVertices(r),
      isRect: false,
      color: `hsl(${180 + Math.random() * 30}, 60%, 40%)`,
      age: 0,
      damage: 20,
    });
  }

  _spawnLaser() {
    const horizontal = Math.random() < 0.5;
    if (horizontal) {
      this.obstacles.push({
        type: 'laser',
        x: 0,
        y: 50 + Math.random() * (this.canvasH - 100),
        w: this.canvasW,
        h: 4,
        vx: 0,
        vy: (Math.random() < 0.5 ? 1 : -1) * (20 + Math.random() * 40),
        isRect: true,
        radius: 0,
        color: '#FF006E',
        pulsePhase: 0,
        age: 0,
        damage: 30,
        lifetime: 5 + Math.random() * 3,
      });
    } else {
      this.obstacles.push({
        type: 'laser',
        x: 50 + Math.random() * (this.canvasW - 100),
        y: 0,
        w: 4,
        h: this.canvasH,
        vx: (Math.random() < 0.5 ? 1 : -1) * (20 + Math.random() * 40),
        vy: 0,
        isRect: true,
        radius: 0,
        color: '#FF006E',
        pulsePhase: 0,
        age: 0,
        damage: 30,
        lifetime: 5 + Math.random() * 3,
      });
    }
  }

  _spawnSpinner() {
    this.obstacles.push({
      type: 'spinner',
      x: 100 + Math.random() * (this.canvasW - 200),
      y: 100 + Math.random() * (this.canvasH - 200),
      vx: (Math.random() - 0.5) * 30,
      vy: (Math.random() - 0.5) * 30,
      radius: 35 + Math.random() * 20,
      armLength: 40 + Math.random() * 30,
      armWidth: 6,
      rotation: 0,
      rotSpeed: (Math.random() < 0.5 ? 1 : -1) * (2 + Math.random() * 3),
      isRect: false,
      color: '#39FF14',
      age: 0,
      damage: 25,
    });
  }

  _generateAsteroidVertices(radius) {
    const vertices = [];
    const points = 7 + Math.floor(Math.random() * 5);
    for (let i = 0; i < points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const r = radius * (0.7 + Math.random() * 0.6);
      vertices.push({ angle, r });
    }
    return vertices;
  }

  getObstacles() {
    return this.obstacles;
  }

  reset() {
    this.obstacles = [];
    this.spawnTimer = 2;
    this.difficulty = 1;
    this.difficultyTimer = 0;
  }
}
