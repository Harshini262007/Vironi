// ============================================================
// VIRONI: ANTIGRAVITY ARENA — Navigation Component
// ============================================================

export function renderNav() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  nav.innerHTML = `
    <a href="#/" class="nav-logo" id="nav-logo">
      <img src="logo.png" alt="Vironi Logo" />
      <span class="nav-logo-text">VIRONI</span>
    </a>
    <ul class="nav-links" id="nav-links">
      <li><a href="#/" data-page="home">Home</a></li>
      <li><a href="#/games" data-page="games">Games</a></li>
      <li><a href="#/leaderboard" data-page="leaderboard">Leaderboard</a></li>
      <li><a href="#/tournaments" data-page="tournaments">Tournaments</a></li>
      <li><a href="#/community" data-page="community">Community</a></li>
      <li><a href="#/tutorials" data-page="tutorials">Tutorials</a></li>
      <li><a href="#/games" class="nav-play-btn">▶ Play Now</a></li>
    </ul>
    <div class="nav-hamburger" id="nav-hamburger">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;

  // Hamburger toggle
  const hamburger = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    links.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  // Close mobile menu on link click
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });
}
