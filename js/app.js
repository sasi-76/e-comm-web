// Update cart badge
function syncBadge() {
  const el = document.getElementById('cart-count');
  if (el) el.textContent = Store.getCount();
}

Store.subscribe(syncBadge);
syncBadge();

// Nav scroll shadow
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// Boot router
Router.resolve();