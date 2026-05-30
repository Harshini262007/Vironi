// ============================================================
// VIRONI — Leaderboard Page
// ============================================================

const players = [
  { rank: 1, name: 'ShadowWolf', title: 'Don', score: 98750, wins: 342, losses: 58, kd: '4.8', streak: 12, region: 'Mumbai' },
  { rank: 2, name: 'NeonViper', title: 'Don', score: 87200, wins: 298, losses: 72, kd: '4.2', streak: 8, region: 'Delhi' },
  { rank: 3, name: 'CryptoKing', title: 'Capo', score: 76430, wins: 256, losses: 84, kd: '3.9', streak: 6, region: 'Bangalore' },
  { rank: 4, name: 'PhantomAce', title: 'Capo', score: 65100, wins: 221, losses: 99, kd: '3.5', streak: 4, region: 'Hyderabad' },
  { rank: 5, name: 'ZeroGrav', title: 'Soldier', score: 54800, wins: 189, losses: 111, kd: '3.1', streak: 3, region: 'Chennai' },
  { rank: 6, name: 'GlitchQueen', title: 'Soldier', score: 48900, wins: 165, losses: 120, kd: '2.8', streak: 5, region: 'Pune' },
  { rank: 7, name: 'DarkMatter', title: 'Soldier', score: 43200, wins: 144, losses: 136, kd: '2.5', streak: 2, region: 'Kolkata' },
  { rank: 8, name: 'TurboBlitz', title: 'Soldier', score: 39100, wins: 130, losses: 140, kd: '2.3', streak: 1, region: 'Jaipur' },
  { rank: 9, name: 'PixelRonin', title: 'Associate', score: 34500, wins: 115, losses: 155, kd: '2.0', streak: 0, region: 'Ahmedabad' },
  { rank: 10, name: 'VoidRunner', title: 'Associate', score: 30200, wins: 101, losses: 169, kd: '1.8', streak: 0, region: 'Lucknow' },
  { rank: 11, name: 'NightCrawl', title: 'Associate', score: 27800, wins: 93, losses: 177, kd: '1.6', streak: 2, region: 'Chandigarh' },
  { rank: 12, name: 'BlazeCore', title: 'Associate', score: 24100, wins: 80, losses: 190, kd: '1.4', streak: 0, region: 'Indore' },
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

function getBadgeClass(title) {
  const map = { Don: 'badge-gold', Capo: 'badge-purple', Soldier: 'badge-turquoise' };
  return map[title] || 'badge-purple';
}

export function renderLeaderboard() {
  return `
    <section class="section container">
      <h2 class="section-title">🔥 Most Wanted</h2>
      <p class="section-subtitle">The syndicate's most dangerous operatives</p>

      <!-- Tabs -->
      <div class="tabs" id="lb-tabs">
        <button class="tab-btn active" data-tab="all" id="tab-all">All Time</button>
        <button class="tab-btn" data-tab="weekly" id="tab-weekly">This Week</button>
        <button class="tab-btn" data-tab="daily" id="tab-daily">Today</button>
      </div>

      <!-- Top 3 Podium -->
      <div style="display:flex; justify-content:center; align-items:flex-end; gap:var(--space-lg); margin-bottom:var(--space-xl); flex-wrap:wrap;">
        <!-- 2nd Place -->
        <div class="glass-panel" style="text-align:center; padding:var(--space-lg); width:200px; order:1;" id="podium-2">
          <div style="font-size:2rem; margin-bottom:var(--space-sm);">🥈</div>
          <div class="dossier-avatar" style="width:60px;height:60px;font-size:1.2rem;margin:0 auto var(--space-sm);">NV</div>
          <div style="font-family:var(--font-heading); font-size:0.9rem; margin-bottom:2px;">${players[1].name}</div>
          <span class="badge badge-gold">${players[1].title}</span>
          <div style="font-family:var(--font-mono); font-size:1.1rem; color:var(--neon-turquoise); margin-top:var(--space-sm);">${players[1].score.toLocaleString()}</div>
        </div>

        <!-- 1st Place -->
        <div class="glass-panel" style="text-align:center; padding:var(--space-xl); width:230px; order:0; border-color:rgba(255,215,0,0.3);" id="podium-1">
          <div style="font-size:2.5rem; margin-bottom:var(--space-sm);">👑</div>
          <div class="dossier-avatar" style="width:80px;height:80px;font-size:1.5rem;margin:0 auto var(--space-sm);background:linear-gradient(135deg, var(--neon-gold), var(--neon-orange));">SW</div>
          <div style="font-family:var(--font-heading); font-size:1.1rem; margin-bottom:2px; color:var(--neon-gold);">${players[0].name}</div>
          <span class="badge badge-gold">${players[0].title}</span>
          <div style="font-family:var(--font-mono); font-size:1.4rem; color:var(--neon-gold); margin-top:var(--space-sm);">${players[0].score.toLocaleString()}</div>
          <div style="font-size:0.7rem; color:var(--text-dim); margin-top:4px;">🔥 ${players[0].streak} Win Streak</div>
        </div>

        <!-- 3rd Place -->
        <div class="glass-panel" style="text-align:center; padding:var(--space-lg); width:200px; order:2;" id="podium-3">
          <div style="font-size:2rem; margin-bottom:var(--space-sm);">🥉</div>
          <div class="dossier-avatar" style="width:60px;height:60px;font-size:1.2rem;margin:0 auto var(--space-sm);background:linear-gradient(135deg, #cd7f32, var(--neon-orange));">CK</div>
          <div style="font-family:var(--font-heading); font-size:0.9rem; margin-bottom:2px;">${players[2].name}</div>
          <span class="badge badge-purple">${players[2].title}</span>
          <div style="font-family:var(--font-mono); font-size:1.1rem; color:var(--neon-turquoise); margin-top:var(--space-sm);">${players[2].score.toLocaleString()}</div>
        </div>
      </div>

      <!-- Full Table -->
      <div class="glass-panel" style="padding:var(--space-lg); overflow-x:auto;">
        <table class="neon-table" id="full-leaderboard">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Operative</th>
              <th>Title</th>
              <th>Score</th>
              <th>W/L</th>
              <th>K/D</th>
              <th>Streak</th>
              <th>Region</th>
            </tr>
          </thead>
          <tbody>
            ${players.map(p => `
              <tr id="lb-row-${p.rank}">
                <td class="rank-number ${getRankClass(p.title)}">${getRankIcon(p.rank)}</td>
                <td style="font-weight:600;">${p.name}</td>
                <td><span class="badge ${getBadgeClass(p.title)}">${p.title}</span></td>
                <td style="font-family:var(--font-mono); color:var(--neon-turquoise);">${p.score.toLocaleString()}</td>
                <td><span style="color:var(--neon-green);">${p.wins}</span> / <span style="color:var(--neon-pink);">${p.losses}</span></td>
                <td>${p.kd}</td>
                <td>${p.streak > 0 ? `🔥 ${p.streak}` : '—'}</td>
                <td style="color:var(--text-dim);">${p.region}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

export function afterRenderLeaderboard() {
  const tabs = document.querySelectorAll('#lb-tabs .tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      // In a real app, this would fetch different data sets
    });
  });
}
