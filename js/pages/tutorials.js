// ============================================================
// VIRONI — Tutorials Page
// ============================================================

const tutorials = [
  {
    id: 'getting-started',
    title: 'Getting Started — Your First Match',
    description: 'Learn the basics of Antigravity Arena: movement, controls, and surviving your first 60 seconds.',
    duration: '5 min',
    level: 'Beginner',
    levelBadge: 'badge-green',
    icon: '🎮'
  },
  {
    id: 'mastering-thrusters',
    title: 'Mastering Thruster Controls',
    description: 'Advanced movement techniques: strafing, brake-drifting, and using momentum to your advantage.',
    duration: '8 min',
    level: 'Intermediate',
    levelBadge: 'badge-turquoise',
    icon: '🚀'
  },
  {
    id: 'powerup-guide',
    title: 'Power-Up Strategy Guide',
    description: 'When to grab each power-up, optimal combos, and how to deny power-ups to opponents.',
    duration: '7 min',
    level: 'Intermediate',
    levelBadge: 'badge-turquoise',
    icon: '💎'
  },
  {
    id: 'obstacle-patterns',
    title: 'Reading Obstacle Patterns',
    description: 'How obstacles spawn, predicting hazard movements, and safe paths through asteroid fields.',
    duration: '10 min',
    level: 'Advanced',
    levelBadge: 'badge-purple',
    icon: '🌀'
  },
  {
    id: 'scoring-deep-dive',
    title: 'Scoring System Deep Dive',
    description: 'How points are calculated: survival bonuses, star multipliers, knockout rewards, and streak bonuses.',
    duration: '6 min',
    level: 'Beginner',
    levelBadge: 'badge-green',
    icon: '⭐'
  },
  {
    id: 'tournament-prep',
    title: 'Tournament Preparation',
    description: 'Warm-up routines, mental prep, and strategies the top Dons use before tournament matches.',
    duration: '12 min',
    level: 'Advanced',
    levelBadge: 'badge-purple',
    icon: '🏆'
  },
];

const rules = [
  { rule: 'Gravity is reversed — you float upward. Use thrusters to control your position.', icon: '⬆️' },
  { rule: 'Colliding with obstacles deals damage. Lose all health = lose a life.', icon: '💥' },
  { rule: 'Collect stars for bonus points. Each star increases your multiplier.', icon: '⭐' },
  { rule: 'Power-ups spawn randomly. Speed Boost, Shield, and Gravity Flip are available.', icon: '💎' },
  { rule: 'Survival time earns passive points. The longer you last, the more you score.', icon: '⏱️' },
  { rule: 'Game ends when all lives are lost. Your final score determines your rank.', icon: '🏁' },
];

const controls = [
  { key: 'W / ↑', action: 'Thrust Down (fight gravity)' },
  { key: 'S / ↓', action: 'Thrust Up (boost upward)' },
  { key: 'A / ←', action: 'Thrust Left' },
  { key: 'D / →', action: 'Thrust Right' },
  { key: 'SPACE', action: 'Activate Power-up' },
  { key: 'P', action: 'Pause Game' },
  { key: 'ESC', action: 'Exit to Menu' },
];

export function renderTutorials() {
  return `
    <section class="section container">
      <h2 class="section-title">📚 Training Grounds</h2>
      <p class="section-subtitle">Master the arena. Knowledge is power in the syndicate.</p>

      <!-- Video Tutorials -->
      <h3 style="font-family:var(--font-heading); font-size:0.9rem; color:var(--neon-turquoise); letter-spacing:0.15em; margin-bottom:var(--space-lg);">🎬 VIDEO GUIDES</h3>
      <div class="grid-3" style="margin-bottom:var(--space-xl);">
        ${tutorials.map(t => `
          <div class="video-card" id="tutorial-${t.id}">
            <div class="video-thumbnail">
              <div style="text-align:center;">
                <div style="font-size:2.5rem; margin-bottom:var(--space-sm);">${t.icon}</div>
                <div class="video-play-btn"></div>
              </div>
            </div>
            <div class="video-info">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-sm);">
                <span class="badge ${t.levelBadge}">${t.level}</span>
                <span style="font-family:var(--font-mono); font-size:0.7rem; color:var(--text-dim);">${t.duration}</span>
              </div>
              <h4>${t.title}</h4>
              <p>${t.description}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Controls Reference -->
      <h3 style="font-family:var(--font-heading); font-size:0.9rem; color:var(--neon-green); letter-spacing:0.15em; margin-bottom:var(--space-lg);">⌨️ CONTROLS</h3>
      <div class="glass-panel" style="padding:var(--space-lg); margin-bottom:var(--space-xl);">
        <div class="grid-2">
          ${controls.map(c => `
            <div style="display:flex; align-items:center; gap:var(--space-md); padding:var(--space-sm) 0;">
              <span class="control-key" style="min-width:80px; height:auto; padding:6px 12px;">${c.key}</span>
              <span style="color:var(--text-secondary); font-size:0.9rem;">${c.action}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Game Rules -->
      <h3 style="font-family:var(--font-heading); font-size:0.9rem; color:var(--neon-purple); letter-spacing:0.15em; margin-bottom:var(--space-lg);">📜 ARENA RULES</h3>
      <div class="glass-panel" style="padding:var(--space-lg); margin-bottom:var(--space-xl);">
        ${rules.map((r, i) => `
          <div style="display:flex; align-items:flex-start; gap:var(--space-md); padding:var(--space-md) 0; ${i < rules.length - 1 ? 'border-bottom:1px solid var(--border-dim);' : ''}" id="rule-${i}">
            <span style="font-size:1.3rem; flex-shrink:0;">${r.icon}</span>
            <p style="color:var(--text-secondary); font-size:0.95rem;">${r.rule}</p>
          </div>
        `).join('')}
      </div>

      <!-- Tips -->
      <h3 style="font-family:var(--font-heading); font-size:0.9rem; color:var(--neon-gold); letter-spacing:0.15em; margin-bottom:var(--space-lg);">💡 PRO TIPS</h3>
      <div class="grid-2" style="margin-bottom:var(--space-xl);">
        <div class="card">
          <h4 style="font-size:0.9rem; color:var(--neon-turquoise); margin-bottom:var(--space-sm);">Momentum Management</h4>
          <p style="color:var(--text-secondary); font-size:0.9rem;">Don't fight gravity constantly — let yourself float up and only thrust when needed. Conserving thruster energy keeps you nimble when dodging obstacles.</p>
        </div>
        <div class="card">
          <h4 style="font-size:0.9rem; color:var(--neon-turquoise); margin-bottom:var(--space-sm);">Shield Timing</h4>
          <p style="color:var(--text-secondary); font-size:0.9rem;">Save your shield for dense obstacle zones. Activating it too early wastes 3 seconds of invulnerability on empty space.</p>
        </div>
        <div class="card">
          <h4 style="font-size:0.9rem; color:var(--neon-turquoise); margin-bottom:var(--space-sm);">Star Chaining</h4>
          <p style="color:var(--text-secondary); font-size:0.9rem;">Collecting stars within 2 seconds of each other triggers a multiplier chain. Plan your path to chain as many as possible.</p>
        </div>
        <div class="card">
          <h4 style="font-size:0.9rem; color:var(--neon-turquoise); margin-bottom:var(--space-sm);">Gravity Flip Strategy</h4>
          <p style="color:var(--text-secondary); font-size:0.9rem;">Use gravity flip near the top of the arena to quickly drop to the bottom, avoiding hazards concentrated in the middle zone.</p>
        </div>
      </div>
    </section>
  `;
}
