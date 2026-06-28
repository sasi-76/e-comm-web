const Router = (() => {
  const routes = [
    { pattern: /^\/$|^$/, handler: () => Pages.renderHome() },
    { pattern: /^\/product\/(\d+)$/, handler: m => Pages.renderProduct(m[1]) },
    { pattern: /^\/cart$/, handler: () => Pages.renderCart() },
    { pattern: /^\/about$/, handler: () => Pages.renderAbout() },
  ];

  function resolve() {
    const path = location.hash.replace('#', '') || '/';
    const match = routes.find(r => r.pattern.test(path));
    if (match) {
      const m = path.match(match.pattern);
      match.handler(m);
    } else {
      Pages.renderNotFound();
    }
    updateNav(path);
    window.scrollTo(0, 0);
  }

  function navigate(path) {
    location.hash = '#' + path;
  }

  function updateNav(path) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href')?.replace('#', '') || '/';
      link.classList.toggle('active', href === path || (href === '/' && (path === '/' || path === '')));
    });
  }

  window.addEventListener('hashchange', resolve);

  // delegate [data-link] clicks
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-link]');
    if (!link) return;
    e.preventDefault();
    const href = link.getAttribute('href')?.replace('#', '') || '/';
    navigate(href);
  });

  return { resolve, navigate };
})();