// ============================================================
// VIRONI — Tournaments Page
// ============================================================

const tournaments = [
  {
    id: 'shadow-showdown',
    name: 'Shadow Showdown III',
    game: 'Antigravity Arena',
    date: 'Mar 22, 2026',
    time: '8:00 PM IST',
    status: 'REGISTERING',
    statusBadge: 'badge-green',
    prize: '₹50,000',
    slots: { filled: 48, total: 64 },
    format: '8-player elimination',
    description: 'The biggest Antigravity Arena tournament of the month. Top 3 earn Don status and exclusive cosmetics.'
  },
  {
    id: 'neon-blitz',
    name: 'Neon Blitz Cup',
    game: 'Antigravity Arena',
    date: 'Mar 29, 2026',
    time: '6:00 PM IST',
    status: 'UPCOMING',
    statusBadge: 'badge-turquoise',
    prize: '₹25,000',
    slots: { filled: 12, total: 32 },
    format: '4-player rounds',
    description: 'Fast-paced tournament with rapid elimination rounds. Only the quickest survive.'
  },
  {
    id: 'wolf-pack',
    name: 'Wolf Pack Invitational',
    game: 'Antigravity Arena',
    date: 'Apr 5, 2026',
    time: '9:00 PM IST',
    status: 'UPCOMING',
    statusBadge: 'badge-turquoise',
    prize: '₹1,00,000',
    slots: { filled: 0, total: 16 },
    format: 'Invite-only 16 players',
    description: 'Elite invite-only tournament for the top-ranked Dons and Capos. The ultimate test of skill.'
  },
  {
    id: 'midnight-mayhem',
    name: 'Midnight Mayhem',
    game: 'Antigravity Arena',
    date: 'Feb 28, 2026',
    time: '11:00 PM IST',
    status: 'COMPLETED',
    statusBadge: 'badge-purple',
    prize: '₹30,000',
    slots: { filled: 32, total: 32 },
    format: '8-player elimination',
    description: 'Late-night chaos tournament. ShadowWolf claimed the crown in a fierce final round.',
    winner: 'ShadowWolf'
  }
];

function getProgress(slots) {
  return Math.round((slots.filled / slots.total) * 100);
}

export function renderTournaments() {
  return `
    <section class="section container">
      <h2 class="section-title">🏆 Tournament Arena</h2>
      <p class="section-subtitle">Compete for glory, prizes, and syndicate supremacy</p>

      <!-- Stats Bar -->
      <div class="glass-panel" style="padding:var(--space-lg); margin-bottom:var(--space-xl);">
        <div class="grid-4">
          <div class="stat-box">
            <div class="stat-value">3</div>
            <div class="stat-label">Upcoming</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">₹1.75L</div>
            <div class="stat-label">Total Prize Pool</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">112</div>
            <div class="stat-label">Open Slots</div>
          </div>
          <div class="stat-box">
            <div class="stat-value">48</div>
            <div class="stat-label">Past Events</div>
          </div>
        </div>
      </div>

      <!-- Active / Upcoming -->
      <h3 style="font-family:var(--font-heading); font-size:0.9rem; color:var(--neon-green); letter-spacing:0.15em; margin-bottom:var(--space-lg);">⚡ ACTIVE & UPCOMING</h3>
      <div class="grid-2" style="margin-bottom:var(--space-xl);">
        ${tournaments.filter(t => t.status !== 'COMPLETED').map(t => `
          <div class="tournament-card" id="tournament-${t.id}">
            <span class="badge ${t.statusBadge} t-status">${t.status}</span>
            <div style="font-size:0.7rem; color:var(--text-dim); font-family:var(--font-mono); margin-bottom:var(--space-sm);">${t.game}</div>
            <h4 class="t-name">${t.name}</h4>
            <p class="t-meta">${t.description}</p>
            <div class="t-prize">${t.prize}</div>
            <div style="display:flex; justify-content:space-between; font-size:0.85rem; color:var(--text-secondary); margin-bottom:var(--space-md);">
              <span>📅 ${t.date}</span>
              <span>🕐 ${t.time}</span>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:var(--text-secondary); margin-bottom:var(--space-sm);">
              <span>${t.format}</span>
              <span>${t.slots.filled}/${t.slots.total} slots</span>
            </div>
            <!-- Progress bar -->
            <div style="width:100%;height:4px;background:rgba(255,255,255,0.05);border-radius:2px;overflow:hidden;margin-bottom:var(--space-lg);">
              <div style="height:100%;width:${getProgress(t.slots)}%;background:linear-gradient(90deg,var(--neon-turquoise),var(--neon-purple));border-radius:2px;"></div>
            </div>
            <button class="btn btn-primary btn-sm" style="width:100%;" ${t.status === 'REGISTERING' ? '' : 'disabled'}>
              ${t.status === 'REGISTERING' ? '✍ REGISTER NOW' : 'REGISTRATION OPENS SOON'}
            </button>
          </div>
        `).join('')}
      </div>

      <!-- Past Tournaments -->
      <h3 style="font-family:var(--font-heading); font-size:0.9rem; color:var(--text-dim); letter-spacing:0.15em; margin-bottom:var(--space-lg);">📜 PAST EVENTS</h3>
      <div class="glass-panel" style="padding:var(--space-lg);">
        ${tournaments.filter(t => t.status === 'COMPLETED').map(t => `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:var(--space-md);" id="past-${t.id}">
            <div>
              <h4 style="font-size:0.95rem; color:var(--text-primary); margin-bottom:2px;">${t.name}</h4>
              <span style="font-size:0.8rem; color:var(--text-dim);">${t.date} · ${t.format}</span>
            </div>
            <div style="text-align:right;">
              <div style="font-family:var(--font-heading); font-size:1rem; color:var(--neon-gold);">${t.prize}</div>
              <div style="font-size:0.8rem; color:var(--text-secondary);">Winner: <span style="color:var(--neon-turquoise);">${t.winner}</span> 👑</div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
