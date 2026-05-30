// ============================================================
// VIRONI: ANTIGRAVITY ARENA — SPA Router
// ============================================================

export class Router {
  constructor(routes) {
    this.routes = routes;
    this.currentPage = null;
    window.addEventListener('hashchange', () => this.navigate());
  }

  init() {
    if (!window.location.hash) {
      window.location.hash = '#/';
    }
    this.navigate();
  }

  navigate() {
    const hash = window.location.hash || '#/';
    const path = hash.slice(1); // remove '#'
    const route = this.routes[path] || this.routes['/'];

    const container = document.getElementById('page-content');
    if (!container) return;

    // Page transition
    container.classList.remove('page-active');
    container.classList.add('page-enter');

    setTimeout(() => {
      container.innerHTML = '';
      if (route && route.render) {
        const content = route.render();
        if (typeof content === 'string') {
          container.innerHTML = content;
        } else if (content instanceof HTMLElement) {
          container.appendChild(content);
        }
        if (route.afterRender) {
          route.afterRender();
        }
      }
      container.classList.remove('page-enter');
      container.classList.add('page-active');
      this.updateActiveNav(path);
      window.scrollTo(0, 0);
    }, 50);
  }

  updateActiveNav(path) {
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${path}`) {
        link.classList.add('active');
      }
    });
  }
}
