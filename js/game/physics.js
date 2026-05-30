// ============================================================
// VIRONI — Physics Engine (Antigravity)
// ============================================================

export const PHYSICS = {
  ANTIGRAVITY: -280,    // upward force (negative Y = up in canvas)
  NORMAL_GRAVITY: 350,  // downward force (for gravity flip power-up)
  THRUST_FORCE: 520,    // thruster acceleration
  MAX_VELOCITY: 400,    // terminal velocity
  DAMPING: 0.97,        // velocity damping per frame
  PLAYER_SIZE: 22,      // player radius
  BOUNCE_FACTOR: -0.4,  // wall bounce energy retained
};

export function applyPhysics(entity, dt, gravityFlipped) {
  const gravity = gravityFlipped ? PHYSICS.NORMAL_GRAVITY : PHYSICS.ANTIGRAVITY;

  // Apply gravity
  entity.vy += gravity * dt;

  // Apply damping
  entity.vx *= PHYSICS.DAMPING;
  entity.vy *= PHYSICS.DAMPING;

  // Clamp velocity
  const speed = Math.sqrt(entity.vx * entity.vx + entity.vy * entity.vy);
  if (speed > PHYSICS.MAX_VELOCITY) {
    const scale = PHYSICS.MAX_VELOCITY / speed;
    entity.vx *= scale;
    entity.vy *= scale;
  }

  // Update position
  entity.x += entity.vx * dt;
  entity.y += entity.vy * dt;
}

export function applyThrust(entity, dx, dy, speedMultiplier = 1) {
  const force = PHYSICS.THRUST_FORCE * speedMultiplier;
  entity.vx += dx * force;
  entity.vy += dy * force;
}

export function constrainToCanvas(entity, canvasW, canvasH) {
  const r = entity.radius || PHYSICS.PLAYER_SIZE;

  if (entity.x - r < 0) {
    entity.x = r;
    entity.vx *= PHYSICS.BOUNCE_FACTOR;
  }
  if (entity.x + r > canvasW) {
    entity.x = canvasW - r;
    entity.vx *= PHYSICS.BOUNCE_FACTOR;
  }
  if (entity.y - r < 0) {
    entity.y = r;
    entity.vy *= PHYSICS.BOUNCE_FACTOR;
  }
  if (entity.y + r > canvasH) {
    entity.y = canvasH - r;
    entity.vy *= PHYSICS.BOUNCE_FACTOR;
  }
}

export function checkCollisionCircle(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const ra = a.radius || PHYSICS.PLAYER_SIZE;
  const rb = b.radius || 15;
  return dist < ra + rb;
}

export function checkCollisionRect(circle, rect) {
  const cx = circle.x;
  const cy = circle.y;
  const cr = circle.radius || PHYSICS.PLAYER_SIZE;

  // Find closest point on rect to circle center
  const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));

  const dx = cx - closestX;
  const dy = cy - closestY;
  return (dx * dx + dy * dy) < (cr * cr);
}
