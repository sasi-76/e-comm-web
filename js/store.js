const Store = (() => {
  const KEY = 'forma_cart_v1';
  let cart = [];
  let listeners = [];

  function load() {
    try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch { cart = []; }
  }

  function save() {
    localStorage.setItem(KEY, JSON.stringify(cart));
    listeners.forEach(fn => fn(cart));
  }

  function subscribe(fn) { listeners.push(fn); }

  function getCart() { return [...cart]; }

  function getCount() { return cart.reduce((s, i) => s + i.qty, 0); }

  function getTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }

  function addItem(product) {
    const existing = cart.find(i => i.id === product.id);
    if (existing) existing.qty++;
    else cart.push({ ...product, qty: 1 });
    save();
  }

  function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    save();
  }

  function updateQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(0, item.qty + delta);
    if (item.qty === 0) cart = cart.filter(i => i.id !== id);
    save();
  }

  function clearCart() { cart = []; save(); }

  load();
  return { subscribe, getCart, getCount, getTotal, addItem, removeItem, updateQty, clearCart };
})();