// ============================================================
// VIRONI: ANTIGRAVITY ARENA — Footer Component
// ============================================================

export function renderFooter() {
  const footer = document.getElementById('main-footer');
  if (!footer) return;

  footer.innerHTML = `
    <div class="footer-content">
      <div class="footer-col">
        <h4>⚡ Vironi</h4>
        <ul>
          <li><a href="#/">Home</a></li>
          <li><a href="#/games">Games</a></li>
          <li><a href="#/leaderboard">Leaderboard</a></li>
          <li><a href="#/tournaments">Tournaments</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>🎮 Arena</h4>
        <ul>
          <li><a href="#/games">Antigravity Arena</a></li>
          <li><a href="#/tutorials">How to Play</a></li>
          <li><a href="#/tutorials">Game Rules</a></li>
          <li><a href="#/tutorials">Strategy Guide</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>🐺 Community</h4>
        <ul>
          <li><a href="#/community">Chat Rooms</a></li>
          <li><a href="#/community">Discussion Boards</a></li>
          <li><a href="#/tournaments">Esports Events</a></li>
          <li><a href="#/leaderboard">Most Wanted</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>🔗 Connect</h4>
        <ul>
          <li><a href="#">Discord</a></li>
          <li><a href="#">Twitter / X</a></li>
          <li><a href="#">Instagram</a></li>
          <li><a href="#">YouTube</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <div>© 2026 VIRONI GAMING — ALL RIGHTS RESERVED</div>
      <div class="footer-tagline">THE UNDERGROUND RISES ☽ IN THE SHADOWS WE GAME</div>
    </div>
  `;
}
