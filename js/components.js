const Components = (() => {

  function productCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-img">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        <span>${product.emoji}</span>
      </div>
      <div class="product-body">
        <div class="product-cat">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          <span class="product-price">£${product.price}</span>
          <button class="btn-add" data-id="${product.id}">Add to cart</button>
        </div>
      </div>`;

    card.querySelector('.btn-add').addEventListener('click', e => {
      e.stopPropagation();
      Store.addItem(product);
      Toast.show(`${product.name} added`);
      bumpBadge();
    });

    card.addEventListener('click', () => {
      Router.navigate(`/product/${product.id}`);
    });

    return card;
  }

  function cartItem(item) {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item-thumb">${item.emoji}</div>
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">£${item.price} each</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
        <span>${item.qty}</span>
        <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
      </div>`;

    el.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const delta = btn.dataset.action === 'inc' ? 1 : -1;
        Store.updateQty(item.id, delta);
        Pages.renderCart();
      });
    });

    return el;
  }

  function filterBar(categories, active, onChange) {
    const bar = document.createElement('div');
    bar.className = 'filter-bar';
    categories.forEach(cat => {
      const chip = document.createElement('button');
      chip.className = 'filter-chip' + (cat === active ? ' active' : '');
      chip.textContent = cat;
      chip.addEventListener('click', () => onChange(cat));
      bar.appendChild(chip);
    });
    return bar;
  }

  function bumpBadge() {
    const badge = document.getElementById('cart-count');
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 300);
  }

  return { productCard, cartItem, filterBar };
})();

const Toast = (() => {
  let timer;
  const el = () => document.getElementById('toast');
  function show(msg) {
    const t = el();
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => t.classList.remove('show'), 2200);
  }
  return { show };
})();