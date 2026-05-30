// ============================================================
// VIRONI: ANTIGRAVITY ARENA — Home Page
// ============================================================

// Mock leaderboard data
const topPlayers = [
  { rank: 1, name: 'ShadowWolf', title: 'Don', score: 98750, wins: 342, kd: '4.8' },
  { rank: 2, name: 'NeonViper', title: 'Don', score: 87200, wins: 298, kd: '4.2' },
  { rank: 3, name: 'CryptoKing', title: 'Capo', score: 76430, wins: 256, kd: '3.9' },
  { rank: 4, name: 'PhantomAce', title: 'Capo', score: 65100, wins: 221, kd: '3.5' },
  { rank: 5, name: 'ZeroGrav', title: 'Soldier', score: 54800, wins: 189, kd: '3.1' },
];

function getRankClass(title) {
  const map = { Don: 'rank-don', Capo: 'rank-capo', Soldier: 'rank-soldier' };
  return map[title] || 'rank-associate';
}

function getRankIcon(rank) {
  if (rank === 1) return '👑';
  if (rank === 2) return '🥈';
  if (rank === 3) return '🥉';
  return `#${rank}`;
}

export function renderHome() {
  return `
    <section class="hero">
      <img src="logo.png" alt="Vironi Wolf Logo" class="hero-logo" />
      <h1 class="hero-title">Antigravity Arena</h1>
      <p class="hero-subtitle">
        Defy gravity. Dominate the arena. Rise through the ranks of India's most elite underground gaming syndicate.
      </p>
      <div class="hero-actions">
        <a href="#/games" class="btn btn-primary btn-lg" id="hero-play-btn">▶ PLAY NOW</a>
        <a href="#/tutorials" class="btn btn-secondary btn-lg" id="hero-learn-btn">LEARN MORE</a>
      </div>
    </section>

    <!-- Features -->
    <section class="section container">
      <h2 class="section-title">⚡ Enter the Syndicate</h2>
      <p class="section-subtitle">A mafia-themed arena where gravity is your enemy and skill is your weapon</p>
      <div class="grid-3">
        <div class="card" id="feature-antigravity">
          <div style="font-size:2.5rem; margin-bottom:0.8rem;">🚀</div>
          <h3 style="font-size:1rem; margin-bottom:0.5rem; color:var(--neon-turquoise);">Antigravity Physics</h3>
          <p style="color:var(--text-secondary); font-size:0.95rem;">Reverse gravity throws you upward. Master thruster controls to survive the chaos of floating arenas.</p>
        </div>
        <div class="card" id="feature-powerups">
          <div style="font-size:2.5rem; margin-bottom:0.8rem;">💎</div>
          <h3 style="font-size:1rem; margin-bottom:0.5rem; color:var(--neon-purple);">Power-ups & Hazards</h3>
          <p style="color:var(--text-secondary); font-size:0.95rem;">Grab shields, speed boosts, and gravity flips. Dodge neon lasers, spinning barriers, and asteroid storms.</p>
        </div>
        <div class="card" id="feature-ranks">
          <div style="font-size:2.5rem; margin-bottom:0.8rem;">🐺</div>
          <h3 style="font-size:1rem; margin-bottom:0.5rem; color:var(--neon-gold);">Mafia Ranks</h3>
          <p style="color:var(--text-secondary); font-size:0.95rem;">Rise from Associate to Don. Your rank on the Most Wanted list earns respect — and fear — across the syndicate.</p>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="section container">
      <div class="glass-panel" style="padding:var(--space-xl);">
        <div class="grid-4">
          <div class="stat-box" id="stat-players">
            <div class="stat-value">24.7K</div>
            <div class="stat-label">Active Players</div>
          </div>
          <div class="stat-box" id="stat-matches">
            <div class="stat-value">156K</div>
            <div class="stat-label">Matches Played</div>
          </div>
          <div class="stat-box" id="stat-tournaments">
            <div class="stat-value">48</div>
            <div class="stat-label">Tournaments</div>
          </div>
          <div class="stat-box" id="stat-prize">
            <div class="stat-value">₹12L</div>
            <div class="stat-label">Prize Pool</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Leaderboard Preview -->
    <section class="section container">
      <h2 class="section-title">🔥 Most Wanted</h2>
      <p class="section-subtitle">The top operatives in the Vironi Syndicate</p>
      <div class="glass-panel" style="padding:var(--space-lg); overflow-x:auto;">
        <table class="neon-table" id="home-leaderboard">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Operative</th>
              <th>Title</th>
              <th>Score</th>
              <th>Wins</th>
              <th>K/D</th>
            </tr>
          </thead>
          <tbody>
            ${topPlayers.map(p => `
              <tr>
                <td class="rank-number ${getRankClass(p.title)}">${getRankIcon(p.rank)}</td>
                <td style="font-weight:600;">${p.name}</td>
                <td><span class="badge ${p.title === 'Don' ? 'badge-gold' : p.title === 'Capo' ? 'badge-purple' : 'badge-turquoise'}">${p.title}</span></td>
                <td style="font-family:var(--font-mono); color:var(--neon-turquoise);">${p.score.toLocaleString()}</td>
                <td>${p.wins}</td>
                <td>${p.kd}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div style="text-align:center; margin-top:var(--space-lg);">
          <a href="#/leaderboard" class="btn btn-secondary btn-sm">VIEW FULL RANKINGS →</a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section container" style="text-align:center; padding-bottom:var(--space-2xl);">
      <h2 class="section-title">Ready to Defy Gravity?</h2>
      <p style="color:var(--text-secondary); max-width:500px; margin:0 auto var(--space-xl);">
        Join the underground. Master antigravity. Become the most wanted player in the Vironi Syndicate.
      </p>
      <a href="#/games" class="btn btn-primary btn-lg" id="cta-play-btn">ENTER THE ARENA ⚡</a>
    </section>
  `;
}
