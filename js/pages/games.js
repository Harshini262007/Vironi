// ============================================================
// VIRONI — Games Page
// ============================================================

import { startGame } from '../game/engine.js';

const games = [
  {
    id: 'antigravity-arena',
    name: 'Antigravity Arena',
    tagline: 'Defy gravity. Survive the chaos.',
    description: 'A competitive arena where gravity is reversed. Float upward, dodge obstacles, grab power-ups, and outlast your opponents in neon-drenched battlefields.',
    status: 'LIVE',
    players: '2-8',
    badge: 'badge-green',
    featured: true,
    features: ['Reverse Gravity Physics', 'Power-ups & Hazards', 'Mafia Rank System', 'Stars & Knockouts']
  },
  {
    id: 'neon-heist',
    name: 'Neon Heist',
    tagline: 'Plan. Execute. Escape.',
    description: 'Cooperative heist game where your crew infiltrates cyberpunk vaults, cracks codes, and escapes through neon-lit corridors under time pressure.',
    status: 'COMING SOON',
    players: '2-4',
    badge: 'badge-purple',
    featured: false,
    features: ['Co-op Gameplay', 'Puzzle Mechanics', 'Stealth System', 'Dynamic Vaults']
  },
  {
    id: 'shadow-drift',
    name: 'Shadow Drift',
    tagline: 'Race through the void.',
    description: 'High-speed racing through zero-gravity tunnels. Drift around neon corners, dodge traps, and use boost pads to outrun the shadows.',
    status: 'COMING SOON',
    players: '2-6',
    badge: 'badge-purple',
    featured: false,
    features: ['Zero-G Racing', 'Drift Mechanics', 'Trap System', 'Custom Vehicles']
  },
  {
    id: 'syndicate-wars',
    name: 'Syndicate Wars',
    tagline: 'Rule the underground.',
    description: 'Territory control strategy game. Build your syndicate, recruit operatives, and wage war across a cyberpunk city map.',
    status: 'IN DEVELOPMENT',
    players: '4-16',
    badge: 'badge-turquoise',
    featured: false,
    features: ['Territory Control', 'Syndicate Building', 'Real-time Strategy', 'City Map']
  }
];

export function renderGames() {
  return `
    <section class="section container">
      <h2 class="section-title">🎮 Game Vault</h2>
      <p class="section-subtitle">Choose your arena. Prove your worth.</p>

      <!-- Featured Game -->
      <div class="glass-panel" style="padding:var(--space-xl); margin-bottom:var(--space-xl); position:relative; overflow:hidden;" id="featured-game">
        <div style="position:absolute; top:var(--space-md); right:var(--space-md);">
          <span class="badge badge-green">🟢 LIVE</span>
        </div>
        <div style="display:flex; gap:var(--space-xl); align-items:center; flex-wrap:wrap;">
          <div style="flex:1; min-width:280px;">
            <div style="font-size:0.7rem; font-family:var(--font-heading); color:var(--neon-turquoise); letter-spacing:0.15em; margin-bottom:var(--space-sm);">★ FEATURED GAME</div>
            <h3 style="font-size:1.8rem; margin-bottom:var(--space-sm); color:var(--text-primary);">${games[0].name}</h3>
            <p style="font-size:1.1rem; color:var(--neon-purple); font-style:italic; margin-bottom:var(--space-md);">${games[0].tagline}</p>
            <p style="color:var(--text-secondary); margin-bottom:var(--space-lg);">${games[0].description}</p>
            <div style="display:flex; flex-wrap:wrap; gap:var(--space-sm); margin-bottom:var(--space-lg);">
              ${games[0].features.map(f => `<span class="badge badge-turquoise">${f}</span>`).join('')}
            </div>
            <div style="display:flex; gap:var(--space-md); align-items:center;">
              <button class="btn btn-primary" id="play-antigravity-btn" onclick="window.launchGame && window.launchGame()">▶ PLAY NOW</button>
              <span style="font-size:0.85rem; color:var(--text-dim);">👥 ${games[0].players} Players</span>
            </div>
          </div>
          <div style="flex:0 0 300px; aspect-ratio:16/10; background:linear-gradient(135deg, rgba(155,89,182,0.15), rgba(0,229,255,0.1)); border-radius:var(--radius-lg); display:flex; align-items:center; justify-content:center; border:1px solid var(--border-dim);">
            <div style="text-align:center;">
              <div style="font-size:4rem; margin-bottom:var(--space-sm);">🚀</div>
              <div style="font-family:var(--font-heading); font-size:0.8rem; color:var(--neon-turquoise); letter-spacing:0.1em;">ANTIGRAVITY ARENA</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Other Games -->
      <h3 style="font-family:var(--font-heading); font-size:0.9rem; color:var(--text-dim); letter-spacing:0.15em; margin-bottom:var(--space-lg);">MORE GAMES</h3>
      <div class="grid-3">
        ${games.slice(1).map(game => `
          <div class="card" id="game-card-${game.id}">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:var(--space-md);">
              <h4 style="font-size:1rem; color:var(--text-primary);">${game.name}</h4>
              <span class="badge ${game.badge}">${game.status}</span>
            </div>
            <p style="font-size:0.9rem; color:var(--neon-purple); font-style:italic; margin-bottom:var(--space-sm);">${game.tagline}</p>
            <p style="color:var(--text-secondary); font-size:0.85rem; margin-bottom:var(--space-md);">${game.description}</p>
            <div style="display:flex; flex-wrap:wrap; gap:4px; margin-bottom:var(--space-md);">
              ${game.features.map(f => `<span class="badge badge-purple" style="font-size:0.55rem;">${f}</span>`).join('')}
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:0.8rem; color:var(--text-dim);">👥 ${game.players}</span>
              <button class="btn btn-secondary btn-sm" disabled>${game.status === 'COMING SOON' ? 'NOTIFY ME' : 'COMING SOON'}</button>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

export function afterRenderGames() {
  // Attach the game launch function globally so the onclick works
  window.launchGame = () => {
    startGame();
  };
}
