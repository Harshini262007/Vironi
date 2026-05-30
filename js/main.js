// ============================================================
// VIRONI: ANTIGRAVITY ARENA — App Entry Point
// ============================================================

import { Router } from './router.js';
import { renderNav } from './components/nav.js';
import { renderFooter } from './components/footer.js';
import { renderHome } from './pages/home.js';
import { renderGames, afterRenderGames } from './pages/games.js';
import { renderLeaderboard, afterRenderLeaderboard } from './pages/leaderboard.js';
import { renderTournaments } from './pages/tournaments.js';
import { renderCommunity, afterRenderCommunity } from './pages/community.js';
import { renderTutorials } from './pages/tutorials.js';

// Initialize nav and footer
renderNav();
renderFooter();

// Setup SPA routes
const routes = {
  '/': {
    render: renderHome,
  },
  '/games': {
    render: renderGames,
    afterRender: afterRenderGames,
  },
  '/leaderboard': {
    render: renderLeaderboard,
    afterRender: afterRenderLeaderboard,
  },
  '/tournaments': {
    render: renderTournaments,
  },
  '/community': {
    render: renderCommunity,
    afterRender: afterRenderCommunity,
  },
  '/tutorials': {
    render: renderTutorials,
  },
};

// Start router
const router = new Router(routes);
router.init();

// Background particle effect
function initParticles() {
  const canvas = document.createElement('canvas');
  canvas.id = 'particles-canvas';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let w, h;
  const particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Create particles
  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.2 - Math.random() * 0.5, // float upward (antigravity theme!)
      size: Math.random() * 2,
      alpha: Math.random() * 0.3,
      color: Math.random() < 0.5 ? '0, 229, 255' : '155, 89, 182',
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, w, h);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();
    });

    // Draw subtle connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.05;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 229, 255, ${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  animate();
}

initParticles();
