const Pages = (() => {

  // ── Home / Shop ──────────────────────────────────────────────────────
  function renderHome() {
    const app = document.getElementById('app');
    app.innerHTML = '';

    // Hero
    const hero = document.createElement('section');
    hero.className = 'hero';
    hero.innerHTML = `
      <div class="hero-text">
        <div class="hero-eyebrow">New collection — 2026</div>
        <h1 class="hero-headline">Objects made<br>to <em>last.</em></h1>
        <p class="hero-sub">Carefully sourced furniture, lighting, and objects for people who prefer fewer, better things.</p>
        <div class="hero-actions">
          <button class="btn btn-primary" id="hero-shop">Shop now</button>
          <a href="#/about" data-link class="btn btn-ghost">Our story</a>
        </div>
      </div>
      <div class="hero-visual">🪔</div>`;

    hero.querySelector('#hero-shop').addEventListener('click', () => {
      document.getElementById('shop-section').scrollIntoView({ behavior: 'smooth' });
    });
    hero.querySelector('[data-link]').addEventListener('click', e => {
      e.preventDefault(); Router.navigate('/about');
    });
    app.appendChild(hero);

    // Shop section
    const section = document.createElement('section');
    section.className = 'section';
    section.id = 'shop-section';

    let activeFilter = 'All';

    function buildGrid(filter) {
      const filtered = filter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
      const grid = document.createElement('div');
      grid.className = 'product-grid page-enter';
      filtered.forEach(p => grid.appendChild(Components.productCard(p)));
      return grid;
    }

    function rebuild(filter) {
      activeFilter = filter;
      const header = section.querySelector('.section-header');
      const old = section.querySelector('.product-grid');
      if (old) old.remove();
      section.querySelectorAll('.filter-chip').forEach(c => {
        c.classList.toggle('active', c.textContent === filter);
      });
      section.appendChild(buildGrid(filter));
    }

    const header = document.createElement('div');
    header.className = 'section-header';
    header.innerHTML = '<h2 class="section-title">All products</h2>';

    const filters = Components.filterBar(CATEGORIES, activeFilter, cat => rebuild(cat));
    header.appendChild(filters);
    section.appendChild(header);
    section.appendChild(buildGrid(activeFilter));
    app.appendChild(section);

    animate(app);
  }

  // ── Product detail ───────────────────────────────────────────────────
  function renderProduct(id) {
    const product = PRODUCTS.find(p => p.id === parseInt(id));
    const app = document.getElementById('app');

    if (!product) { renderNotFound(); return; }

    app.innerHTML = '';
    const detail = document.createElement('div');
    detail.className = 'detail page-enter';

    const specsHTML = Object.entries(product.specs).map(([k, v]) =>
      `<div class="spec-row"><span class="spec-key">${k}</span><span>${v}</span></div>`
    ).join('');

    detail.innerHTML = `
      <div class="detail-visual">${product.emoji}</div>
      <div class="detail-info">
        <div class="detail-cat">${product.category}</div>
        <h1 class="detail-name">${product.name}</h1>
        <div class="detail-price">£${product.price}</div>
        <p class="detail-desc">${product.desc}</p>
        <div class="detail-specs">${specsHTML}</div>
        <div class="detail-actions">
          <button class="btn btn-primary" id="detail-add">Add to cart</button>
          <button class="btn btn-outline" id="detail-back">← Back</button>
        </div>
      </div>`;

    detail.querySelector('#detail-add').addEventListener('click', () => {
      Store.addItem(product);
      Toast.show(`${product.name} added`);
    });
    detail.querySelector('#detail-back').addEventListener('click', () => Router.navigate('/'));

    app.appendChild(detail);
    animate(app);
  }

  // ── Cart ─────────────────────────────────────────────────────────────
  function renderCart() {
    const app = document.getElementById('app');
    const cart = Store.getCart();
    const total = Store.getTotal();

    app.innerHTML = '';
    const page = document.createElement('div');
    page.className = 'cart-page page-enter';

    if (cart.length === 0) {
      page.innerHTML = `
        <div class="cart-empty">
          <p>Your cart is empty.</p>
          <button class="btn btn-outline" id="cart-shop">Continue shopping</button>
        </div>`;
      page.querySelector('#cart-shop').addEventListener('click', () => Router.navigate('/'));
      app.appendChild(page);
      animate(app);
      return;
    }

    page.innerHTML = '<h1 class="cart-title">Your cart</h1>';
    const itemsWrap = document.createElement('div');
    cart.forEach(item => itemsWrap.appendChild(Components.cartItem(item)));
    page.appendChild(itemsWrap);

    const summary = document.createElement('div');
    summary.className = 'cart-summary';
    const shipping = total >= 200 ? 0 : 9.95;
    summary.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>£${total.toFixed(2)}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'Free' : '£' + shipping.toFixed(2)}</span></div>
      <div class="summary-total"><span>Total</span><span>£${(total + shipping).toFixed(2)}</span></div>
      <button class="btn btn-primary" style="width:100%;margin-top:20px" id="checkout-btn">Checkout</button>`;

    summary.querySelector('#checkout-btn').addEventListener('click', () => {
      Store.clearCart();
      Toast.show('Order placed — thank you!');
      Router.navigate('/');
    });

    page.appendChild(summary);
    app.appendChild(page);
    animate(app);
  }

  // ── About ────────────────────────────────────────────────────────────
  function renderAbout() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="about page-enter">
        <h1>About Forma</h1>
        <p>Forma is an independent shop for considered objects. We work directly with makers and small ateliers across Europe to bring you pieces that are honestly made and built to outlast trends.</p>
        <p>Every product in our catalogue has been handled, tested, and lived with before it earns a place here. We are not interested in novelty for its own sake.</p>
        <p>We believe that the things you surround yourself with shape your life in quiet, cumulative ways. Our job is to make that easier.</p>
      </div>`;
    animate(app);
  }

  // ── 404 ──────────────────────────────────────────────────────────────
  function renderNotFound() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="not-found page-enter">
        <h1>Page not found</h1>
        <button class="btn btn-outline" onclick="Router.navigate('/')">Go home</button>
      </div>`;
  }

  function animate(el) {
    el.querySelector('.page-enter')?.classList.remove('page-enter');
    void el.offsetWidth;
    el.querySelector(':first-child')?.classList.add('page-enter');
  }

  return { renderHome, renderProduct, renderCart, renderAbout, renderNotFound };
})();